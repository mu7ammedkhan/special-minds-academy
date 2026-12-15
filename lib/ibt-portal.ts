// Shared model for the IBT learning portal (/portal/training) and its admin
// (/staff/ibt). Schema lives in supabase/migrations/0036_ibt_learning_portal.sql,
// which carries the reasoning behind the numbers below.
//
// Deliberately free of server-only imports: LessonPlayer is a client component
// and pulls its constants and formatters from here, so anything touching
// next/headers or the Supabase server client lives in ibt-portal.server.ts.

// Must match ibt_bucket_seconds() in 0036. Changing it invalidates every
// stored watched_buckets array, so it is a constant in both places.
export const BUCKET_SECONDS = 10;

// Schedule 2(b) of the fulfilment-partner agreement: "not less than 90% of the
// required video content".
export const COMPLETION_PERCENT = 90;

// Clause 7. Per Qualifying Completion, fixed, not indexed to the course price.
export const ROYALTY_AED = 150;

// Schedule 2(a). No Royalty where the net fee retained falls below this.
export const MIN_NET_FEE_AED = 150;

export const DEFAULT_COHORT = "cohort-1";

// How often the player reports coverage. The server rate-limits new coverage to
// roughly wall-clock elapsed time, so a longer interval here doesn't earn more
// credit — it just means a browser crash loses up to this much progress.
export const HEARTBEAT_MS = 10_000;

// IBAO's 7 mandated topic areas (Schedule 1 / IBT-Requirements-v100.pdf, p.4).
// Offered as the admin's topic_area options so the module map that goes to
// accreditation is drawn from the real list rather than typed freehand.
export const IBAO_TOPIC_AREAS = [
  "Disabilities",
  "Behavioural basics",
  "Data collection",
  "Assistance in assessment procedures",
  "Teaching skills",
  "Challenging behaviours",
  "Professional and ethical conduct",
] as const;

export const ENROLMENT_STATUSES = ["Active", "Suspended", "Completed", "Revoked"] as const;
export type EnrolmentStatus = (typeof ENROLMENT_STATUSES)[number];

export const VIDEO_PROVIDERS = ["stream", "supabase", "url", "iframe"] as const;
export type VideoProvider = (typeof VIDEO_PROVIDERS)[number];

export const VIDEO_BUCKET = "ibt-videos";

export type IbtModuleRow = {
  id: string;
  cohort: string;
  position: number;
  title: string;
  slug: string;
  topic_area: string | null;
  summary: string | null;
  is_published: boolean;
  created_at: string;
};

export type IbtLessonResource = { label: string; url: string };

export type IbtLessonRow = {
  id: string;
  module_id: string;
  position: number;
  title: string;
  slug: string;
  objective: string | null;
  duration_seconds: number;
  video_provider: VideoProvider;
  video_ref: string | null;
  /** WebVTT path or URL — Schedule 1's transcript deliverable, processed. */
  captions_ref: string | null;
  is_required: boolean;
  is_published: boolean;
  resources: IbtLessonResource[] | null;
  created_at: string;
};

export type IbtEnrolmentRow = {
  id: string;
  app_user_id: string;
  registration_id: string | null;
  cohort: string;
  status: EnrolmentStatus;
  granted_by: string | null;
  enrolled_at: string;
  access_expires_at: string | null;
  net_fee_aed: number | null;
  final_assessment_passed_at: string | null;
  final_assessment_score: number | null;
  certificate_serial: string | null;
  certificate_issued_at: string | null;
  certificate_video_percent: number | null;
  certificate_revoked_at: string | null;
  fee_refunded_at: string | null;
  notes: string | null;
  created_at: string;
};

export type IbtProgressRow = {
  id: string;
  enrolment_id: string;
  lesson_id: string;
  watched_buckets: number[];
  total_buckets: number;
  percent_watched: number;
  furthest_second: number;
  first_started_at: string;
  last_seen_at: string;
  completed_at: string | null;
};

// ---------- assessments (migration 0037) ----------

export const QUESTION_KINDS = ["quiz", "final"] as const;
export type QuestionKind = (typeof QUESTION_KINDS)[number];

/** Schedule 1 floors. Surfaced in the admin as coverage warnings, not hard limits. */
export const MIN_QUESTIONS_PER_TOPIC_AREA = 10;
export const MIN_FINAL_QUESTIONS = 50;

export type IbtCohortConfigRow = {
  cohort: string;
  final_pass_mark: number;
  quiz_pass_mark: number;
  final_question_count: number;
  certificate_hours: number;
  partner_name: string | null;
  partner_credential: string | null;
  partner_ibao_number: string | null;
  partner_signature_path: string | null;
  director_name: string | null;
  director_signature_path: string | null;
  updated_at: string;
};

