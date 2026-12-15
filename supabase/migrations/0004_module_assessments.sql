-- Special Minds Academy: module assessments must be passed.
--
-- Each module ends with an assessment (an ibt_questions 'quiz', pass mark
-- ibt_cohort_config.quiz_pass_mark, 80%). Until now passing one was optional:
-- the next module opened as soon as the lessons were watched. From here:
--
-- 1. A lesson opens only once every earlier module that has an assessment has
--    a passed attempt, on top of the existing rule that every earlier required
--    lesson is complete. A lesson already completed stays open, so students
--    who were part-way through when this landed can still rewatch what they
--    finished; they just can't start new lessons until they catch up on the
--    assessments. Modules with no published assessment questions don't block.
--
-- 2. The final assessment opens only once every module assessment is passed
--    (as well as 90% of the required video).
--
-- 3. ibt_module_quiz_status() tells the portal, per module, whether it has an
--    assessment and whether this enrolment has passed it. Students can't read
--    ibt_questions (it holds the answers), so this is how the padlocks know.
--
-- 4. A module assessment's review shows the correct answers only once the
--    student has passed that module. Before that it shows which answers were
--    right or wrong, not what the right ones are: retakes are unlimited and
--    the questions don't change, so revealing them after a failed attempt
--    would make passing meaningless. (The final keeps its full review; a
--    re-sit there uses another version of the paper.)
--
-- The question text and answers are loaded straight into the database, not
-- through a migration: this repository is public.

-- ---------- helpers ----------

-- True when the module has at least one published assessment question.
create or replace function public.ibt_module_has_quiz(p_module_id uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
  select exists (select 1 from ibt_questions q
    where q.module_id = p_module_id and q.kind = 'quiz' and q.is_published);
$function$;

-- True when this enrolment has a passed attempt at the module's assessment.
create or replace function public.ibt_module_quiz_passed(p_enrolment_id uuid, p_module_id uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
  select exists (select 1 from ibt_attempts a
    where a.enrolment_id = p_enrolment_id and a.module_id = p_module_id
      and a.kind = 'quiz' and a.passed);
$function$;

-- Internal: only the functions below call these (as their owner). Not
-- callable by clients, so nobody can ask whether another enrolment passed.
revoke all on function public.ibt_module_has_quiz(uuid) from public, anon, authenticated;
revoke all on function public.ibt_module_quiz_passed(uuid, uuid) from public, anon, authenticated;

-- ---------- 1. the unlock rule ----------

create or replace function public.ibt_lesson_unlocked(p_enrolment_id uuid, p_lesson_id uuid)
returns boolean
language plpgsql
stable security definer
set search_path to 'public'
as $function$
declare
  v_cohort  text;
  v_module  uuid;
  v_pos     int;
  v_created timestamptz;
begin
  select m.cohort, m.id, m.position, m.created_at into v_cohort, v_module, v_pos, v_created
  from ibt_lessons l join ibt_modules m on m.id = l.module_id
  where l.id = p_lesson_id;
  if v_cohort is null then return false; end if;

  -- Already finished: always open for review.
  if exists (select 1 from ibt_lesson_progress p
    where p.enrolment_id = p_enrolment_id and p.lesson_id = p_lesson_id and p.completed_at is not null) then
    return true;
  end if;

  -- Every earlier module with an assessment must be passed.
  if exists (select 1 from ibt_modules pm
    where pm.cohort = v_cohort and pm.is_published and pm.id <> v_module
      and (pm.position, pm.created_at) < (v_pos, v_created)
      and ibt_module_has_quiz(pm.id)
      and not ibt_module_quiz_passed(p_enrolment_id, pm.id)) then
    return false;
  end if;

  -- Every earlier required lesson must be complete (unchanged).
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
$function$;

-- ---------- 2. the final needs every module assessment ----------

create or replace function public.ibt_start_attempt(p_kind text, p_module_id uuid default null::uuid)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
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
    if exists (select 1 from ibt_modules m
      where m.cohort = v_cohort and m.is_published and ibt_module_has_quiz(m.id)
        and not ibt_module_quiz_passed(v_enrolment, m.id)) then
      return jsonb_build_object('ok', false, 'reason', 'quizzes_incomplete');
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
end; $function$;

-- ---------- 3. what the portal draws ----------

create or replace function public.ibt_module_quiz_status(p_enrolment_id uuid)
returns table (module_id uuid, has_quiz boolean, passed boolean, best_score numeric)
language sql
stable security definer
set search_path to 'public'
as $function$
  select m.id,
         ibt_module_has_quiz(m.id),
         ibt_module_quiz_passed(p_enrolment_id, m.id),
         (select max(a.score) from ibt_attempts a
           where a.enrolment_id = p_enrolment_id and a.module_id = m.id and a.kind = 'quiz' and a.submitted_at is not null)
  from ibt_enrolments e
  join ibt_modules m on m.cohort = e.cohort and m.is_published
  where e.id = p_enrolment_id
    and (is_staff() or ibt_owns_enrolment(p_enrolment_id));
$function$;

revoke all on function public.ibt_module_quiz_status(uuid) from public, anon;
grant execute on function public.ibt_module_quiz_status(uuid) to authenticated;

-- ---------- 4. no answer key until the module is passed ----------

create or replace function public.ibt_attempt_review(p_attempt_id uuid)
returns table (question_id uuid, prompt text, options jsonb, topic_area text, chosen_index integer,
               correct_index integer, is_correct boolean, rationale text, ordinal integer)
language plpgsql
stable security definer
set search_path to 'public'
as $function$
declare v_att ibt_attempts; v_reveal boolean;
begin
  select * into v_att from ibt_attempts where id = p_attempt_id;
  if v_att.id is null then return; end if;
  if not (ibt_owns_enrolment(v_att.enrolment_id) or is_staff()) then raise exception 'Not authorised'; end if;
  if v_att.submitted_at is null then return; end if;
  v_reveal := v_att.kind <> 'quiz' or is_staff() or ibt_module_quiz_passed(v_att.enrolment_id, v_att.module_id);
  return query select q.id, q.prompt, q.options, q.topic_area,
    a.chosen_index,
    case when v_reveal then q.correct_index end,
    a.is_correct,
    case when v_reveal then q.rationale end,
    ord.n::int
  from unnest(v_att.question_ids) with ordinality as ord(qid, n)
  join ibt_questions q on q.id = ord.qid
  left join ibt_attempt_answers a on a.attempt_id = v_att.id and a.question_id = q.id
  order by ord.n;
end; $function$;
