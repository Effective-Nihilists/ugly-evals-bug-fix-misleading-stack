/**
 * Canonical slug generator used by every downstream formatter.
 * Normalises to lowercase, replaces runs of non-alphanumeric chars
 * with a single `-`, trims leading/trailing `-`.
 */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
