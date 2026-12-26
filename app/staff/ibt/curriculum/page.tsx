import Link from "next/link";
import { ArrowLeft, AlertTriangle, Info } from "lucide-react";
import { getCurrentAppUser, isMasterAdmin } from "@/lib/auth";
import { ibtDb } from "@/lib/ibt-portal.server";
import {
  DEFAULT_COHORT,
  IBAO_TOPIC_AREAS,
  VIDEO_PROVIDERS,
  formatDuration,
  formatHours,
  type IbtLessonRow,
  type IbtModuleRow,
} from "@/lib/ibt-portal";
import { ActionForm } from "@/components/staff/ActionForm";
import { DeleteButton } from "@/components/staff/DeleteButton";
import { DirectUpload } from "@/components/staff/DirectUpload";
import { StreamUpload } from "@/components/staff/StreamUpload";
import { canUploadToStream } from "@/lib/cloudflare-stream";
import {
  createLesson,
  createModule,
  deleteLesson,
  deleteModule,
  updateLesson,
  updateLessonResources,
  updateModule,
} from "../actions";

export const metadata = { title: "IBT Curriculum", robots: { index: false } };

const inputClass = "rounded-md border border-hairline px-3 py-2 text-sm";

const PROVIDER_LABEL: Record<string, string> = {
  stream: "Cloudflare Stream (recommended)",
  supabase: "Our private storage (small files only)",
  url: "Direct MP4 / CDN URL",
  iframe: "Embed — optional lessons only",
};

