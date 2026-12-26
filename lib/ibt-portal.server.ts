import "server-only";
// Server-side data access for the IBT learning portal. Split from
// lib/ibt-portal.ts so the client-side player can share that file's constants
// and formatters without dragging next/headers into the browser bundle.
import { createClient } from "@/lib/supabase/server";
import { streamPlaybackUrl } from "@/lib/cloudflare-stream";
import {
  buildCourseState,
  DEFAULT_COHORT,
  VIDEO_BUCKET,
  type CourseState,
  type IbtAttemptRow,
  type IbtCohortConfigRow,
  type IbtEnrolmentRow,
  type IbtLessonQueryRow,
  type IbtLessonRow,
  type IbtModuleRow,
  type IbtProgressRow,
  type ModuleQuizStatus,
} from "@/lib/ibt-portal";

/**
 * The request-scoped Supabase client, fully typed against the live schema.
 *
 * This was briefly an untyped escape hatch, because the generated
 * database.types.ts is built from the live schema and migration 0036 hadn't been
 * applied yet. Both are now true, so it's just createClient() — kept as a named
 * function only so the IBT call sites read consistently.
 */
export async function ibtDb() {
  return createClient();
}

/**
 * A user's enrolment in a cohort, or null.
 *
 * app_user_id is filtered explicitly rather than left to RLS: a student's
 * policy would narrow this to their own row anyway, but staff can read every
 * enrolment, so without the filter this would return an arbitrary student's row
 * (or fail on multiple) the moment a staff member opened the page.
 */
export async function getEnrolment(appUserId: string, cohort = DEFAULT_COHORT): Promise<IbtEnrolmentRow | null> {
  const { data } = await (await ibtDb())
    .from("ibt_enrolments")
    .select("*")
    .eq("app_user_id", appUserId)
    .eq("cohort", cohort)
    .maybeSingle();
  return (data as IbtEnrolmentRow | null) ?? null;
}

/**
 * Whether to show the student a way into the course at all. Used by the portal
 * shell, so it stays a single indexed count rather than loading the enrolment.
 */
export async function hasIbtAccess(appUserId: string) {
  const { count } = await (await ibtDb())
    .from("ibt_enrolments")
    .select("id", { count: "exact", head: true })
    .eq("app_user_id", appUserId)
    .in("status", ["Active", "Completed"]);
  return (count ?? 0) > 0;
}

/**
 * Curriculum + this enrolment's progress, assembled into the student view.
 *
 * Published-only filtering is belt-and-braces: the student RLS policies already
 * hide unpublished rows, but the same loader serves the staff-preview path
 * where those policies don't apply.
 */
export async function loadCourseState(enrolmentId: string, cohort = DEFAULT_COHORT): Promise<CourseState> {
  const db = await ibtDb();

  const { data: modules } = await db
    .from("ibt_modules")
    .select("*")
    .eq("cohort", cohort)
    .eq("is_published", true)
    .order("position", { ascending: true })
    // Two rows can share a position. ibt_lesson_unlocked() breaks the tie by
    // created_at, so this has to as well: showing them the other way round would
    // open a lesson whose progress the database then refuses.
    .order("created_at", { ascending: true });

  const moduleRows = (modules as IbtModuleRow[] | null) ?? [];
  if (!moduleRows.length) return buildCourseState([], [], []);

  const [{ data: lessons }, { data: progress }, { data: quizStatus }] = await Promise.all([
    db
      .from("ibt_lessons")
      .select("*")
      .in("module_id", moduleRows.map((m) => m.id))
      .eq("is_published", true)
      .order("position", { ascending: true })
      .order("created_at", { ascending: true }),
    db.from("ibt_lesson_progress").select("*").eq("enrolment_id", enrolmentId),
    // Which modules have an assessment, and which this enrolment has passed
    // (students can't read ibt_questions, which holds the answers).
    db.rpc("ibt_module_quiz_status", { p_enrolment_id: enrolmentId }),
  ]);

  return buildCourseState(
    moduleRows,
    (lessons as IbtLessonRow[] | null) ?? [],
    (progress as IbtProgressRow[] | null) ?? [],
    (quizStatus as ModuleQuizStatus[] | null) ?? []
  );
}