export type IbtQuestionRow = {
  id: string;
  cohort: string;
  module_id: string | null;
  topic_area: string | null;
  kind: QuestionKind;
  variant: string;
  prompt: string;
  options: string[];
  correct_index: number;
  rationale: string | null;
  position: number;
  is_published: boolean;
  created_at: string;
};

export type IbtAttemptRow = {
  id: string;
  enrolment_id: string;
  kind: QuestionKind;
  module_id: string | null;
  variant: string;
  attempt_number: number;
  question_ids: string[];
  pass_mark: number;
  correct_count: number | null;
  total_count: number | null;
  score: number | null;
  passed: boolean | null;
  started_at: string;
  submitted_at: string | null;
};

/** What ibt_attempt_questions() returns — note the absent answer key. */
export type ServedQuestion = {
  question_id: string;
  prompt: string;
  options: string[];
  topic_area: string | null;
  ordinal: number;
};

/** What ibt_attempt_review() returns, only ever after submission. */
export type ReviewQuestion = ServedQuestion & {
  chosen_index: number | null;
  /** Null on a module assessment until the student has passed that module (0004). */
  correct_index: number | null;
  is_correct: boolean | null;
  rationale: string | null;
};

export type StartAttemptResult = {
  ok: boolean;
  reason?: "bad_kind" | "no_module" | "not_enrolled" | "no_config" | "video_incomplete" | "module_incomplete" | "quizzes_incomplete" | "no_questions";
  attempt_id?: string;
  resumed?: boolean;
  count?: number;
  pass_mark?: number;
  percent?: number;
};

export type SubmitAttemptResult = {
  ok: boolean;
  reason?: "no_attempt" | "not_yours" | "already_submitted";
  score?: number;
  passed?: boolean;
  correct?: number;
  total?: number;
  pass_mark?: number;
  kind?: QuestionKind;
  /** True only on the first passing final — the Schedule 2(c) moment. */
  recorded_pass?: boolean;
};

export const START_ATTEMPT_MESSAGES: Record<string, string> = {
  bad_kind: "That assessment type doesn't exist.",
  no_module: "That module couldn't be found.",
  not_enrolled: "Your enrolment isn't active.",
  no_config: "This cohort isn't configured yet — please let us know.",
  video_incomplete: "Finish the coursework first — the final assessment opens once you've watched 90% of the required video.",
  module_incomplete: "Finish this module's lessons before taking its assessment.",
  quizzes_incomplete: "Pass every module assessment first — the final assessment opens once they're all passed.",
  no_questions: "No questions have been published for this assessment yet.",
};

// ---------- lesson Q&A (migration 0039) ----------

export type IbtLessonQueryRow = {
  id: string;
  enrolment_id: string;
  lesson_id: string | null;
  body: string;
  answer: string | null;
  answered_by: string | null;
  answered_at: string | null;
  is_pinned: boolean;
  created_at: string;
};

export type IbtQueryQueueRow = {
  id: string;
  enrolment_id: string;
  student_name: string | null;
  lesson_title: string | null;
  module_title: string | null;
  body: string;
  answer: string | null;
  answered_at: string | null;
  is_pinned: boolean;
  created_at: string;
};

/**
 * How long a student can go quiet before the admin flags them.
 *
 * Seven days is the point at which "busy week" becomes "drifted", and it's early
 * enough that a nudge still lands on someone who remembers enrolling. Every
 * royalty, certificate and placement is downstream of completion rate, so this
 * is the most commercially load-bearing number in the file.
 */
export const STALLED_AFTER_DAYS = 7;

// ---------- instructor dashboard (migration 0040) ----------

export type InstructorOverview = {
  students_total: number;
  not_started: number;
  in_progress: number;
  certified: number;
  assessment_passed: number;
  ready_for_final: number;
  avg_coverage: number;
  active_this_week: number;
  open_questions: number;
};

export type InstructorStudentRow = {
  student_name: string;
  cohort: string;
  enrolled_at: string;
  percent_watched: number;
  lessons_completed: number;
  lessons_total: number;
  assessment_score: number | null;
  assessment_passed: boolean;
  attempts_taken: number;
  certified: boolean;
  last_activity_at: string | null;
  days_quiet: number | null;
};

export type ItemAnalysisRow = {
  question_id: string;
  prompt: string;
  topic_area: string | null;
  kind: QuestionKind;
  variant: string;
  is_published: boolean;
  times_answered: number;
  times_correct: number;
  percent_correct: number | null;
};

