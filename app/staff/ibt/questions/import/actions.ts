"use server";
import { revalidatePath } from "next/cache";
import { getCurrentAppUser, isStaffRole } from "@/lib/auth";
import { parseCsv } from "@/lib/csv";
import { ibtDb } from "@/lib/ibt-portal.server";
import { DEFAULT_COHORT, IBAO_TOPIC_AREAS, type QuestionKind } from "@/lib/ibt-portal";

export type ParseState = {
  headers?: string[];
  sample?: string[][];
  rowCount?: number;
  /**
   * The exact text that was parsed, handed back so step two imports precisely
   * what step one previewed. Carried through the form rather than captured on the
   * client, because the source may have been an uploaded file the browser never
   * put in a textarea.
   */
  text?: string;
  error?: string;
};
export type ImportState = { imported?: number; skipped?: number; problems?: string[]; error?: string };

async function requireStaff() {
  const appUser = await getCurrentAppUser();
  if (!appUser || !isStaffRole(appUser.role) || appUser.suspended) return null;
  return appUser;
}

export async function parseQuestionCsv(_prev: ParseState, formData: FormData): Promise<ParseState> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  const file = formData.get("csv_file") as File | null;
  const pasted = String(formData.get("csv_text") || "");
  const text = file && file.size > 0 ? await file.text() : pasted;
  if (!text.trim()) return { error: "Paste some CSV or choose a file." };

  const { headers, rows } = parseCsv(text);
  if (!headers.length) return { error: "Couldn't read a header row." };
  if (!rows.length) return { error: "No data rows found below the header." };

  return { headers, sample: rows.slice(0, 5), rowCount: rows.length, text };
}

/**
 * Bulk-loads the partner's question bank.
 *
 * Schedule 1 obliges them to supply at least 10 questions per topic area and a
 * final of at least 50, with an answer key and a rationale for each. That is
 * several hundred fields; typing them into a form one at a time is not a real
 * workflow, and the partner will hand it over as a spreadsheet.
 *
 * Every row is validated the same way the single-question form is, and a bad row
 * is *reported and skipped* rather than aborting the batch — a typo in row 34
 * shouldn't cost the operator the other 60 rows. Nothing is silently dropped:
 * every skip comes back with its row number and reason.
 */
export async function importQuestionsFromCsv(_prev: ImportState, formData: FormData): Promise<ImportState> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  const text = String(formData.get("csv_payload") || "");
  if (!text.trim()) return { error: "Nothing to import — re-parse the CSV." };

  const { headers, rows } = parseCsv(text);
  const col = (name: string) => {
    const wanted = String(formData.get(`map_${name}`) || "");
    return wanted ? headers.indexOf(wanted) : -1;
  };

  const idx = {
    kind: col("kind"),
    variant: col("variant"),
    topic_area: col("topic_area"),
    prompt: col("prompt"),
    options: col("options"),
    correct: col("correct"),
    rationale: col("rationale"),
  };

  if (idx.prompt < 0 || idx.options < 0 || idx.correct < 0) {
    return { error: "Prompt, options and correct answer all need to be mapped to a column." };
  }

  const defaultKind = (String(formData.get("default_kind") || "final") as QuestionKind);
  const defaultVariant = String(formData.get("default_variant") || "A").toUpperCase();
  const publishNow = formData.get("publish_now") === "on";
  // Options arrive as one cell — the partner's spreadsheet can't hold an array.
  const separator = String(formData.get("separator") || "|");

  const problems: string[] = [];
  // Explicitly shaped rather than Record<string, unknown> so the insert is
  // type-checked against the generated table type.
  const payload: {
    cohort: string;
    kind: QuestionKind;
    variant: string;
    topic_area: string;
    module_id: null;
    prompt: string;
    options: string[];
    correct_index: number;
    rationale: string | null;
    is_published: boolean;
  }[] = [];

  rows.forEach((row, i) => {
    // +2 rather than +1: row 1 is the header, so this is the number the operator
    // sees in their spreadsheet.
    const lineNo = i + 2;
    const get = (j: number) => (j >= 0 ? (row[j] ?? "").trim() : "");

    const prompt = get(idx.prompt);
    if (!prompt) {
      problems.push(`Row ${lineNo}: no prompt — skipped.`);
      return;
    }

    const options = get(idx.options)
      .split(separator)
      .map((o) => o.trim())
      .filter(Boolean);
    if (options.length < 2) {
      problems.push(`Row ${lineNo}: needs at least 2 options separated by "${separator}" — skipped.`);
      return;
    }
    if (options.length > 8) {
      problems.push(`Row ${lineNo}: ${options.length} options, maximum is 8 — skipped.`);
      return;
    }

    // Accept either a 1-based number or the answer text itself, because both are
    // things a person naturally puts in that column.
    const rawCorrect = get(idx.correct);
    let correctIndex = -1;
    const asNumber = Number(rawCorrect);
    if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= options.length) {
      correctIndex = asNumber - 1;
    } else {
      const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
      correctIndex = options.findIndex((o) => norm(o) === norm(rawCorrect));
    }
    if (correctIndex < 0) {
      problems.push(
        `Row ${lineNo}: couldn't match the correct answer "${rawCorrect}" to an option number or option text — skipped.`
      );
      return;
    }

    const kind = (get(idx.kind).toLowerCase() === "quiz"
      ? "quiz"
      : get(idx.kind).toLowerCase() === "final"
        ? "final"
        : defaultKind) as QuestionKind;

    // Quiz questions need a module, which a CSV can't sensibly reference, so the
    // importer is final-assessment only and says so rather than guessing.
    if (kind === "quiz") {
      problems.push(`Row ${lineNo}: module quizzes must be added per module, not imported — skipped.`);
      return;
    }

    const rawArea = get(idx.topic_area);
    const area =
      IBAO_TOPIC_AREAS.find((a) => a.toLowerCase() === rawArea.toLowerCase()) ??
      IBAO_TOPIC_AREAS.find((a) => a.toLowerCase().startsWith(rawArea.toLowerCase().slice(0, 8))) ??
      null;
    if (!area) {
      problems.push(
        `Row ${lineNo}: topic area "${rawArea || "(blank)"}" doesn't match one of IBAO's seven areas — skipped.`
      );
      return;
    }

    payload.push({
      cohort: DEFAULT_COHORT,
      kind,
      variant: (get(idx.variant) || defaultVariant).toUpperCase().slice(0, 4),
      topic_area: area,
      module_id: null,
      prompt,
      options,
      correct_index: correctIndex,
      rationale: get(idx.rationale) || null,
      is_published: publishNow,
    });
  });

  if (!payload.length) {
    return { imported: 0, skipped: problems.length, problems };
  }

  const { error, count } = await (await ibtDb()).from("ibt_questions").insert(payload, { count: "exact" });
  if (error) return { error: error.message, problems };

  revalidatePath("/staff/ibt/questions");
  return { imported: count ?? payload.length, skipped: problems.length, problems };
}