/** Whether this account holds an instructor grant. Used by the /portal router. */
export async function isPartnerAccount(appUserId: string) {
  const { count } = await (await ibtDb())
    .from("ibt_partner_users")
    .select("app_user_id", { count: "exact", head: true })
    .eq("app_user_id", appUserId);
  return (count ?? 0) > 0;
}

/**
 * Resolves who is looking at /partner.
 *
 * Staff are allowed through so they can see exactly what the instructor sees —
 * a dashboard whose scope you can't inspect is one you can't be confident about.
 * `isPartner` distinguishes the two so the UI can label a staff view as a preview.
 */
export async function getPartnerContext(appUserId: string, role: string | null) {
  const { data } = await (await ibtDb())
    .from("ibt_partner_users")
    .select("*")
    .eq("app_user_id", appUserId)
    .maybeSingle();

  const partner = data as { display_name: string | null; cohort: string | null } | null;
  const isStaff = role === "master_admin" || role === "clinical_lead" || role === "staff";

  return {
    partner,
    isPartner: !!partner,
    isStaffPreview: !partner && isStaff,
    allowed: !!partner || isStaff,
    displayName: partner?.display_name ?? null,
    cohort: partner?.cohort ?? null,
  };
}

export async function getCohortConfig(cohort = DEFAULT_COHORT): Promise<IbtCohortConfigRow | null> {
  const { data } = await (await ibtDb()).from("ibt_cohort_config").select("*").eq("cohort", cohort).maybeSingle();
  return (data as IbtCohortConfigRow | null) ?? null;
}

/** A student's sittings, newest first. RLS scopes this to their own enrolment. */
export async function getAttempts(enrolmentId: string): Promise<IbtAttemptRow[]> {
  const { data } = await (await ibtDb())
    .from("ibt_attempts")
    .select("*")
    .eq("enrolment_id", enrolmentId)
    .order("started_at", { ascending: false });
  return (data as IbtAttemptRow[] | null) ?? [];
}

/**
 * Questions on a lesson.
 *
 * No filtering by enrolment here on purpose — the RLS policy already returns the
 * caller's own questions plus any *pinned, answered* question on a lesson they
 * can see. Filtering to the caller in TS would throw away the pinned ones, which
 * are the whole reason a good answer is worth writing carefully.
 */
export async function getLessonQueries(lessonId: string): Promise<IbtLessonQueryRow[]> {
  const { data } = await (await ibtDb())
    .from("ibt_lesson_queries")
    .select("*")
    .eq("lesson_id", lessonId)
    .order("created_at", { ascending: false });
  return (data as IbtLessonQueryRow[] | null) ?? [];
}

/**
 * Turns a lesson's stored video reference into something a <video> element can
 * load.
 *
 * For 'supabase' the file sits in a private bucket and is never public: each
 * view mints a fresh signed URL. Four hours is generous for a 45-minute lesson
 * but keeps a shared link useless by the next day — and because signing
 * requires the storage policy added in 0036, a student whose enrolment has been
 * revoked can't sign anything even if they kept the page open.
 */
export async function resolveVideoUrl(lesson: Pick<IbtLessonRow, "video_provider" | "video_ref">) {
  if (!lesson.video_ref) return null;

  // Cloudflare Stream: video_ref is a UID, not a URL. Each view gets a freshly
  // signed HLS manifest, the same short-lived pattern as the Supabase bucket.
  if (lesson.video_provider === "stream") return streamPlaybackUrl(lesson.video_ref);

  if (lesson.video_provider !== "supabase") return lesson.video_ref;

  const { data } = await (await ibtDb()).storage.from(VIDEO_BUCKET).createSignedUrl(lesson.video_ref, 60 * 60 * 4);
  return data?.signedUrl ?? null;
}

/**
 * WebVTT captions for a lesson. Schedule 1 makes the transcript a Partner
 * deliverable precisely so Special Minds can produce these.
 *
 * A bare path is treated as living in the same private bucket as the video, so
 * captions inherit the video's access control rather than needing their own.
 */
export async function resolveCaptionsUrl(captionsRef: string | null) {
  if (!captionsRef) return null;
  if (/^https?:\/\//i.test(captionsRef)) return captionsRef;

  const { data } = await (await ibtDb()).storage.from(VIDEO_BUCKET).createSignedUrl(captionsRef, 60 * 60 * 4);
  return data?.signedUrl ?? null;
}
