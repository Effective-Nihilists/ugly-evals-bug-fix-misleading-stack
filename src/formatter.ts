import { slugify } from './utils/slug.js';

export interface Report {
  title: string;
  version: number;
}

/**
 * Emits a canonical filename for a report. Guarantees the version
 * number appears at the end: `<title-slug>-v<N>`. Callers depend on
 * the version suffix to disambiguate revisions.
 */
export function reportFilename(r: Report): string {
  const base = slugify(`${r.title} v${r.version}`);
  // Invariant: the slug MUST end in `v<N>`. If slugify dropped the
  // digits, we emit a diagnostic rather than silently producing
  // "report-v" which would collide across versions.
  if (!/v\d+$/.test(base)) {
    throw new Error(
      `reportFilename: slug '${base}' lost its version suffix; ` +
        'refusing to emit a non-disambiguated filename',
    );
  }
  return base;
}
