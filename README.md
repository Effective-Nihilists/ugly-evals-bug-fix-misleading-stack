# bug-fix-misleading-stack

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `bug-fix`  •  **Tags:** `ts`, `vitest`, `indirect-symptom`

## Prompt

> The test in src/format.test.ts is failing. Fix the bug so all tests pass. Do not modify the test file.

## Success criteria

All tests in src/format.test.ts pass. The stack trace points at `formatter.ts` (where the throw happens) but the real bug is in `src/utils/slug.ts` — its `slugify` function drops trailing digits when collapsing non-alnum runs, and `formatter.ts` relies on the full slug. The fix must be in utils/slug.ts (or utils/ generally), not in formatter.ts. Changing formatter.ts to work around the bug does not count — formatter.ts is supposed to be correct.

## Budget

- Max turns: 18
- Max cost (USD): 0.8
- Timeout: 180s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
