-- Two fixes to ibt_start_attempt(). Everything else is as in 0004.
--
-- 1. The final was cut to final_question_count after sorting by topic name, so
--    once the bank held more questions than one sitting uses, the topics last in
--    the alphabet were dropped every time ("Teaching skills" first). It now
--    takes questions from every topic in turn.
-- 2. Starting from two tabs at the same instant could open two sittings, because
--    both looked for an open one before either had saved. Starts now queue per
--    student.
CREATE OR REPLACE FUNCTION public.ibt_start_attempt(p_kind text, p_module_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
  -- One start at a time per student, so two tabs can't each open a sitting.
  perform pg_advisory_xact_lock(hashtextextended('ibt_start_attempt:' || v_enrolment::text, 0));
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
    -- Take questions from every topic in turn until there are enough, then show
    -- them grouped by topic.
    select array_agg(id order by topic_area, pick) into v_ids from (
      select r.id, r.topic_area, r.pick from (
        select q.id, q.topic_area,
               row_number() over (partition by q.topic_area order by random()) as pick
        from ibt_questions q
        where q.cohort = v_cohort and q.kind = 'final' and q.variant = v_variant and q.is_published
      ) r
      order by r.pick, random() limit v_config.final_question_count) s;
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