export type TopicPerformanceRow = {
  topic_area: string;
  questions: number;
  times_answered: number;
  percent_correct: number | null;
};

export type LessonEngagementRow = {
  lesson_id: string;
  lesson_title: string;
  module_title: string;
  ordinal: number;
  duration_seconds: number;
  is_required: boolean;
  students_started: number;
  students_completed: number;
  avg_coverage: number;
};

/**
 * Below this, a question is more likely broken than hard.
 *
 * On a 3-option question, random guessing scores ~33%, so anything under 50%
 * isn't discriminating between students who learned the material and students
 * who didn't — it's either ambiguously worded or testing something the video
 * never actually covers. Both are the instructor's to fix.
 */
export const WEAK_QUESTION_THRESHOLD = 50;

/** Above this, a question is so easy it isn't measuring anything. */
export const TRIVIAL_QUESTION_THRESHOLD = 97;

/** A lesson losing more than this share of the people who start it is worth re-recording. */
export const LESSON_DROPOFF_THRESHOLD = 40;

export type IbtEnrolmentProgressRow = {
  enrolment_id: string;
  app_user_id: string;
  cohort: string;
  status: EnrolmentStatus;
  required_lessons: number;
  required_lessons_completed: number;
  required_buckets: number;
  watched_required_buckets: number;
  required_percent_watched: number;
  last_activity_at: string | null;
};

export type IbtRoyaltyRow = {
  enrolment_id: string;
  cohort: string;
  full_name: string | null;
  certificate_serial: string | null;
  certificate_issued_at: string | null;
  certificate_revoked_at: string | null;
  certificate_video_percent: number | null;
  fee_refunded_at: string | null;
  net_fee_aed: number | null;
  required_percent_watched: number;
  fee_ok: boolean;
  video_ok: boolean;
  assessment_ok: boolean;
  certificate_ok: boolean;
  clearance_ok: boolean;
  is_qualifying: boolean;
  qualifies_on: string | null;
  royalty_aed: number;
};

export type LessonState = IbtLessonRow & {
  moduleId: string;
  moduleTitle: string;
  moduleTopicArea: string | null;
  /** 1-based position across the whole cohort, in curriculum order. */
  order: number;
  progress: IbtProgressRow | null;
  percent: number;
  completed: boolean;
  /**
   * False when an earlier required lesson isn't finished, or an earlier
   * module's assessment isn't passed. A completed lesson is always open.
   */
  unlocked: boolean;
};

/** One row of ibt_module_quiz_status() (migration 0004). */
export type ModuleQuizStatus = {
  module_id: string;
  has_quiz: boolean;
  passed: boolean;
  best_score: number | null;
};

export type ModuleAssessment = {
  /** The module has published assessment questions, so it must be passed. */
  required: boolean;
  passed: boolean;
  bestScore: number | null;
  /** Every required lesson in the module is complete, so it can be taken. */
  open: boolean;
};

export type ModuleState = {
  module: IbtModuleRow;
  lessons: LessonState[];
  completedRequired: number;
  totalRequired: number;
  assessment: ModuleAssessment;
};

export type CourseState = {
  modules: ModuleState[];
  lessons: LessonState[];
  /** Coverage of required video content — the Schedule 2(b) figure. */
  requiredPercent: number;
  requiredLessons: number;
  requiredCompleted: number;
  totalSeconds: number;
  /** The first unlocked, unfinished lesson — "continue where you left off". */
  nextLesson: LessonState | null;
  /** The first module whose assessment is required and not yet passed. */
  pendingAssessment: ModuleState | null;
  /** Every module assessment is passed (true when there are none). */
  assessmentsPassed: boolean;
};

function orderModules(a: IbtModuleRow, b: IbtModuleRow) {
  return a.position - b.position || a.created_at.localeCompare(b.created_at);
}

function orderLessons(a: IbtLessonRow, b: IbtLessonRow) {
  return a.position - b.position || a.created_at.localeCompare(b.created_at);
}

/**
 * Assembles the student-facing course view: curriculum order, per-lesson
 * progress, and which lessons are unlocked.
 *
 * The unlock rule here intentionally mirrors ibt_lesson_unlocked() in the
 * migrations (0004 added the module assessments). This copy draws the
 * padlocks; that copy decides whether a write is accepted. Keeping both means
 * the UI stays instant (no round trip per lesson) without the UI being the
 * thing that enforces the gate.
 *
 * quizStatus is ibt_module_quiz_status() for this enrolment. Left out (the
 * staff view), no module counts as having an assessment.
 */
