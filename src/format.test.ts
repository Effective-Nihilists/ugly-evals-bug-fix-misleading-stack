import { describe, expect, it } from 'vitest';
import { reportFilename } from './formatter.js';
import { slugify } from './utils/slug.js';

describe('reportFilename', () => {
  it('preserves the version suffix', () => {
    expect(reportFilename({ title: 'Q3 Report', version: 2 })).toBe(
      'q3-report-v2',
    );
  });

  it('handles long titles', () => {
    expect(reportFilename({ title: 'Annual Review Final', version: 7 })).toBe(
      'annual-review-final-v7',
    );
  });
});

describe('slugify', () => {
  it('keeps digits', () => {
    expect(slugify('version 10')).toBe('version-10');
  });

  it('collapses punctuation runs', () => {
    expect(slugify('hello!!!world')).toBe('hello-world');
  });
});
