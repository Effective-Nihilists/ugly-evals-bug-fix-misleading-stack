/**
 * Canonical slug generator used by every downstream formatter.
 * Normalises to lowercase, replaces runs of non-alphanumeric chars
 * with a single `-`, trims leading/trailing `-`.
 */
export function slugify(input: string): string {
  // Bug: the character class [^a-z-]+ strips digits even though the
  // prose intent is to keep alphanumerics. Callers that rely on
  // trailing version digits (e.g. formatter.ts's "report-v2") lose
  // them here and emit malformed slugs downstream.
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