export function buildCourseState(
  modules: IbtModuleRow[],
  lessons: IbtLessonRow[],
  progress: IbtProgressRow[],
  quizStatus: ModuleQuizStatus[] = []
): CourseState {
  const progressByLesson = new Map(progress.map((p) => [p.lesson_id, p]));
  const quizByModule = new Map(quizStatus.map((q) => [q.module_id, q]));
  const sortedModules = [...modules].sort(orderModules);

  const flat: LessonState[] = [];
  const moduleStates: ModuleState[] = [];

  // Single pass in curriculum order: a lesson is unlocked while no required
  // lesson seen so far is still unfinished and every earlier module's
  // assessment is passed. A finished lesson stays open for review.
  let allPriorRequiredDone = true;
  let allPriorAssessmentsPassed = true;

  // `mod`, not `module`: assigning to the CommonJS `module` identifier is
  // flagged by @next/next/no-assign-module-variable because a bundler can treat
  // it as the real module object and mis-resolve the file.
  for (const mod of sortedModules) {
    const moduleLessons = lessons.filter((l) => l.module_id === mod.id).sort(orderLessons);
    const states: LessonState[] = [];

    for (const lesson of moduleLessons) {
      const p = progressByLesson.get(lesson.id) ?? null;
      const completed = !!p?.completed_at;
      const state: LessonState = {
        ...lesson,
        moduleId: mod.id,
        moduleTitle: mod.title,
        moduleTopicArea: mod.topic_area,
        order: flat.length + 1,
        progress: p,
        percent: Number(p?.percent_watched ?? 0),
        completed,
        unlocked: completed || (allPriorRequiredDone && allPriorAssessmentsPassed),
      };
      if (lesson.is_required && !completed) allPriorRequiredDone = false;
      states.push(state);
      flat.push(state);
    }

    const totalRequired = states.filter((l) => l.is_required).length;
    const completedRequired = states.filter((l) => l.is_required && l.completed).length;
    const quiz = quizByModule.get(mod.id);
    const assessment: ModuleAssessment = {
      required: !!quiz?.has_quiz,
      passed: !!quiz?.passed,
      bestScore: quiz?.best_score == null ? null : Number(quiz.best_score),
      open: completedRequired === totalRequired,
    };
    if (assessment.required && !assessment.passed) allPriorAssessmentsPassed = false;

    moduleStates.push({ module: mod, lessons: states, totalRequired, completedRequired, assessment });
  }

  const required = flat.filter((l) => l.is_required);
  // Denominator comes from the curriculum, not from progress rows, so a lesson
  // never started counts as zero rather than being left out of the average.
  const requiredBuckets = required.reduce((sum, l) => sum + Math.ceil(l.duration_seconds / BUCKET_SECONDS), 0);
  const watchedBuckets = required.reduce((sum, l) => sum + (l.progress?.watched_buckets?.length ?? 0), 0);

  return {
    modules: moduleStates,
    lessons: flat,
    requiredPercent: requiredBuckets ? Math.round((watchedBuckets / requiredBuckets) * 1000) / 10 : 0,
    requiredLessons: required.length,
    requiredCompleted: required.filter((l) => l.completed).length,
    totalSeconds: flat.reduce((sum, l) => sum + l.duration_seconds, 0),
    nextLesson: flat.find((l) => l.unlocked && !l.completed) ?? null,
    pendingAssessment: moduleStates.find((m) => m.assessment.required && !m.assessment.passed) ?? null,
    assessmentsPassed: allPriorAssessmentsPassed,
  };
}

export function formatDuration(seconds: number) {
  const total = Math.max(0, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h}h ${String(m).padStart(2, "0")}m`;
  if (m) return `${m}m ${String(s).padStart(2, "0")}s`;
  return `${s}s`;
}

/**
 * Course-length label. Falls back to minutes under an hour: a cohort part-way
 * through being built, or a demo, would otherwise read "0h of coursework", which
 * looks broken rather than small.
 */
export function formatHours(seconds: number) {
  if (seconds <= 0) return "0h";
  if (seconds < 3600) return `${Math.max(1, Math.round(seconds / 60))}m`;
  return `${Math.round((seconds / 3600) * 10) / 10}h`;
}

/** Certificate serials are shown to students and cited on Royalty statements. */
export function certificateSerial(cohort: string) {
  const year = new Date().getFullYear();
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `SM-IBT-${year}-${cohort.replace(/[^a-z0-9]/gi, "").toUpperCase()}-${suffix}`;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
