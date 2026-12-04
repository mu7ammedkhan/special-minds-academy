// Where to send someone after signing in: a path on this site only, never an
// external URL (an open redirect would let a crafted link bounce a student
// off to a look-alike login page).
export function safeNext(value: unknown, fallback = "/portal"): string {
  const v = typeof value === "string" ? value : "";
  return /^\/(?!\/)[\w\-/]*$/.test(v) ? v : fallback;
}
