-- Special Minds Academy: the IBT training backend.
--
-- Copied exactly from the Special Minds UAE database (project specialmindscrm,
-- migrations 0015, 0021 and 0036-0042) on 3 Dec 2026, from the backup taken
-- before the move. It has the same tables, views, functions, row-level security
-- policies, indexes and grants, so the portal, staff and instructor pages behave
-- exactly as they did on specialminds.ae.
--
-- What came along with IBT: app_users (and its role enum) because enrolments,
-- instructors and answers reference it; is_staff(), which the policies call;
-- and app_secrets, which holds the secret complete_ibt_registration_payment
-- checks. The Academy's own signup handler is in 0002.
SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: app_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.app_role AS ENUM (
    'master_admin',
    'clinical_lead',
    'staff',
    'practitioner',
    'family_school'
);


ALTER TYPE public.app_role OWNER TO postgres;

--
-- Name: attach_ibt_registration_intent(uuid, text, text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text) RETURNS void
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  update ibt_registrations
  set ziina_payment_intent_id = p_payment_intent_id, ziina_status = p_status
  where id = p_registration_id and ziina_payment_intent_id is null;
end;
$$;


ALTER FUNCTION public.attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text) OWNER TO postgres;

--
-- Name: complete_ibt_registration_payment(text, text, text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text) RETURNS void
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_expected text;
begin
  select value into v_expected from app_secrets where key = 'ziina_webhook_secret';
  if v_expected is null or p_secret <> v_expected then
    raise exception 'Invalid secret';
  end if;

  update ibt_registrations
  set ziina_status = p_status,
      status = case
        when p_status = 'completed' and is_deposit then 'Deposit Paid'
        when p_status = 'completed' then 'Paid'
        else status
      end
  where ziina_payment_intent_id = p_payment_intent_id;

  if not found then
    raise exception 'No IBT registration found for payment intent %', p_payment_intent_id;
  end if;
end;
$$;


ALTER FUNCTION public.complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text) OWNER TO postgres;

--
-- Name: get_ibt_payment_intent_id(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.get_ibt_payment_intent_id(p_registration_id uuid) RETURNS text
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select ziina_payment_intent_id from ibt_registrations where id = p_registration_id;
$$;


ALTER FUNCTION public.get_ibt_payment_intent_id(p_registration_id uuid) OWNER TO postgres;

--
-- Name: ibt_admin_enrolments(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_admin_enrolments(p_cohort text DEFAULT NULL::text) RETURNS TABLE(enrolment_id uuid, app_user_id uuid, full_name text, email text, cohort text, status text, enrolled_at timestamp with time zone, net_fee_aed numeric, registration_id uuid, registration_status text, required_lessons bigint, required_lessons_completed bigint, required_percent_watched numeric, last_activity_at timestamp with time zone, final_assessment_passed_at timestamp with time zone, final_assessment_score numeric, certificate_serial text, certificate_issued_at timestamp with time zone, certificate_revoked_at timestamp with time zone, fee_refunded_at timestamp with time zone, is_qualifying boolean, qualifies_on timestamp with time zone)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not is_staff() then raise exception 'Not authorised'; end if;
  return query
  select e.id, e.app_user_id, u.full_name, au.email::text, e.cohort, e.status, e.enrolled_at,
    coalesce(e.net_fee_aed, r.amount_paid), e.registration_id, r.status,
    ep.required_lessons, ep.required_lessons_completed, ep.required_percent_watched, ep.last_activity_at,
    e.final_assessment_passed_at, e.final_assessment_score,
    e.certificate_serial, e.certificate_issued_at, e.certificate_revoked_at, e.fee_refunded_at,
    rl.is_qualifying, rl.qualifies_on
  from ibt_enrolments e
  join ibt_enrolment_progress ep on ep.enrolment_id = e.id
  join ibt_royalty_ledger rl on rl.enrolment_id = e.id
  left join app_users u on u.id = e.app_user_id
  left join auth.users au on au.id = e.app_user_id
  left join ibt_registrations r on r.id = e.registration_id
  where p_cohort is null or e.cohort = p_cohort
  order by e.enrolled_at desc;
end;
$$;


ALTER FUNCTION public.ibt_admin_enrolments(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_answer_query(uuid, text, boolean); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean DEFAULT false) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (is_staff() or ibt_is_partner()) then raise exception 'Not authorised'; end if;
  if length(trim(coalesce(p_answer, ''))) = 0 then
    return jsonb_build_object('ok', false, 'reason', 'empty_answer'); end if;
  update ibt_lesson_queries set answer = trim(p_answer), answered_by = auth.uid(),
    answered_at = now(), is_pinned = coalesce(p_pin, false) where id = p_id;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not_found'); end if;
  return jsonb_build_object('ok', true);
end; $$;


ALTER FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean) OWNER TO postgres;

--
-- Name: ibt_attempt_questions(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) RETURNS TABLE(question_id uuid, prompt text, options jsonb, topic_area text, ordinal integer)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_att ibt_attempts;
begin
  select * into v_att from ibt_attempts where id = p_attempt_id;
  if v_att.id is null then return; end if;
  if not (ibt_owns_enrolment(v_att.enrolment_id) or is_staff()) then raise exception 'Not authorised'; end if;
  return query select q.id, q.prompt, q.options, q.topic_area, ord.n::int
  from unnest(v_att.question_ids) with ordinality as ord(qid, n)
  join ibt_questions q on q.id = ord.qid order by ord.n;
end; $$;


ALTER FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) OWNER TO postgres;

