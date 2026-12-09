import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { MIN_FINAL_QUESTIONS, MIN_QUESTIONS_PER_TOPIC_AREA, IBAO_TOPIC_AREAS } from "@/lib/ibt-portal";
import { ImportQuestionsForm } from "./ImportQuestionsForm";

export const metadata = { title: "Import Questions", robots: { index: false } };

export default function ImportQuestionsPage() {
  return (
    <div className="grid gap-8">
      <div>
        <Link href="/staff/ibt/questions" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Question bank
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl">Import questions</h1>
        <p className="prose-measure mt-3 text-soft">
          For loading the partner&apos;s bank in bulk — Schedule 1 asks for {MIN_QUESTIONS_PER_TOPIC_AREA} questions per
          topic area and a final of at least {MIN_FINAL_QUESTIONS}, which is not something to type in one at a time.
        </p>
      </div>

      <div className="card p-5 text-sm text-soft">
        <p className="flex items-start gap-2">
          <Info size={16} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
          <span>
            <strong className="text-ink">One row per question.</strong> Put every option in a single cell separated by{" "}
            <code>|</code>, and give the correct answer as either its position (<code>1</code> for the first option) or
            the answer text itself — the importer accepts both. A row that can&apos;t be read is skipped and reported by
            row number, never silently dropped.
          </span>
        </p>
        <p className="mt-3 pl-6">
          <strong className="text-ink">Topic area</strong> must match one of IBAO&apos;s seven:{" "}
          {IBAO_TOPIC_AREAS.join(" · ")}.
        </p>
        <p className="mt-3 pl-6">
          Module quizzes aren&apos;t importable — they belong to a specific module, so they&apos;re added from the
          question bank page instead.
        </p>
      </div>

      <ImportQuestionsForm />
    </div>
  );
}
