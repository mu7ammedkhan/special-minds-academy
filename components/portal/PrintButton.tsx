"use client";
import { Printer } from "lucide-react";

/**
 * Opens the browser's print dialog, which is also its "Save as PDF" path.
 *
 * A three-line client component rather than a PDF-generation dependency: the
 * certificate page is styled for print, and the browser produces a real PDF from
 * it. See the note on app/portal/training/certificate/page.tsx for when that
 * stops being good enough.
 */
export function PrintButton({ label = "Print / Save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary">
      <Printer size={16} /> {label}
    </button>
  );
}