--
-- Name: ibt_attempt_review(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_attempt_review(p_attempt_id uuid) RETURNS TABLE(question_id uuid, prompt text, options jsonb, topic_area text, chosen_index integer, correct_index integer, is_correct boolean, rationale text, ordinal integer)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_att ibt_attempts;
begin
  select * into v_att from ibt_attempts where id = p_attempt_id;
  if v_att.id is null then return; end if;
  if not (ibt_owns_enrolment(v_att.enrolment_id) or is_staff()) then raise exception 'Not authorised'; end if;
  if v_att.submitted_at is null then return; end if;
  return query select q.id, q.prompt, q.options, q.topic_area,
    a.chosen_index, q.correct_index, a.is_correct, q.rationale, ord.n::int
  from unnest(v_att.question_ids) with ordinality as ord(qid, n)
  join ibt_questions q on q.id = ord.qid
  left join ibt_attempt_answers a on a.attempt_id = v_att.id and a.question_id = q.id
  order by ord.n;
end; $$;


ALTER FUNCTION public.ibt_attempt_review(p_attempt_id uuid) OWNER TO postgres;

--
-- Name: ibt_autogrant_enrolment(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_autogrant_enrolment() RETURNS trigger
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_email      text;
  v_reg_id     uuid;
  v_candidates int;
  v_amount     numeric;
begin
  select lower(trim(email)) into v_email from auth.users where id = new.id;
  if v_email is null or v_email = '' then return new; end if;
  select count(*) into v_candidates
  from ibt_registrations r
  where lower(trim(r.email)) = v_email
    and r.status = 'Paid'
    and not exists (select 1 from ibt_enrolments e where e.registration_id = r.id);
  if v_candidates <> 1 then return new; end if;
  select r.id, r.amount_paid into v_reg_id, v_amount
  from ibt_registrations r
  where lower(trim(r.email)) = v_email
    and r.status = 'Paid'
    and not exists (select 1 from ibt_enrolments e where e.registration_id = r.id);
  insert into ibt_enrolments (app_user_id, registration_id, cohort, net_fee_aed)
  select new.id, v_reg_id, coalesce(r.cohort, 'cohort-1'), v_amount
  from ibt_registrations r where r.id = v_reg_id
  on conflict (app_user_id, cohort) do nothing;
  return new;
exception
  when others then
    return new;
end;
$$;


ALTER FUNCTION public.ibt_autogrant_enrolment() OWNER TO postgres;

--
-- Name: ibt_bucket_seconds(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_bucket_seconds() RETURNS integer
    LANGUAGE sql IMMUTABLE
    AS $$ select 10 $$;


ALTER FUNCTION public.ibt_bucket_seconds() OWNER TO postgres;

--
-- Name: ibt_can_view_module(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_can_view_module(p_module_id uuid) RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (select 1 from ibt_modules m join ibt_enrolments e on e.cohort = m.cohort
    where m.id = p_module_id and m.is_published and e.app_user_id = auth.uid()
      and e.status in ('Active', 'Completed')
      and (e.access_expires_at is null or e.access_expires_at > now()));
$$;


ALTER FUNCTION public.ibt_can_view_module(p_module_id uuid) OWNER TO postgres;

--
-- Name: ibt_enrolment_for(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_enrolment_for(p_cohort text) RETURNS uuid
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select e.id from ibt_enrolments e
  where e.app_user_id = auth.uid() and e.cohort = p_cohort
    and e.status in ('Active', 'Completed')
    and (e.access_expires_at is null or e.access_expires_at > now())
  limit 1;
$$;


ALTER FUNCTION public.ibt_enrolment_for(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_grant_enrolment(text, text, numeric, uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text DEFAULT 'cohort-1'::text, p_net_fee numeric DEFAULT NULL::numeric, p_registration_id uuid DEFAULT NULL::uuid) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_email text := lower(trim(p_email)); v_user_id uuid; v_count int; v_new_id uuid;
begin
  if not is_staff() then raise exception 'Not authorised'; end if;
  if v_email = '' then return jsonb_build_object('ok', false, 'reason', 'no_email'); end if;
  select count(*) into v_count from auth.users where lower(trim(email)) = v_email;
  if v_count = 0 then return jsonb_build_object('ok', false, 'reason', 'no_account');
  elsif v_count > 1 then return jsonb_build_object('ok', false, 'reason', 'ambiguous'); end if;
  select id into v_user_id from auth.users where lower(trim(email)) = v_email;
  if not exists (select 1 from app_users where id = v_user_id) then
    return jsonb_build_object('ok', false, 'reason', 'no_portal_profile'); end if;
  if exists (select 1 from ibt_enrolments where app_user_id = v_user_id and cohort = p_cohort) then
    return jsonb_build_object('ok', false, 'reason', 'already_enrolled'); end if;
  insert into ibt_enrolments (app_user_id, cohort, net_fee_aed, registration_id, granted_by)
  values (v_user_id, p_cohort, p_net_fee, p_registration_id, auth.uid()) returning id into v_new_id;
  return jsonb_build_object('ok', true, 'enrolment_id', v_new_id);
end;
$$;


ALTER FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid) OWNER TO postgres;

--
-- Name: ibt_grant_partner(text, text, text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_grant_partner(p_email text, p_cohort text DEFAULT NULL::text, p_display_name text DEFAULT NULL::text) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_email text := lower(trim(coalesce(p_email, ''))); v_user_id uuid; v_count int;
begin
  if not is_staff() then raise exception 'Not authorised'; end if;
  if v_email = '' then return jsonb_build_object('ok', false, 'reason', 'no_email'); end if;
  select count(*) into v_count from auth.users where lower(trim(email)) = v_email;
  if v_count = 0 then return jsonb_build_object('ok', false, 'reason', 'no_account');
  elsif v_count > 1 then return jsonb_build_object('ok', false, 'reason', 'ambiguous'); end if;
  select id into v_user_id from auth.users where lower(trim(email)) = v_email;
  if not exists (select 1 from app_users where id = v_user_id) then
    return jsonb_build_object('ok', false, 'reason', 'no_portal_profile'); end if;
  insert into ibt_partner_users (app_user_id, cohort, display_name)
  values (v_user_id, nullif(trim(coalesce(p_cohort, '')), ''), nullif(trim(coalesce(p_display_name, '')), ''))
  on conflict (app_user_id) do update
    set cohort = excluded.cohort,
        display_name = coalesce(excluded.display_name, ibt_partner_users.display_name);
  return jsonb_build_object('ok', true, 'app_user_id', v_user_id);
end; $$;


ALTER FUNCTION public.ibt_grant_partner(p_email text, p_cohort text, p_display_name text) OWNER TO postgres;

--
-- Name: ibt_has_any_access(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_has_any_access() RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (select 1 from ibt_enrolments e
    where e.app_user_id = auth.uid() and e.status in ('Active', 'Completed')
      and (e.access_expires_at is null or e.access_expires_at > now()));
$$;


ALTER FUNCTION public.ibt_has_any_access() OWNER TO postgres;

--
-- Name: ibt_instructor_overview(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_instructor_overview(p_cohort text DEFAULT NULL::text) RETURNS jsonb
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_result jsonb;
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  select jsonb_build_object(
    'students_total', count(*),
    'not_started', count(*) filter (where ep.last_activity_at is null),
    'in_progress', count(*) filter (where ep.last_activity_at is not null and e.certificate_issued_at is null),
    'certified', count(*) filter (where e.certificate_issued_at is not null and e.certificate_revoked_at is null),
    'assessment_passed', count(*) filter (where e.final_assessment_passed_at is not null),
    'ready_for_final', count(*) filter (where ep.required_percent_watched >= 90 and e.final_assessment_passed_at is null),
    'avg_coverage', coalesce(round(avg(ep.required_percent_watched), 1), 0),
    'active_this_week', count(*) filter (where ep.last_activity_at >= now() - interval '7 days')
  ) into v_result
  from ibt_enrolments e
  join ibt_enrolment_progress ep on ep.enrolment_id = e.id
  where e.status in ('Active','Completed') and (p_cohort is null or e.cohort = p_cohort);
  return coalesce(v_result, '{}'::jsonb) || jsonb_build_object('open_questions',
    (select count(*) from ibt_lesson_queries where answered_at is null));
end; $$;


ALTER FUNCTION public.ibt_instructor_overview(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_instructor_students(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_instructor_students(p_cohort text DEFAULT NULL::text) RETURNS TABLE(student_name text, cohort text, enrolled_at timestamp with time zone, percent_watched numeric, lessons_completed bigint, lessons_total bigint, assessment_score numeric, assessment_passed boolean, attempts_taken bigint, certified boolean, last_activity_at timestamp with time zone, days_quiet integer)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  return query
  select coalesce(u.full_name, 'Student'), e.cohort, e.enrolled_at, ep.required_percent_watched,
    ep.required_lessons_completed, ep.required_lessons, e.final_assessment_score,
    e.final_assessment_passed_at is not null,
    (select count(*) from ibt_attempts a where a.enrolment_id = e.id and a.kind='final' and a.submitted_at is not null),
    e.certificate_issued_at is not null and e.certificate_revoked_at is null,
    ep.last_activity_at,
    case when ep.last_activity_at is null then null else extract(day from now() - ep.last_activity_at)::int end
  from ibt_enrolments e
  join ibt_enrolment_progress ep on ep.enrolment_id = e.id
  left join app_users u on u.id = e.app_user_id
  where e.status in ('Active','Completed') and (p_cohort is null or e.cohort = p_cohort)
  order by ep.required_percent_watched desc, e.enrolled_at;
end; $$;


ALTER FUNCTION public.ibt_instructor_students(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_invite_partner(text, text, text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_invite_partner(p_email text, p_cohort text DEFAULT NULL::text, p_display_name text DEFAULT NULL::text) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_email text := lower(trim(coalesce(p_email, ''))); v_existing uuid;
begin
  if not is_staff() then raise exception 'Not authorised'; end if;
  if v_email = '' then return jsonb_build_object('ok', false, 'reason', 'no_email'); end if;
  select id into v_existing from auth.users where lower(trim(email)) = v_email;
  if v_existing is not null then
    return ibt_grant_partner(p_email, p_cohort, p_display_name) || jsonb_build_object('granted_immediately', true);
  end if;
  insert into ibt_pending_partners (email, cohort, display_name, invited_by)
  values (v_email, nullif(trim(coalesce(p_cohort,'')),''), nullif(trim(coalesce(p_display_name,'')),''), auth.uid())
  on conflict (email) do update set cohort = excluded.cohort, display_name = excluded.display_name;
  return jsonb_build_object('ok', true, 'granted_immediately', false);
end; $$;


ALTER FUNCTION public.ibt_invite_partner(p_email text, p_cohort text, p_display_name text) OWNER TO postgres;

--
-- Name: ibt_is_partner(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_is_partner() RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (select 1 from ibt_partner_users p join app_users u on u.id = p.app_user_id
    where p.app_user_id = auth.uid() and not u.suspended);
$$;


ALTER FUNCTION public.ibt_is_partner() OWNER TO postgres;

--
-- Name: ibt_item_analysis(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_item_analysis(p_cohort text DEFAULT NULL::text) RETURNS TABLE(question_id uuid, prompt text, topic_area text, kind text, variant text, is_published boolean, times_answered bigint, times_correct bigint, percent_correct numeric)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  return query
  select q.id, q.prompt, q.topic_area, q.kind, q.variant, q.is_published,
    count(a.question_id), count(*) filter (where a.is_correct),
    case when count(a.question_id) = 0 then null
         else round(count(*) filter (where a.is_correct)::numeric * 100 / count(a.question_id), 1) end
  from ibt_questions q
  left join (select aa.question_id, aa.is_correct from ibt_attempt_answers aa
             join ibt_attempts att on att.id = aa.attempt_id where att.submitted_at is not null) a
    on a.question_id = q.id
  where p_cohort is null or q.cohort = p_cohort
  group by q.id, q.prompt, q.topic_area, q.kind, q.variant, q.is_published
  order by (count(a.question_id) = 0),
    case when count(a.question_id) = 0 then null
         else count(*) filter (where a.is_correct)::numeric / count(a.question_id) end,
    q.prompt;
end; $$;


ALTER FUNCTION public.ibt_item_analysis(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_lesson_engagement(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_lesson_engagement(p_cohort text DEFAULT NULL::text) RETURNS TABLE(lesson_id uuid, lesson_title text, module_title text, ordinal integer, duration_seconds integer, is_required boolean, students_started bigint, students_completed bigint, avg_coverage numeric)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  return query
  select l.id, l.title, m.title,
    row_number() over (order by m.position, m.created_at, l.position, l.created_at)::int,
    l.duration_seconds, l.is_required, count(p.id), count(p.completed_at),
    coalesce(round(avg(p.percent_watched), 1), 0)
  from ibt_lessons l
  join ibt_modules m on m.id = l.module_id
  left join ibt_lesson_progress p on p.lesson_id = l.id
  where l.is_published and m.is_published and (p_cohort is null or m.cohort = p_cohort)
  group by l.id, l.title, m.title, m.position, m.created_at, l.position, l.created_at,
           l.duration_seconds, l.is_required
  order by 4;
end; $$;


ALTER FUNCTION public.ibt_lesson_engagement(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_lesson_is_visible(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_lesson_is_visible(p_lesson_id uuid) RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (
    select 1 from ibt_lessons l
    join ibt_modules m on m.id = l.module_id
    join ibt_enrolments e on e.cohort = m.cohort
    where l.id = p_lesson_id and l.is_published and m.is_published
      and e.app_user_id = auth.uid() and e.status in ('Active','Completed')
      and (e.access_expires_at is null or e.access_expires_at > now()));
$$;


ALTER FUNCTION public.ibt_lesson_is_visible(p_lesson_id uuid) OWNER TO postgres;

--
-- Name: ibt_lesson_unlocked(uuid, uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid) RETURNS boolean
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_cohort text;
  v_rank   int;
begin
  select m.cohort into v_cohort
  from ibt_lessons l join ibt_modules m on m.id = l.module_id
  where l.id = p_lesson_id;
  if v_cohort is null then return false; end if;
  return not exists (
    with ordered as (
      select l.id, l.is_required,
             row_number() over (order by m.position, m.created_at, l.position, l.created_at) as rn
      from ibt_lessons l join ibt_modules m on m.id = l.module_id
      where m.cohort = v_cohort and m.is_published and l.is_published
    )
    select 1 from ordered o
    where o.is_required and o.rn < (select rn from ordered where id = p_lesson_id)
      and not exists (select 1 from ibt_lesson_progress p
        where p.enrolment_id = p_enrolment_id and p.lesson_id = o.id and p.completed_at is not null)
  );
end;
$$;


ALTER FUNCTION public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid) OWNER TO postgres;

--
-- Name: ibt_owns_enrolment(uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_owns_enrolment(p_enrolment_id uuid) RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (select 1 from ibt_enrolments e
    where e.id = p_enrolment_id and e.app_user_id = auth.uid());
$$;


ALTER FUNCTION public.ibt_owns_enrolment(p_enrolment_id uuid) OWNER TO postgres;

--
-- Name: ibt_partner_list(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_partner_list() RETURNS TABLE(app_user_id uuid, email text, full_name text, display_name text, cohort text, created_at timestamp with time zone)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not is_staff() then raise exception 'Not authorised'; end if;
  return query
  select p.app_user_id, au.email::text, u.full_name, p.display_name, p.cohort, p.created_at
  from ibt_partner_users p
  left join auth.users au on au.id = p.app_user_id
  left join app_users u on u.id = p.app_user_id
  order by p.created_at desc;
end; $$;


ALTER FUNCTION public.ibt_partner_list() OWNER TO postgres;

--
-- Name: ibt_partner_statement(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_partner_statement(p_cohort text DEFAULT NULL::text) RETURNS TABLE(month text, enrolment_id uuid, student_name text, certificate_serial text, certificate_issued_at timestamp with time zone, qualifies_on timestamp with time zone, percent_watched numeric, assessment_score numeric, is_qualifying boolean, royalty_aed numeric)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  return query
  select to_char(rl.qualifies_on, 'YYYY-MM'), rl.enrolment_id, rl.full_name, rl.certificate_serial,
    rl.certificate_issued_at, rl.qualifies_on, rl.required_percent_watched,
    e.final_assessment_score, rl.is_qualifying, rl.royalty_aed
  from ibt_royalty_ledger rl
  join ibt_enrolments e on e.id = rl.enrolment_id
  where rl.certificate_issued_at is not null
    and (p_cohort is null or rl.cohort = p_cohort)
    and (is_staff() or exists (select 1 from ibt_partner_users p
      where p.app_user_id = auth.uid() and (p.cohort is null or p.cohort = rl.cohort)))
    and rl.certificate_issued_at >= now() - interval '12 months'
  order by rl.qualifies_on desc nulls last;
end; $$;


ALTER FUNCTION public.ibt_partner_statement(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_purge_demo_accounts(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_purge_demo_accounts() RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_deleted int;
begin
  if not exists (select 1 from app_users u
                 where u.id = auth.uid() and u.role = 'master_admin' and not u.suspended) then
    raise exception 'Not authorised';
  end if;
  with removed as (
    delete from auth.users where lower(email) like '%@example.invalid' returning 1
  )
  select count(*) into v_deleted from removed;
  return jsonb_build_object('ok', true, 'accounts_removed', v_deleted);
end; $$;


ALTER FUNCTION public.ibt_purge_demo_accounts() OWNER TO postgres;

--
-- Name: ibt_query_queue(boolean); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_query_queue(p_only_open boolean DEFAULT true) RETURNS TABLE(id uuid, enrolment_id uuid, student_name text, lesson_title text, module_title text, body text, answer text, answered_at timestamp with time zone, is_pinned boolean, created_at timestamp with time zone)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (is_staff() or ibt_is_partner()) then raise exception 'Not authorised'; end if;
  return query
  select q.id, q.enrolment_id, u.full_name, l.title, m.title,
         q.body, q.answer, q.answered_at, q.is_pinned, q.created_at
  from ibt_lesson_queries q
  join ibt_enrolments e on e.id = q.enrolment_id
  left join app_users u on u.id = e.app_user_id
  left join ibt_lessons l on l.id = q.lesson_id
  left join ibt_modules m on m.id = l.module_id
  where not p_only_open or q.answered_at is null
  order by q.answered_at is null desc, q.created_at;
end; $$;


ALTER FUNCTION public.ibt_query_queue(p_only_open boolean) OWNER TO postgres;

--
-- Name: ibt_record_progress(uuid, integer[], integer); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_cohort text; v_duration int; v_published boolean; v_enrolment uuid; v_total int;
  v_row ibt_lesson_progress; v_clean int[]; v_new int[]; v_elapsed numeric; v_max_new int;
  v_throttled boolean := false; v_merged int[]; v_percent numeric; v_completed_at timestamptz;
begin
  select m.cohort, l.duration_seconds, (l.is_published and m.is_published)
    into v_cohort, v_duration, v_published
  from ibt_lessons l join ibt_modules m on m.id = l.module_id where l.id = p_lesson_id;
  if v_cohort is null or not v_published then
    return jsonb_build_object('ok', false, 'reason', 'unavailable');
  end if;
  v_enrolment := ibt_enrolment_for(v_cohort);
  if v_enrolment is null then
    return jsonb_build_object('ok', false, 'reason', 'not_enrolled');
  end if;
  if not ibt_lesson_unlocked(v_enrolment, p_lesson_id) then
    insert into ibt_view_events (enrolment_id, lesson_id, kind, position_second, detail)
    values (v_enrolment, p_lesson_id, 'rejected', p_position, 'locked');
    return jsonb_build_object('ok', false, 'reason', 'locked');
  end if;
  v_total := greatest(1, ceil(v_duration::numeric / ibt_bucket_seconds())::int);
  select * into v_row from ibt_lesson_progress
  where enrolment_id = v_enrolment and lesson_id = p_lesson_id;
  if v_row.id is null then
    insert into ibt_lesson_progress (enrolment_id, lesson_id, total_buckets)
    values (v_enrolment, p_lesson_id, v_total) returning * into v_row;
    insert into ibt_view_events (enrolment_id, lesson_id, kind, position_second)
    values (v_enrolment, p_lesson_id, 'start', p_position);
  elsif v_row.total_buckets <> v_total then
    update ibt_lesson_progress set total_buckets = v_total where id = v_row.id returning * into v_row;
  end if;
  select coalesce(array_agg(distinct b order by b), '{}') into v_clean
  from unnest(coalesce(p_buckets, '{}')) as b where b >= 0 and b < v_total;
  select coalesce(array_agg(b order by b), '{}') into v_new
  from unnest(v_clean) as b where not (b = any (v_row.watched_buckets));
  v_elapsed := extract(epoch from (now() - v_row.last_seen_at));
  v_max_new := ceil(greatest(v_elapsed, 0) / ibt_bucket_seconds() * 2)::int + 3;
  if coalesce(array_length(v_new, 1), 0) > v_max_new then
    v_throttled := true;
    v_new := (select coalesce(array_agg(b order by b), '{}')
              from (select b from unnest(v_new) as b order by b limit v_max_new) s);
  end if;
  select coalesce(array_agg(distinct b order by b), '{}') into v_merged
  from unnest(v_row.watched_buckets || v_new) as b where b >= 0 and b < v_total;
  v_percent := round(coalesce(array_length(v_merged, 1), 0)::numeric * 100 / v_total, 2);
  v_completed_at := coalesce(v_row.completed_at, case when v_percent >= 90 then now() end);
  update ibt_lesson_progress set
    watched_buckets = v_merged, percent_watched = v_percent,
    furthest_second = greatest(furthest_second, least(coalesce(p_position, 0), v_duration)),
    last_seen_at = now(), completed_at = v_completed_at
  where id = v_row.id;
  insert into ibt_view_events (enrolment_id, lesson_id, kind, position_second, new_buckets, detail)
  values (v_enrolment, p_lesson_id,
    case when v_throttled then 'throttled'
         when v_completed_at is not null and v_row.completed_at is null then 'complete'
         else 'heartbeat' end,
    p_position, coalesce(array_length(v_new, 1), 0),
    case when v_throttled then format('capped at %s of %s new buckets', v_max_new, coalesce(array_length(v_clean, 1), 0)) end);
  return jsonb_build_object('ok', true, 'percent', v_percent,
    'completed', v_completed_at is not null,
    'just_completed', v_completed_at is not null and v_row.completed_at is null,
    'throttled', v_throttled);
end;
$$;


ALTER FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) OWNER TO postgres;

--
-- Name: ibt_start_attempt(text, uuid); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid DEFAULT NULL::uuid) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare
  v_cohort text := 'cohort-1'; v_enrolment uuid; v_config ibt_cohort_config;
  v_attempt_no int; v_variant text; v_ids uuid[]; v_pass_mark numeric;
  v_attempt_id uuid; v_percent numeric; v_open uuid;
begin
  if p_kind not in ('quiz', 'final') then return jsonb_build_object('ok', false, 'reason', 'bad_kind'); end if;
  if p_kind = 'quiz' then
    select m.cohort into v_cohort from ibt_modules m where m.id = p_module_id;
    if v_cohort is null then return jsonb_build_object('ok', false, 'reason', 'no_module'); end if;
  end if;
  v_enrolment := ibt_enrolment_for(v_cohort);
  if v_enrolment is null then return jsonb_build_object('ok', false, 'reason', 'not_enrolled'); end if;
  select * into v_config from ibt_cohort_config where cohort = v_cohort;
  if v_config.cohort is null then return jsonb_build_object('ok', false, 'reason', 'no_config'); end if;
  if p_kind = 'final' then
    select ep.required_percent_watched into v_percent from ibt_enrolment_progress ep where ep.enrolment_id = v_enrolment;
    if coalesce(v_percent, 0) < 90 then
      return jsonb_build_object('ok', false, 'reason', 'video_incomplete', 'percent', coalesce(v_percent, 0));
    end if;
    v_pass_mark := v_config.final_pass_mark;
  else
    if exists (select 1 from ibt_lessons l
      left join ibt_lesson_progress p on p.lesson_id = l.id and p.enrolment_id = v_enrolment
      where l.module_id = p_module_id and l.is_published and l.is_required and p.completed_at is null) then
      return jsonb_build_object('ok', false, 'reason', 'module_incomplete');
    end if;
    v_pass_mark := v_config.quiz_pass_mark;
  end if;
  select id into v_open from ibt_attempts
  where enrolment_id = v_enrolment and kind = p_kind
    and (p_kind = 'final' or module_id = p_module_id) and submitted_at is null
  order by started_at desc limit 1;
  if v_open is not null then return jsonb_build_object('ok', true, 'attempt_id', v_open, 'resumed', true); end if;
  select count(*) + 1 into v_attempt_no from ibt_attempts
  where enrolment_id = v_enrolment and kind = p_kind
    and (p_kind = 'final' or module_id = p_module_id) and submitted_at is not null;
  v_variant := case when p_kind = 'final' and v_attempt_no > 1 then 'B' else 'A' end;
  if v_variant = 'B' and not exists (select 1 from ibt_questions q
    where q.cohort = v_cohort and q.kind = 'final' and q.variant = 'B' and q.is_published) then
    v_variant := 'A';
  end if;
  if p_kind = 'final' then
    select array_agg(id) into v_ids from (select q.id from ibt_questions q
      where q.cohort = v_cohort and q.kind = 'final' and q.variant = v_variant and q.is_published
      order by q.topic_area, random() limit v_config.final_question_count) s;
  else
    select array_agg(id) into v_ids from (select q.id from ibt_questions q
      where q.module_id = p_module_id and q.kind = 'quiz' and q.variant = v_variant and q.is_published
      order by q.position, q.created_at) s;
  end if;
  if v_ids is null or array_length(v_ids, 1) = 0 then return jsonb_build_object('ok', false, 'reason', 'no_questions'); end if;
  insert into ibt_attempts (enrolment_id, kind, module_id, variant, attempt_number, question_ids, pass_mark, total_count)
  values (v_enrolment, p_kind, case when p_kind = 'quiz' then p_module_id end, v_variant,
          v_attempt_no, v_ids, v_pass_mark, array_length(v_ids, 1))
  returning id into v_attempt_id;
  return jsonb_build_object('ok', true, 'attempt_id', v_attempt_id, 'resumed', false,
    'count', array_length(v_ids, 1), 'pass_mark', v_pass_mark);
end; $$;


ALTER FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid) OWNER TO postgres;

--
-- Name: ibt_submit_attempt(uuid, jsonb); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) RETURNS jsonb
    LANGUAGE plpgsql SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_att ibt_attempts; v_correct int := 0; v_total int; v_score numeric; v_passed boolean; v_first boolean;
begin
  select * into v_att from ibt_attempts where id = p_attempt_id;
  if v_att.id is null then return jsonb_build_object('ok', false, 'reason', 'no_attempt'); end if;
  if not ibt_owns_enrolment(v_att.enrolment_id) then return jsonb_build_object('ok', false, 'reason', 'not_yours'); end if;
  if v_att.submitted_at is not null then return jsonb_build_object('ok', false, 'reason', 'already_submitted'); end if;
  v_total := array_length(v_att.question_ids, 1);
  insert into ibt_attempt_answers (attempt_id, question_id, chosen_index, is_correct)
  select v_att.id, q.id, coalesce((p_answers ->> q.id::text)::int, -1),
    coalesce((p_answers ->> q.id::text)::int, -1) = q.correct_index
  from ibt_questions q where q.id = any (v_att.question_ids)
  on conflict (attempt_id, question_id) do update
    set chosen_index = excluded.chosen_index, is_correct = excluded.is_correct, answered_at = now();
  select count(*) into v_correct from ibt_attempt_answers where attempt_id = v_att.id and is_correct;
  v_score := round(v_correct::numeric * 100 / greatest(v_total, 1), 2);
  v_passed := v_score >= v_att.pass_mark;
  update ibt_attempts set correct_count = v_correct, total_count = v_total,
    score = v_score, passed = v_passed, submitted_at = now() where id = v_att.id;
  v_first := false;
  if v_att.kind = 'final' and v_passed then
    update ibt_enrolments set final_assessment_passed_at = now(), final_assessment_score = v_score
    where id = v_att.enrolment_id and final_assessment_passed_at is null;
    v_first := found;
  end if;
  return jsonb_build_object('ok', true, 'score', v_score, 'passed', v_passed,
    'correct', v_correct, 'total', v_total, 'pass_mark', v_att.pass_mark,
    'kind', v_att.kind, 'recorded_pass', v_first);
end; $$;


ALTER FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) OWNER TO postgres;

--
-- Name: ibt_topic_performance(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_topic_performance(p_cohort text DEFAULT NULL::text) RETURNS TABLE(topic_area text, questions bigint, times_answered bigint, percent_correct numeric)
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
begin
  if not (ibt_is_partner() or is_staff()) then raise exception 'Not authorised'; end if;
  return query
  select coalesce(q.topic_area, m.topic_area, 'Unassigned'), count(distinct q.id), count(a.question_id),
    case when count(a.question_id) = 0 then null
         else round(count(*) filter (where a.is_correct)::numeric * 100 / count(a.question_id), 1) end
  from ibt_questions q
  left join ibt_modules m on m.id = q.module_id
  left join (select aa.question_id, aa.is_correct from ibt_attempt_answers aa
             join ibt_attempts att on att.id = aa.attempt_id where att.submitted_at is not null) a
    on a.question_id = q.id
  where p_cohort is null or q.cohort = p_cohort
  group by coalesce(q.topic_area, m.topic_area, 'Unassigned')
  order by 4 nulls last;
end; $$;


ALTER FUNCTION public.ibt_topic_performance(p_cohort text) OWNER TO postgres;

--
-- Name: ibt_verify_certificate(text); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ibt_verify_certificate(p_serial text) RETURNS jsonb
    LANGUAGE plpgsql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
declare v_serial text := upper(trim(coalesce(p_serial, ''))); v_row record;
begin
  if v_serial = '' then return jsonb_build_object('found', false); end if;
  select u.full_name, e.cohort, e.certificate_issued_at, e.certificate_revoked_at,
    c.certificate_hours, c.partner_name, c.partner_credential into v_row
  from ibt_enrolments e
  left join app_users u on u.id = e.app_user_id
  left join ibt_cohort_config c on c.cohort = e.cohort
  where upper(e.certificate_serial) = v_serial and e.certificate_issued_at is not null;
  if not found then return jsonb_build_object('found', false); end if;
  return jsonb_build_object('found', true, 'serial', v_serial, 'holder', v_row.full_name,
    'course', 'International Behavior Therapist (IBT) — 40-hour coursework',
    'hours', v_row.certificate_hours,
    'issued_on', v_row.certificate_issued_at::date,
    'revoked', v_row.certificate_revoked_at is not null,
    'revoked_on', v_row.certificate_revoked_at::date,
    'verified_by', v_row.partner_name, 'verifier_credential', v_row.partner_credential);
end; $$;


ALTER FUNCTION public.ibt_verify_certificate(p_serial text) OWNER TO postgres;

--
-- Name: is_staff(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.is_staff() RETURNS boolean
    LANGUAGE sql STABLE SECURITY DEFINER
    SET search_path TO 'public'
    AS $$
  select exists (
    select 1 from app_users u
    where u.id = auth.uid()
      and u.role in ('master_admin','clinical_lead','staff')
      and not u.suspended
  );
$$;


ALTER FUNCTION public.is_staff() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: app_secrets; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.app_secrets (
    key text NOT NULL,
    value text NOT NULL
);


ALTER TABLE public.app_secrets OWNER TO postgres;

--
-- Name: app_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.app_users (
    id uuid NOT NULL,
    role public.app_role DEFAULT 'family_school'::public.app_role NOT NULL,
    full_name text,
    practitioner_id uuid,
    client_id uuid,
    suspended boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.app_users OWNER TO postgres;

--
-- Name: ibt_attempt_answers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_attempt_answers (
    attempt_id uuid NOT NULL,
    question_id uuid NOT NULL,
    chosen_index integer NOT NULL,
    is_correct boolean NOT NULL,
    answered_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.ibt_attempt_answers OWNER TO postgres;

--
-- Name: ibt_attempts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_attempts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    enrolment_id uuid NOT NULL,
    kind text NOT NULL,
    module_id uuid,
    variant text DEFAULT 'A'::text NOT NULL,
    attempt_number integer DEFAULT 1 NOT NULL,
    question_ids uuid[] NOT NULL,
    pass_mark numeric NOT NULL,
    correct_count integer,
    total_count integer,
    score numeric,
    passed boolean,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    submitted_at timestamp with time zone,
    CONSTRAINT ibt_attempts_kind CHECK ((kind = ANY (ARRAY['quiz'::text, 'final'::text])))
);


ALTER TABLE public.ibt_attempts OWNER TO postgres;

--
-- Name: ibt_cohort_config; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_cohort_config (
    cohort text NOT NULL,
    final_pass_mark numeric DEFAULT 80 NOT NULL,
    quiz_pass_mark numeric DEFAULT 80 NOT NULL,
    final_question_count integer DEFAULT 50 NOT NULL,
    certificate_hours numeric DEFAULT 40 NOT NULL,
    partner_name text,
    partner_credential text,
    partner_ibao_number text,
    partner_signature_path text,
    director_name text,
    director_signature_path text,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ibt_cohort_config_marks CHECK ((((final_pass_mark >= (0)::numeric) AND (final_pass_mark <= (100)::numeric)) AND ((quiz_pass_mark >= (0)::numeric) AND (quiz_pass_mark <= (100)::numeric)) AND (final_question_count > 0) AND (certificate_hours > (0)::numeric)))
);


ALTER TABLE public.ibt_cohort_config OWNER TO postgres;

--
-- Name: ibt_enrolments; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_enrolments (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    app_user_id uuid NOT NULL,
    registration_id uuid,
    cohort text DEFAULT 'cohort-1'::text NOT NULL,
    status text DEFAULT 'Active'::text NOT NULL,
    granted_by uuid,
    enrolled_at timestamp with time zone DEFAULT now() NOT NULL,
    access_expires_at timestamp with time zone,
    net_fee_aed numeric,
    final_assessment_passed_at timestamp with time zone,
    final_assessment_score numeric,
    certificate_serial text,
    certificate_issued_at timestamp with time zone,
    certificate_video_percent numeric,
    certificate_revoked_at timestamp with time zone,
    fee_refunded_at timestamp with time zone,
    notes text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ibt_enrolments_status CHECK ((status = ANY (ARRAY['Active'::text, 'Suspended'::text, 'Completed'::text, 'Revoked'::text])))
);


ALTER TABLE public.ibt_enrolments OWNER TO postgres;

--
-- Name: ibt_lesson_progress; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_lesson_progress (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    enrolment_id uuid NOT NULL,
    lesson_id uuid NOT NULL,
    watched_buckets integer[] DEFAULT '{}'::integer[] NOT NULL,
    total_buckets integer NOT NULL,
    percent_watched numeric DEFAULT 0 NOT NULL,
    furthest_second integer DEFAULT 0 NOT NULL,
    first_started_at timestamp with time zone DEFAULT now() NOT NULL,
    last_seen_at timestamp with time zone DEFAULT now() NOT NULL,
    completed_at timestamp with time zone
);


ALTER TABLE public.ibt_lesson_progress OWNER TO postgres;

--
-- Name: ibt_lessons; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_lessons (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    module_id uuid NOT NULL,
    "position" integer DEFAULT 0 NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    objective text,
    duration_seconds integer NOT NULL,
    video_provider text DEFAULT 'supabase'::text NOT NULL,
    video_ref text,
    is_required boolean DEFAULT true NOT NULL,
    is_published boolean DEFAULT false NOT NULL,
    resources jsonb DEFAULT '[]'::jsonb NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    captions_ref text,
    CONSTRAINT ibt_lessons_duration_positive CHECK ((duration_seconds > 0)),
    CONSTRAINT ibt_lessons_provider CHECK ((video_provider = ANY (ARRAY['supabase'::text, 'url'::text, 'iframe'::text, 'stream'::text]))),
    CONSTRAINT ibt_lessons_publishable CHECK (((NOT is_published) OR (COALESCE(video_ref, ''::text) <> ''::text))),
    CONSTRAINT ibt_lessons_required_is_trackable CHECK ((NOT (is_required AND (video_provider = 'iframe'::text))))
);


ALTER TABLE public.ibt_lessons OWNER TO postgres;

--
-- Name: ibt_modules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_modules (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    cohort text DEFAULT 'cohort-1'::text NOT NULL,
    "position" integer DEFAULT 0 NOT NULL,
    title text NOT NULL,
    slug text NOT NULL,
    topic_area text,
    summary text,
    is_published boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.ibt_modules OWNER TO postgres;

--
-- Name: ibt_enrolment_progress; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.ibt_enrolment_progress WITH (security_invoker='on') AS
 SELECT e.id AS enrolment_id,
    e.app_user_id,
    e.cohort,
    e.status,
    count(l.id) FILTER (WHERE l.is_required) AS required_lessons,
    count(p.completed_at) FILTER (WHERE l.is_required) AS required_lessons_completed,
    COALESCE(sum(p.total_buckets) FILTER (WHERE l.is_required), (0)::bigint) AS required_buckets,
    COALESCE(sum(COALESCE(array_length(p.watched_buckets, 1), 0)) FILTER (WHERE l.is_required), (0)::bigint) AS watched_required_buckets,
        CASE
            WHEN (COALESCE(sum(ceil(((l.duration_seconds)::numeric / (public.ibt_bucket_seconds())::numeric))) FILTER (WHERE l.is_required), (0)::numeric) = (0)::numeric) THEN (0)::numeric
            ELSE round((((COALESCE(sum(COALESCE(array_length(p.watched_buckets, 1), 0)) FILTER (WHERE l.is_required), (0)::bigint))::numeric * (100)::numeric) / sum(ceil(((l.duration_seconds)::numeric / (public.ibt_bucket_seconds())::numeric))) FILTER (WHERE l.is_required)), 2)
        END AS required_percent_watched,
    max(p.last_seen_at) AS last_activity_at
   FROM (((public.ibt_enrolments e
     LEFT JOIN public.ibt_modules m ON (((m.cohort = e.cohort) AND m.is_published)))
     LEFT JOIN public.ibt_lessons l ON (((l.module_id = m.id) AND l.is_published)))
     LEFT JOIN public.ibt_lesson_progress p ON (((p.enrolment_id = e.id) AND (p.lesson_id = l.id))))
  GROUP BY e.id, e.app_user_id, e.cohort, e.status;


ALTER VIEW public.ibt_enrolment_progress OWNER TO postgres;

--
-- Name: ibt_lesson_queries; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_lesson_queries (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    enrolment_id uuid NOT NULL,
    lesson_id uuid,
    body text NOT NULL,
    answer text,
    answered_by uuid,
    answered_at timestamp with time zone,
    is_pinned boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ibt_lesson_queries_body_not_blank CHECK ((length(TRIM(BOTH FROM body)) > 0))
);


ALTER TABLE public.ibt_lesson_queries OWNER TO postgres;

--
-- Name: ibt_partner_users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_partner_users (
    app_user_id uuid NOT NULL,
    cohort text,
    display_name text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.ibt_partner_users OWNER TO postgres;

--
-- Name: ibt_pending_partners; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_pending_partners (
    email text NOT NULL,
    cohort text,
    display_name text,
    invited_by uuid,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.ibt_pending_partners OWNER TO postgres;

--
-- Name: ibt_questions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_questions (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    cohort text DEFAULT 'cohort-1'::text NOT NULL,
    module_id uuid,
    topic_area text,
    kind text DEFAULT 'quiz'::text NOT NULL,
    variant text DEFAULT 'A'::text NOT NULL,
    prompt text NOT NULL,
    options jsonb NOT NULL,
    correct_index integer NOT NULL,
    rationale text,
    "position" integer DEFAULT 0 NOT NULL,
    is_published boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT ibt_questions_key_in_range CHECK (((correct_index >= 0) AND (correct_index < jsonb_array_length(options)))),
    CONSTRAINT ibt_questions_kind CHECK ((kind = ANY (ARRAY['quiz'::text, 'final'::text]))),
    CONSTRAINT ibt_questions_options_shape CHECK (((jsonb_typeof(options) = 'array'::text) AND ((jsonb_array_length(options) >= 2) AND (jsonb_array_length(options) <= 8)))),
    CONSTRAINT ibt_questions_scoped CHECK ((((kind = 'quiz'::text) AND (module_id IS NOT NULL)) OR ((kind = 'final'::text) AND (topic_area IS NOT NULL))))
);


ALTER TABLE public.ibt_questions OWNER TO postgres;

--
-- Name: ibt_question_coverage; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.ibt_question_coverage WITH (security_invoker='on') AS
 SELECT q.cohort,
    q.kind,
    q.variant,
    COALESCE(q.topic_area, m.topic_area, 'Unassigned'::text) AS topic_area,
    count(*) AS total,
    count(*) FILTER (WHERE q.is_published) AS published
   FROM (public.ibt_questions q
     LEFT JOIN public.ibt_modules m ON ((m.id = q.module_id)))
  GROUP BY q.cohort, q.kind, q.variant, COALESCE(q.topic_area, m.topic_area, 'Unassigned'::text);


ALTER VIEW public.ibt_question_coverage OWNER TO postgres;

--
-- Name: ibt_registrations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_registrations (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    cohort text DEFAULT 'cohort-1'::text NOT NULL,
    name text NOT NULL,
    email text,
    phone text,
    emirate text,
    amount_paid numeric DEFAULT 1499 NOT NULL,
    ziina_payment_intent_id text,
    ziina_status text,
    status text DEFAULT 'Pending'::text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    is_deposit boolean DEFAULT false NOT NULL,
    balance_due_aed numeric
);


ALTER TABLE public.ibt_registrations OWNER TO postgres;

--
-- Name: ibt_royalty_ledger; Type: VIEW; Schema: public; Owner: postgres
--

CREATE VIEW public.ibt_royalty_ledger WITH (security_invoker='on') AS
 SELECT e.id AS enrolment_id,
    e.cohort,
    u.full_name,
    e.certificate_serial,
    e.certificate_issued_at,
    e.certificate_revoked_at,
    e.certificate_video_percent,
    e.fee_refunded_at,
    COALESCE(e.net_fee_aed, r.amount_paid) AS net_fee_aed,
    COALESCE(e.certificate_video_percent, ep.required_percent_watched) AS required_percent_watched,
    (COALESCE(e.net_fee_aed, r.amount_paid, (0)::numeric) >= (150)::numeric) AS fee_ok,
    (COALESCE(e.certificate_video_percent, ep.required_percent_watched) >= (90)::numeric) AS video_ok,
    (e.final_assessment_passed_at IS NOT NULL) AS assessment_ok,
    (e.certificate_issued_at IS NOT NULL) AS certificate_ok,
    ((e.certificate_issued_at IS NOT NULL) AND (e.certificate_issued_at <= (now() - '30 days'::interval)) AND (e.fee_refunded_at IS NULL) AND (e.certificate_revoked_at IS NULL)) AS clearance_ok,
    ((COALESCE(e.net_fee_aed, r.amount_paid, (0)::numeric) >= (150)::numeric) AND (COALESCE(e.certificate_video_percent, ep.required_percent_watched) >= (90)::numeric) AND (e.final_assessment_passed_at IS NOT NULL) AND (e.certificate_issued_at IS NOT NULL) AND (e.certificate_issued_at <= (now() - '30 days'::interval)) AND (e.fee_refunded_at IS NULL) AND (e.certificate_revoked_at IS NULL)) AS is_qualifying,
    (e.certificate_issued_at + '30 days'::interval) AS qualifies_on,
    (150)::numeric AS royalty_aed
   FROM (((public.ibt_enrolments e
     JOIN public.ibt_enrolment_progress ep ON ((ep.enrolment_id = e.id)))
     LEFT JOIN public.app_users u ON ((u.id = e.app_user_id)))
     LEFT JOIN public.ibt_registrations r ON ((r.id = e.registration_id)));


ALTER VIEW public.ibt_royalty_ledger OWNER TO postgres;

--
-- Name: ibt_view_events; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.ibt_view_events (
    id bigint NOT NULL,
    enrolment_id uuid NOT NULL,
    lesson_id uuid NOT NULL,
    kind text NOT NULL,
    position_second integer,
    new_buckets integer DEFAULT 0 NOT NULL,
    detail text,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.ibt_view_events OWNER TO postgres;

--
-- Name: ibt_view_events_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.ibt_view_events_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.ibt_view_events_id_seq OWNER TO postgres;

--
-- Name: ibt_view_events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.ibt_view_events_id_seq OWNED BY public.ibt_view_events.id;


--
-- Name: ibt_view_events id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_view_events ALTER COLUMN id SET DEFAULT nextval('public.ibt_view_events_id_seq'::regclass);


--
-- Name: app_secrets app_secrets_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.app_secrets
    ADD CONSTRAINT app_secrets_pkey PRIMARY KEY (key);


--
-- Name: app_users app_users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.app_users
    ADD CONSTRAINT app_users_pkey PRIMARY KEY (id);


--
-- Name: ibt_attempt_answers ibt_attempt_answers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempt_answers
    ADD CONSTRAINT ibt_attempt_answers_pkey PRIMARY KEY (attempt_id, question_id);


--
-- Name: ibt_attempts ibt_attempts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempts
    ADD CONSTRAINT ibt_attempts_pkey PRIMARY KEY (id);


--
-- Name: ibt_cohort_config ibt_cohort_config_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_cohort_config
    ADD CONSTRAINT ibt_cohort_config_pkey PRIMARY KEY (cohort);


--
-- Name: ibt_enrolments ibt_enrolments_app_user_id_cohort_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_app_user_id_cohort_key UNIQUE (app_user_id, cohort);


--
-- Name: ibt_enrolments ibt_enrolments_certificate_serial_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_certificate_serial_key UNIQUE (certificate_serial);


--
-- Name: ibt_enrolments ibt_enrolments_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_pkey PRIMARY KEY (id);


--
-- Name: ibt_lesson_progress ibt_lesson_progress_enrolment_id_lesson_id_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_progress
    ADD CONSTRAINT ibt_lesson_progress_enrolment_id_lesson_id_key UNIQUE (enrolment_id, lesson_id);


--
-- Name: ibt_lesson_progress ibt_lesson_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_progress
    ADD CONSTRAINT ibt_lesson_progress_pkey PRIMARY KEY (id);


--
-- Name: ibt_lesson_queries ibt_lesson_queries_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_queries
    ADD CONSTRAINT ibt_lesson_queries_pkey PRIMARY KEY (id);


--
-- Name: ibt_lessons ibt_lessons_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lessons
    ADD CONSTRAINT ibt_lessons_pkey PRIMARY KEY (id);


--
-- Name: ibt_lessons ibt_lessons_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lessons
    ADD CONSTRAINT ibt_lessons_slug_key UNIQUE (slug);


--
-- Name: ibt_modules ibt_modules_cohort_slug_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_modules
    ADD CONSTRAINT ibt_modules_cohort_slug_key UNIQUE (cohort, slug);


--
-- Name: ibt_modules ibt_modules_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_modules
    ADD CONSTRAINT ibt_modules_pkey PRIMARY KEY (id);


--
-- Name: ibt_partner_users ibt_partner_users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_partner_users
    ADD CONSTRAINT ibt_partner_users_pkey PRIMARY KEY (app_user_id);


--
-- Name: ibt_pending_partners ibt_pending_partners_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_pending_partners
    ADD CONSTRAINT ibt_pending_partners_pkey PRIMARY KEY (email);


--
-- Name: ibt_questions ibt_questions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_questions
    ADD CONSTRAINT ibt_questions_pkey PRIMARY KEY (id);


--
-- Name: ibt_registrations ibt_registrations_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_registrations
    ADD CONSTRAINT ibt_registrations_pkey PRIMARY KEY (id);


--
-- Name: ibt_view_events ibt_view_events_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_view_events
    ADD CONSTRAINT ibt_view_events_pkey PRIMARY KEY (id);


--
-- Name: ibt_attempts_enrolment_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_attempts_enrolment_idx ON public.ibt_attempts USING btree (enrolment_id, kind, started_at DESC);


--
-- Name: ibt_enrolments_cohort_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_enrolments_cohort_idx ON public.ibt_enrolments USING btree (cohort, status, enrolled_at DESC);


--
-- Name: ibt_enrolments_registration_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_enrolments_registration_idx ON public.ibt_enrolments USING btree (registration_id);


--
-- Name: ibt_lesson_progress_enrolment_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lesson_progress_enrolment_idx ON public.ibt_lesson_progress USING btree (enrolment_id);


--
-- Name: ibt_lesson_progress_lesson_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lesson_progress_lesson_idx ON public.ibt_lesson_progress USING btree (lesson_id);


--
-- Name: ibt_lesson_queries_enrolment_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lesson_queries_enrolment_idx ON public.ibt_lesson_queries USING btree (enrolment_id, created_at DESC);


--
-- Name: ibt_lesson_queries_lesson_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lesson_queries_lesson_idx ON public.ibt_lesson_queries USING btree (lesson_id, created_at DESC);


--
-- Name: ibt_lesson_queries_open_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lesson_queries_open_idx ON public.ibt_lesson_queries USING btree (created_at) WHERE (answered_at IS NULL);


--
-- Name: ibt_lessons_module_order_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_lessons_module_order_idx ON public.ibt_lessons USING btree (module_id, "position", created_at);


--
-- Name: ibt_modules_order_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_modules_order_idx ON public.ibt_modules USING btree (cohort, "position", created_at);


--
-- Name: ibt_questions_final_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_questions_final_idx ON public.ibt_questions USING btree (cohort, variant, topic_area) WHERE ((kind = 'final'::text) AND is_published);


--
-- Name: ibt_questions_quiz_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_questions_quiz_idx ON public.ibt_questions USING btree (module_id, variant, "position") WHERE ((kind = 'quiz'::text) AND is_published);


--
-- Name: ibt_registrations_email_lower_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_registrations_email_lower_idx ON public.ibt_registrations USING btree (lower(TRIM(BOTH FROM email)));


--
-- Name: ibt_registrations_status_created_at_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_registrations_status_created_at_idx ON public.ibt_registrations USING btree (status, created_at DESC);


--
-- Name: ibt_registrations_ziina_payment_intent_id_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_registrations_ziina_payment_intent_id_idx ON public.ibt_registrations USING btree (ziina_payment_intent_id);


--
-- Name: ibt_view_events_enrolment_idx; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX ibt_view_events_enrolment_idx ON public.ibt_view_events USING btree (enrolment_id, created_at DESC);


--
-- Name: app_users on_app_user_ibt_autogrant; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER on_app_user_ibt_autogrant AFTER INSERT ON public.app_users FOR EACH ROW EXECUTE FUNCTION public.ibt_autogrant_enrolment();


--
-- Name: app_users app_users_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.app_users
    ADD CONSTRAINT app_users_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;


--
-- Name: ibt_attempt_answers ibt_attempt_answers_attempt_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempt_answers
    ADD CONSTRAINT ibt_attempt_answers_attempt_id_fkey FOREIGN KEY (attempt_id) REFERENCES public.ibt_attempts(id) ON DELETE CASCADE;


--
-- Name: ibt_attempt_answers ibt_attempt_answers_question_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempt_answers
    ADD CONSTRAINT ibt_attempt_answers_question_id_fkey FOREIGN KEY (question_id) REFERENCES public.ibt_questions(id) ON DELETE CASCADE;


--
-- Name: ibt_attempts ibt_attempts_enrolment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempts
    ADD CONSTRAINT ibt_attempts_enrolment_id_fkey FOREIGN KEY (enrolment_id) REFERENCES public.ibt_enrolments(id) ON DELETE CASCADE;


--
-- Name: ibt_attempts ibt_attempts_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_attempts
    ADD CONSTRAINT ibt_attempts_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.ibt_modules(id) ON DELETE SET NULL;


--
-- Name: ibt_enrolments ibt_enrolments_app_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_app_user_id_fkey FOREIGN KEY (app_user_id) REFERENCES public.app_users(id) ON DELETE CASCADE;


--
-- Name: ibt_enrolments ibt_enrolments_granted_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_granted_by_fkey FOREIGN KEY (granted_by) REFERENCES public.app_users(id);


--
-- Name: ibt_enrolments ibt_enrolments_registration_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_enrolments
    ADD CONSTRAINT ibt_enrolments_registration_id_fkey FOREIGN KEY (registration_id) REFERENCES public.ibt_registrations(id) ON DELETE SET NULL;


--
-- Name: ibt_lesson_progress ibt_lesson_progress_enrolment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_progress
    ADD CONSTRAINT ibt_lesson_progress_enrolment_id_fkey FOREIGN KEY (enrolment_id) REFERENCES public.ibt_enrolments(id) ON DELETE CASCADE;


--
-- Name: ibt_lesson_progress ibt_lesson_progress_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_progress
    ADD CONSTRAINT ibt_lesson_progress_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.ibt_lessons(id) ON DELETE CASCADE;


--
-- Name: ibt_lesson_queries ibt_lesson_queries_answered_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_queries
    ADD CONSTRAINT ibt_lesson_queries_answered_by_fkey FOREIGN KEY (answered_by) REFERENCES public.app_users(id);


--
-- Name: ibt_lesson_queries ibt_lesson_queries_enrolment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_queries
    ADD CONSTRAINT ibt_lesson_queries_enrolment_id_fkey FOREIGN KEY (enrolment_id) REFERENCES public.ibt_enrolments(id) ON DELETE CASCADE;


--
-- Name: ibt_lesson_queries ibt_lesson_queries_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lesson_queries
    ADD CONSTRAINT ibt_lesson_queries_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.ibt_lessons(id) ON DELETE SET NULL;


--
-- Name: ibt_lessons ibt_lessons_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_lessons
    ADD CONSTRAINT ibt_lessons_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.ibt_modules(id) ON DELETE CASCADE;


--
-- Name: ibt_partner_users ibt_partner_users_app_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_partner_users
    ADD CONSTRAINT ibt_partner_users_app_user_id_fkey FOREIGN KEY (app_user_id) REFERENCES public.app_users(id) ON DELETE CASCADE;


--
-- Name: ibt_pending_partners ibt_pending_partners_invited_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_pending_partners
    ADD CONSTRAINT ibt_pending_partners_invited_by_fkey FOREIGN KEY (invited_by) REFERENCES public.app_users(id);


--
-- Name: ibt_questions ibt_questions_module_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_questions
    ADD CONSTRAINT ibt_questions_module_id_fkey FOREIGN KEY (module_id) REFERENCES public.ibt_modules(id) ON DELETE CASCADE;


--
-- Name: ibt_view_events ibt_view_events_enrolment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_view_events
    ADD CONSTRAINT ibt_view_events_enrolment_id_fkey FOREIGN KEY (enrolment_id) REFERENCES public.ibt_enrolments(id) ON DELETE CASCADE;


--
-- Name: ibt_view_events ibt_view_events_lesson_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.ibt_view_events
    ADD CONSTRAINT ibt_view_events_lesson_id_fkey FOREIGN KEY (lesson_id) REFERENCES public.ibt_lessons(id) ON DELETE CASCADE;


--
-- Name: app_secrets; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.app_secrets ENABLE ROW LEVEL SECURITY;

--
-- Name: app_users; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.app_users ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_attempt_answers; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_attempt_answers ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_attempt_answers ibt_attempt_answers_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_attempt_answers_read ON public.ibt_attempt_answers FOR SELECT USING ((public.is_staff() OR (EXISTS ( SELECT 1
   FROM public.ibt_attempts a
  WHERE ((a.id = ibt_attempt_answers.attempt_id) AND public.ibt_owns_enrolment(a.enrolment_id))))));


--
-- Name: ibt_attempts; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_attempts ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_attempts ibt_attempts_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_attempts_read ON public.ibt_attempts FOR SELECT USING ((public.is_staff() OR public.ibt_owns_enrolment(enrolment_id)));


--
-- Name: ibt_cohort_config; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_cohort_config ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_cohort_config ibt_cohort_config_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_cohort_config_read ON public.ibt_cohort_config FOR SELECT USING (((public.ibt_enrolment_for(cohort) IS NOT NULL) OR public.ibt_is_partner()));


--
-- Name: ibt_cohort_config ibt_cohort_config_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_cohort_config_staff_all ON public.ibt_cohort_config USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_enrolments; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_enrolments ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_enrolments ibt_enrolments_own_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_enrolments_own_read ON public.ibt_enrolments FOR SELECT USING ((app_user_id = auth.uid()));


--
-- Name: ibt_enrolments ibt_enrolments_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_enrolments_staff_all ON public.ibt_enrolments USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_lesson_progress; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_lesson_progress ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_lesson_progress ibt_lesson_progress_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_progress_read ON public.ibt_lesson_progress FOR SELECT USING ((public.is_staff() OR public.ibt_owns_enrolment(enrolment_id)));


--
-- Name: ibt_lesson_queries; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_lesson_queries ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_lesson_queries ibt_lesson_queries_partner_answer; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_queries_partner_answer ON public.ibt_lesson_queries FOR UPDATE USING (public.ibt_is_partner()) WITH CHECK (public.ibt_is_partner());


--
-- Name: ibt_lesson_queries ibt_lesson_queries_partner_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_queries_partner_read ON public.ibt_lesson_queries FOR SELECT USING (public.ibt_is_partner());


--
-- Name: ibt_lesson_queries ibt_lesson_queries_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_queries_staff_all ON public.ibt_lesson_queries USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_lesson_queries ibt_lesson_queries_student_insert; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_queries_student_insert ON public.ibt_lesson_queries FOR INSERT WITH CHECK ((public.ibt_owns_enrolment(enrolment_id) AND (answer IS NULL) AND (answered_at IS NULL) AND (answered_by IS NULL) AND (NOT is_pinned)));


--
-- Name: ibt_lesson_queries ibt_lesson_queries_student_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lesson_queries_student_read ON public.ibt_lesson_queries FOR SELECT USING ((public.ibt_owns_enrolment(enrolment_id) OR (is_pinned AND (answered_at IS NOT NULL) AND (lesson_id IS NOT NULL) AND public.ibt_lesson_is_visible(lesson_id))));


--
-- Name: ibt_lessons; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_lessons ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_lessons ibt_lessons_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lessons_staff_all ON public.ibt_lessons USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_lessons ibt_lessons_student_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_lessons_student_read ON public.ibt_lessons FOR SELECT USING ((is_published AND public.ibt_can_view_module(module_id)));


--
-- Name: ibt_modules; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_modules ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_modules ibt_modules_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_modules_staff_all ON public.ibt_modules USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_modules ibt_modules_student_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_modules_student_read ON public.ibt_modules FOR SELECT USING ((is_published AND (public.ibt_enrolment_for(cohort) IS NOT NULL)));


--
-- Name: ibt_partner_users; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_partner_users ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_partner_users ibt_partner_users_own_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_partner_users_own_read ON public.ibt_partner_users FOR SELECT USING ((app_user_id = auth.uid()));


--
-- Name: ibt_partner_users ibt_partner_users_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_partner_users_staff_all ON public.ibt_partner_users USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_pending_partners; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_pending_partners ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_pending_partners ibt_pending_partners_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_pending_partners_staff_all ON public.ibt_pending_partners USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_questions; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_questions ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_questions ibt_questions_partner_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_questions_partner_read ON public.ibt_questions FOR SELECT USING (public.ibt_is_partner());


--
-- Name: ibt_questions ibt_questions_staff_all; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_questions_staff_all ON public.ibt_questions USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_registrations; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_registrations ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_registrations ibt_registrations_insert_anon; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_registrations_insert_anon ON public.ibt_registrations FOR INSERT WITH CHECK (true);


--
-- Name: ibt_registrations ibt_registrations_staff_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_registrations_staff_read ON public.ibt_registrations FOR SELECT USING (public.is_staff());


--
-- Name: ibt_registrations ibt_registrations_staff_update; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_registrations_staff_update ON public.ibt_registrations FOR UPDATE USING (public.is_staff()) WITH CHECK (public.is_staff());


--
-- Name: ibt_view_events; Type: ROW SECURITY; Schema: public; Owner: postgres
--

ALTER TABLE public.ibt_view_events ENABLE ROW LEVEL SECURITY;

--
-- Name: ibt_view_events ibt_view_events_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY ibt_view_events_read ON public.ibt_view_events FOR SELECT USING ((public.is_staff() OR public.ibt_owns_enrolment(enrolment_id)));


--
-- Name: app_users me_read; Type: POLICY; Schema: public; Owner: postgres
--

CREATE POLICY me_read ON public.app_users FOR SELECT USING (((id = ( SELECT auth.uid() AS uid)) OR public.is_staff()));


--
-- Name: FUNCTION attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text) TO anon;
GRANT ALL ON FUNCTION public.attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text) TO authenticated;
GRANT ALL ON FUNCTION public.attach_ibt_registration_intent(p_registration_id uuid, p_payment_intent_id text, p_status text) TO service_role;


--
-- Name: FUNCTION complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text) TO anon;
GRANT ALL ON FUNCTION public.complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text) TO authenticated;
GRANT ALL ON FUNCTION public.complete_ibt_registration_payment(p_payment_intent_id text, p_status text, p_secret text) TO service_role;


--
-- Name: FUNCTION get_ibt_payment_intent_id(p_registration_id uuid); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.get_ibt_payment_intent_id(p_registration_id uuid) TO anon;
GRANT ALL ON FUNCTION public.get_ibt_payment_intent_id(p_registration_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.get_ibt_payment_intent_id(p_registration_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_admin_enrolments(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_admin_enrolments(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_admin_enrolments(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_admin_enrolments(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_admin_enrolments(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_answer_query(p_id uuid, p_answer text, p_pin boolean); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean) TO anon;
GRANT ALL ON FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_answer_query(p_id uuid, p_answer text, p_pin boolean) TO service_role;


--
-- Name: FUNCTION ibt_attempt_questions(p_attempt_id uuid); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_attempt_questions(p_attempt_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_attempt_review(p_attempt_id uuid); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_attempt_review(p_attempt_id uuid) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_attempt_review(p_attempt_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_attempt_review(p_attempt_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_attempt_review(p_attempt_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_autogrant_enrolment(); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_autogrant_enrolment() TO anon;
GRANT ALL ON FUNCTION public.ibt_autogrant_enrolment() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_autogrant_enrolment() TO service_role;


--
-- Name: FUNCTION ibt_bucket_seconds(); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_bucket_seconds() TO anon;
GRANT ALL ON FUNCTION public.ibt_bucket_seconds() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_bucket_seconds() TO service_role;


--
-- Name: FUNCTION ibt_can_view_module(p_module_id uuid); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_can_view_module(p_module_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_can_view_module(p_module_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_can_view_module(p_module_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_enrolment_for(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_enrolment_for(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_enrolment_for(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_enrolment_for(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_grant_enrolment(p_email text, p_cohort text, p_net_fee numeric, p_registration_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_grant_partner(p_email text, p_cohort text, p_display_name text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_grant_partner(p_email text, p_cohort text, p_display_name text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_grant_partner(p_email text, p_cohort text, p_display_name text) TO anon;
GRANT ALL ON FUNCTION public.ibt_grant_partner(p_email text, p_cohort text, p_display_name text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_grant_partner(p_email text, p_cohort text, p_display_name text) TO service_role;


--
-- Name: FUNCTION ibt_has_any_access(); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_has_any_access() TO anon;
GRANT ALL ON FUNCTION public.ibt_has_any_access() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_has_any_access() TO service_role;


--
-- Name: FUNCTION ibt_instructor_overview(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_instructor_overview(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_instructor_overview(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_instructor_overview(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_instructor_overview(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_instructor_students(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_instructor_students(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_instructor_students(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_instructor_students(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_instructor_students(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_invite_partner(p_email text, p_cohort text, p_display_name text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_invite_partner(p_email text, p_cohort text, p_display_name text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_invite_partner(p_email text, p_cohort text, p_display_name text) TO anon;
GRANT ALL ON FUNCTION public.ibt_invite_partner(p_email text, p_cohort text, p_display_name text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_invite_partner(p_email text, p_cohort text, p_display_name text) TO service_role;


--
-- Name: FUNCTION ibt_is_partner(); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_is_partner() TO anon;
GRANT ALL ON FUNCTION public.ibt_is_partner() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_is_partner() TO service_role;


--
-- Name: FUNCTION ibt_item_analysis(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_item_analysis(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_item_analysis(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_item_analysis(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_item_analysis(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_lesson_engagement(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_lesson_engagement(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_lesson_engagement(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_lesson_engagement(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_lesson_engagement(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_lesson_is_visible(p_lesson_id uuid); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_lesson_is_visible(p_lesson_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_lesson_is_visible(p_lesson_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_lesson_is_visible(p_lesson_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_owns_enrolment(p_enrolment_id uuid); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.ibt_owns_enrolment(p_enrolment_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_owns_enrolment(p_enrolment_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_owns_enrolment(p_enrolment_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_partner_list(); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_partner_list() FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_partner_list() TO anon;
GRANT ALL ON FUNCTION public.ibt_partner_list() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_partner_list() TO service_role;


--
-- Name: FUNCTION ibt_partner_statement(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_partner_statement(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_partner_statement(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_partner_statement(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_partner_statement(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_purge_demo_accounts(); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_purge_demo_accounts() FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_purge_demo_accounts() TO anon;
GRANT ALL ON FUNCTION public.ibt_purge_demo_accounts() TO authenticated;
GRANT ALL ON FUNCTION public.ibt_purge_demo_accounts() TO service_role;


--
-- Name: FUNCTION ibt_query_queue(p_only_open boolean); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_query_queue(p_only_open boolean) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_query_queue(p_only_open boolean) TO anon;
GRANT ALL ON FUNCTION public.ibt_query_queue(p_only_open boolean) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_query_queue(p_only_open boolean) TO service_role;


--
-- Name: FUNCTION ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) TO anon;
GRANT ALL ON FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_record_progress(p_lesson_id uuid, p_buckets integer[], p_position integer) TO service_role;


--
-- Name: FUNCTION ibt_start_attempt(p_kind text, p_module_id uuid); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid) TO anon;
GRANT ALL ON FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid) TO service_role;


--
-- Name: FUNCTION ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) TO anon;
GRANT ALL ON FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_submit_attempt(p_attempt_id uuid, p_answers jsonb) TO service_role;


--
-- Name: FUNCTION ibt_topic_performance(p_cohort text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_topic_performance(p_cohort text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_topic_performance(p_cohort text) TO anon;
GRANT ALL ON FUNCTION public.ibt_topic_performance(p_cohort text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_topic_performance(p_cohort text) TO service_role;


--
-- Name: FUNCTION ibt_verify_certificate(p_serial text); Type: ACL; Schema: public; Owner: postgres
--

REVOKE ALL ON FUNCTION public.ibt_verify_certificate(p_serial text) FROM PUBLIC;
GRANT ALL ON FUNCTION public.ibt_verify_certificate(p_serial text) TO anon;
GRANT ALL ON FUNCTION public.ibt_verify_certificate(p_serial text) TO authenticated;
GRANT ALL ON FUNCTION public.ibt_verify_certificate(p_serial text) TO service_role;


--
-- Name: FUNCTION is_staff(); Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON FUNCTION public.is_staff() TO anon;
GRANT ALL ON FUNCTION public.is_staff() TO authenticated;
GRANT ALL ON FUNCTION public.is_staff() TO service_role;


--
-- Name: TABLE app_secrets; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.app_secrets TO anon;
GRANT ALL ON TABLE public.app_secrets TO authenticated;
GRANT ALL ON TABLE public.app_secrets TO service_role;


--
-- Name: TABLE app_users; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.app_users TO anon;
GRANT ALL ON TABLE public.app_users TO authenticated;
GRANT ALL ON TABLE public.app_users TO service_role;


--
-- Name: TABLE ibt_attempt_answers; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_attempt_answers TO anon;
GRANT ALL ON TABLE public.ibt_attempt_answers TO authenticated;
GRANT ALL ON TABLE public.ibt_attempt_answers TO service_role;


--
-- Name: TABLE ibt_attempts; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_attempts TO anon;
GRANT ALL ON TABLE public.ibt_attempts TO authenticated;
GRANT ALL ON TABLE public.ibt_attempts TO service_role;


--
-- Name: TABLE ibt_cohort_config; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_cohort_config TO anon;
GRANT ALL ON TABLE public.ibt_cohort_config TO authenticated;
GRANT ALL ON TABLE public.ibt_cohort_config TO service_role;


--
-- Name: TABLE ibt_enrolments; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_enrolments TO anon;
GRANT ALL ON TABLE public.ibt_enrolments TO authenticated;
GRANT ALL ON TABLE public.ibt_enrolments TO service_role;


--
-- Name: TABLE ibt_lesson_progress; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_lesson_progress TO anon;
GRANT ALL ON TABLE public.ibt_lesson_progress TO authenticated;
GRANT ALL ON TABLE public.ibt_lesson_progress TO service_role;


--
-- Name: TABLE ibt_lessons; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_lessons TO anon;
GRANT ALL ON TABLE public.ibt_lessons TO authenticated;
GRANT ALL ON TABLE public.ibt_lessons TO service_role;


--
-- Name: TABLE ibt_modules; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_modules TO anon;
GRANT ALL ON TABLE public.ibt_modules TO authenticated;
GRANT ALL ON TABLE public.ibt_modules TO service_role;


--
-- Name: TABLE ibt_enrolment_progress; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_enrolment_progress TO anon;
GRANT ALL ON TABLE public.ibt_enrolment_progress TO authenticated;
GRANT ALL ON TABLE public.ibt_enrolment_progress TO service_role;


--
-- Name: TABLE ibt_lesson_queries; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_lesson_queries TO anon;
GRANT ALL ON TABLE public.ibt_lesson_queries TO authenticated;
GRANT ALL ON TABLE public.ibt_lesson_queries TO service_role;


--
-- Name: TABLE ibt_partner_users; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_partner_users TO anon;
GRANT ALL ON TABLE public.ibt_partner_users TO authenticated;
GRANT ALL ON TABLE public.ibt_partner_users TO service_role;


--
-- Name: TABLE ibt_pending_partners; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_pending_partners TO anon;
GRANT ALL ON TABLE public.ibt_pending_partners TO authenticated;
GRANT ALL ON TABLE public.ibt_pending_partners TO service_role;


--
-- Name: TABLE ibt_questions; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_questions TO anon;
GRANT ALL ON TABLE public.ibt_questions TO authenticated;
GRANT ALL ON TABLE public.ibt_questions TO service_role;


--
-- Name: TABLE ibt_question_coverage; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_question_coverage TO anon;
GRANT ALL ON TABLE public.ibt_question_coverage TO authenticated;
GRANT ALL ON TABLE public.ibt_question_coverage TO service_role;


--
-- Name: TABLE ibt_registrations; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_registrations TO anon;
GRANT ALL ON TABLE public.ibt_registrations TO authenticated;
GRANT ALL ON TABLE public.ibt_registrations TO service_role;


--
-- Name: TABLE ibt_royalty_ledger; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_royalty_ledger TO anon;
GRANT ALL ON TABLE public.ibt_royalty_ledger TO authenticated;
GRANT ALL ON TABLE public.ibt_royalty_ledger TO service_role;


--
-- Name: TABLE ibt_view_events; Type: ACL; Schema: public; Owner: postgres
--

GRANT ALL ON TABLE public.ibt_view_events TO anon;
GRANT ALL ON TABLE public.ibt_view_events TO authenticated;
GRANT ALL ON TABLE public.ibt_view_events TO service_role;


--
--