export default async function IbtCurriculumPage() {
  const appUser = await getCurrentAppUser();
  const canDelete = isMasterAdmin(appUser?.role);
  const db = await ibtDb();

  const [{ data: modules, error }, { data: lessons }] = await Promise.all([
    db.from("ibt_modules").select("*").eq("cohort", DEFAULT_COHORT).order("position", { ascending: true }),
    db.from("ibt_lessons").select("*").order("position", { ascending: true }).order("created_at", { ascending: true }),
  ]);

  const moduleRows = (modules as IbtModuleRow[] | null) ?? [];
  const lessonRows = (lessons as IbtLessonRow[] | null) ?? [];
  // Read once here rather than per lesson — it's just an env check, but this
  // keeps the "not configured" message in one place.
  const streamReady = canUploadToStream();
  const publishedRequiredSeconds = lessonRows
    .filter((l) => l.is_published && l.is_required)
    .reduce((s, l) => s + l.duration_seconds, 0);

  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Students &amp; progress
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl">Curriculum</h1>
        <p className="prose-measure mt-3 text-soft">
          {formatHours(publishedRequiredSeconds)} of required video published, against the 40 hours IBAO mandates.
          Students see published modules and lessons only, in the order set here.
        </p>
      </div>

      {error && (
        <p className="card flex items-start gap-2 p-4 text-sm text-danger">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          Couldn&apos;t load the curriculum: {error.message}. If the tables don&apos;t exist, migration
          0036_ibt_learning_portal.sql hasn&apos;t been applied yet.
        </p>
      )}

      <p className="card flex items-start gap-2 p-4 text-sm text-soft">
        <Info size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
        <span>
          <strong>Duration matters.</strong> Every progress percentage — including the 90% figure the partner royalty
          depends on — is measured against the duration entered here, so it must match the file exactly. Read it off the
          file rather than estimating. Uploads go straight from your browser into private storage, so full 45-minute
          modules are fine.
        </span>
      </p>

      <div className="card p-6">
        <h2 className="text-lg">Add a module</h2>
        <ActionForm action={createModule} submitLabel="Add module" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="title" placeholder="Module title" required className={inputClass} />
            <select name="topic_area" defaultValue="" className={inputClass}>
              <option value="">IBAO topic area (optional)</option>
              {IBAO_TOPIC_AREAS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            <input name="summary" placeholder="One-line summary" className={inputClass + " sm:col-span-2"} />
            <input name="position" type="number" defaultValue={moduleRows.length + 1} placeholder="Order" className={inputClass} />
            <input name="slug" placeholder="Slug (auto from title)" className={inputClass} />
          </div>
          <input type="hidden" name="cohort" value={DEFAULT_COHORT} />
        </ActionForm>
      </div>

      {!moduleRows.length && !error && (
        <p className="card p-6 text-sm text-soft">
          No modules yet. IBAO requires all 7 topic areas be covered — add a module per area to start the module map that
          goes to accreditation.
        </p>
      )}

      {moduleRows.map((module) => {
        const moduleLessons = lessonRows.filter((l) => l.module_id === module.id);
        const seconds = moduleLessons.reduce((s, l) => s + l.duration_seconds, 0);

        return (
          <div key={module.id} className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl">{module.title}</h2>
                <p className="mt-1 text-xs text-soft">
                  {module.topic_area ?? "No topic area set"} · {moduleLessons.length} lessons ·{" "}
                  {formatDuration(seconds)} ·{" "}
                  <span className={module.is_published ? "text-bronze" : "text-danger"}>
                    {module.is_published ? "Published" : "Draft"}
                  </span>
                </p>
              </div>
              {canDelete && (
                <DeleteButton
                  action={deleteModule}
                  hidden={{ id: module.id }}
                  confirmMessage={`Delete "${module.title}"? This removes its ${moduleLessons.length} lessons and every student's recorded progress on them. This can't be undone.`}
                  label={`Delete ${module.title}`}
                />
              )}
            </div>

            <form action={updateModule} className="mt-4 grid gap-3 rounded-xl2 border border-hairline p-4 sm:grid-cols-[1fr_1fr_auto_auto]">
              <input type="hidden" name="id" value={module.id} />
              <input name="title" defaultValue={module.title} className={inputClass} aria-label="Module title" />
              <select name="topic_area" defaultValue={module.topic_area ?? ""} className={inputClass} aria-label="Topic area">
                <option value="">No topic area</option>
                {IBAO_TOPIC_AREAS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <input name="position" type="number" defaultValue={module.position} className={inputClass + " w-20"} aria-label="Order" />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="is_published" defaultChecked={module.is_published} /> Published
              </label>
              <input
                name="summary"
                defaultValue={module.summary ?? ""}
                placeholder="Summary"
                className={inputClass + " sm:col-span-3"}
              />
              <button type="submit" className="btn btn-ghost text-ink">Save</button>
            </form>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-hairline text-soft">
                    <th className="py-2 pr-3">#</th>
                    <th className="py-2 pr-3">Lesson</th>
                    <th className="py-2 pr-3">Duration</th>
                    <th className="py-2 pr-3">Video</th>
                    <th className="py-2 pr-3">Required</th>
                    <th className="py-2 pr-3">Published</th>
                    <th className="py-2 pr-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {moduleLessons.map((lesson) => (
                    <tr key={lesson.id} className="border-b border-hairline align-top last:border-0">
                      <td className="py-3 pr-3 text-soft">{lesson.position}</td>
                      <td className="py-3 pr-3">
                        <span className="font-medium">{lesson.title}</span>
                        <span className="block text-xs text-soft">/{lesson.slug}</span>
                      </td>
                      <td className="py-3 pr-3 tabular-nums text-soft">{formatDuration(lesson.duration_seconds)}</td>
                      <td className="py-3 pr-3 text-xs text-soft">
                        {lesson.video_ref ? (
                          <>
                            <span className="block">{PROVIDER_LABEL[lesson.video_provider]}</span>
                            <span className="block truncate max-w-[18rem]">{lesson.video_ref}</span>
                          </>
                        ) : (
                          <span className="text-danger">No video</span>
                        )}
                      </td>
                      <td className="py-3 pr-3 text-soft">{lesson.is_required ? "Yes" : "Optional"}</td>
                      <td className="py-3 pr-3">
                        <span className={lesson.is_published ? "text-bronze" : "text-soft"}>
                          {lesson.is_published ? "Live" : "Draft"}
                        </span>
                      </td>
                      <td className="py-3 pr-3">
                        <details>
                          <summary className="cursor-pointer text-xs font-semibold text-bronze">Edit</summary>
                          <div className="mt-3 grid gap-3 rounded-xl2 border border-hairline p-4">
                            <ActionForm action={updateLesson} submitLabel="Save lesson" hidden={{ id: lesson.id }}>
                              <div className="grid gap-3 sm:grid-cols-2">
                                <input name="title" defaultValue={lesson.title} className={inputClass} aria-label="Title" />
                                <input
                                  name="duration_seconds"
                                  type="number"
                                  min={1}
                                  defaultValue={lesson.duration_seconds}
                                  className={inputClass}
                                  aria-label="Duration in seconds"
                                />
                                <input
                                  name="objective"
                                  defaultValue={lesson.objective ?? ""}
                                  placeholder="Learning objective"
                                  className={inputClass + " sm:col-span-2"}
                                />
                                <select
                                  name="video_provider"
                                  defaultValue={lesson.video_provider}
                                  className={inputClass}
                                  aria-label="Video source"
                                >
                                  {VIDEO_PROVIDERS.map((p) => (
                                    <option key={p} value={p}>{PROVIDER_LABEL[p]}</option>
                                  ))}
                                </select>
                                <input
                                  name="video_ref"
                                  defaultValue={lesson.video_ref ?? ""}
                                  placeholder="Storage path or URL"
                                  className={inputClass}
                                />
                                <input
                                  name="captions_ref"
                                  defaultValue={lesson.captions_ref ?? ""}
                                  placeholder="Captions (.vtt) path or URL"
                                  className={inputClass + " sm:col-span-2"}
                                />
                                <input
                                  name="position"
                                  type="number"
                                  defaultValue={lesson.position}
                                  className={inputClass}
                                  aria-label="Order"
                                />
                                <div className="flex items-center gap-4 text-sm">
                                  <label className="flex items-center gap-2">
                                    <input type="checkbox" name="is_required" defaultChecked={lesson.is_required} /> Required
                                  </label>
                                  <label className="flex items-center gap-2">
                                    <input type="checkbox" name="is_published" defaultChecked={lesson.is_published} /> Published
                                  </label>
                                </div>
                              </div>
                            </ActionForm>

                            <ActionForm
                              action={updateLessonResources}
                              submitLabel="Save materials"
                              variant="ghost"
                              hidden={{ id: lesson.id }}
                              className="border-t border-hairline pt-4"
                            >
                              <label className="grid gap-1 text-sm font-semibold">
                                Materials
                                <textarea
                                  name="resources"
                                  rows={3}
                                  defaultValue={(Array.isArray(lesson.resources) ? lesson.resources : [])
                                    .map((r) => `${r.label} | ${r.url}`)
                                    .join("\n")}
                                  placeholder={"Module 3 slides | https://…\nData sheet | https://…"}
                                  className={inputClass + " w-full font-mono text-xs"}
                                />
                                <span className="text-xs font-normal text-soft">
                                  One per line, as <code>Label | URL</code>. Slide decks, handouts and references —
                                  Schedule 1 deliverables.
                                </span>
                              </label>
                            </ActionForm>

                            <div className="grid gap-4 border-t border-hairline pt-4">
                              <StreamUpload
                                lessonId={lesson.id}
                                configured={streamReady}
                                // A Stream video with a placeholder duration means
                                // the encode outlived the page. Offer the repair.
                                needsRefresh={
                                  lesson.video_provider === "stream" &&
                                  !!lesson.video_ref &&
                                  lesson.duration_seconds <= 5
                                }
                              />
                              <details>
                                <summary className="cursor-pointer text-xs font-semibold text-soft">
                                  Or upload to our own storage instead
                                </summary>
                                <div className="mt-3 grid gap-4">
                                  <DirectUpload
                                    lessonId={lesson.id}
                                    kind="video"
                                    accept="video/mp4,video/webm"
                                    label="Video file"
                                  />
                                  <p className="text-xs text-soft">
                                    Only suitable for short clips on the current Supabase plan — 1 GB total, 50 MB per
                                    file. A full lesson belongs on Stream.
                                  </p>
                                </div>
                              </details>
                              <DirectUpload
                                lessonId={lesson.id}
                                kind="captions"
                                accept=".vtt,text/vtt"
                                label="Captions (.vtt)"
                              />
                            </div>

                            {canDelete && (
                              <DeleteButton
                                action={deleteLesson}
                                hidden={{ id: lesson.id }}
                                confirmMessage={`Delete "${lesson.title}"? Every student's recorded progress on it goes too. This can't be undone.`}
                                label={`Delete ${lesson.title}`}
                              />
                            )}
                          </div>
                        </details>
                      </td>
                    </tr>
                  ))}
                  {!moduleLessons.length && (
                    <tr>
                      <td colSpan={7} className="py-3 text-sm text-soft">No lessons in this module yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-semibold text-bronze">Add a lesson to this module</summary>
              <ActionForm action={createLesson} submitLabel="Add lesson" className="mt-3" hidden={{ module_id: module.id }}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input name="title" placeholder="Lesson title" required className={inputClass} />
                  <label className="grid gap-1 text-sm">
                    <input
                      name="duration_seconds"
                      type="number"
                      min={1}
                      required
                      defaultValue={1}
                      className={inputClass}
                    />
                    <span className="text-xs text-soft">
                      Duration in seconds. <strong>Leave as 1 if you&apos;re uploading to Cloudflare Stream</strong> — the
                      real duration is read from the file and written here automatically.
                    </span>
                  </label>
                  <input name="objective" placeholder="Learning objective" className={inputClass + " sm:col-span-2"} />
                  <select name="video_provider" defaultValue="supabase" className={inputClass}>
                    {VIDEO_PROVIDERS.map((p) => (
                      <option key={p} value={p}>{PROVIDER_LABEL[p]}</option>
                    ))}
                  </select>
                  <input name="video_ref" placeholder="Storage path or URL (can add later)" className={inputClass} />
                  <input
                    name="position"
                    type="number"
                    defaultValue={moduleLessons.length + 1}
                    className={inputClass}
                    aria-label="Order"
                  />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="is_required" defaultChecked /> Counts toward the 90% requirement
                  </label>
                </div>
              </ActionForm>
            </details>
          </div>
        );
      })}
    </div>
  );
}
