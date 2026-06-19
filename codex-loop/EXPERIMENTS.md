# EXPERIMENTS.md

Append every loop result below.

## Template

### Experiment YYYY-MM-DD HH:MM

Goal:
Baseline score:
Final score:
Files changed:
Commands run:
What improved:
What broke:
Keep or revert:
Notes:
Next recommended loop:

---

### Experiment 2026-06-18 19:40

Goal: Make production checks reliable in the managed environment.
Baseline score: 60
Final score: 100
Files changed: `package.json`
Commands run: `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build`, `node codex-loop/run-checks.js`
What improved: The production build now uses Next.js webpack mode, avoiding an intermittent Turbopack internal port-binding failure while preserving the same static output.
What broke: Nothing. Tests, type check, lint, build, and forbidden-content scan passed.
Keep or revert: Keep.
Notes: Protected files were not modified. The evaluator reported build, test, lint, and forbidden-content scan as passing.
Next recommended loop: Add a browser-level regression test for the primary generation workflow.

---
