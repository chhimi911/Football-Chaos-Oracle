# LOOP.md

## Goal

Improve the project through one small, controlled, testable change after the initial MVP build.

The loop is:

Build -> check -> observe -> fix -> improve -> check again -> log -> stop

## Loop Steps

For this single loop:

1. Read:
   - `AGENTS.md`
   - `spec.md`
   - `TASKS.md`
   - `/codex-loop/LOOP.md`
   - `/codex-loop/EVALUATOR.md`
   - `/codex-loop/PROTECTED_FILES.md`
   - `/codex-loop/EXPERIMENTS.md`

2. Run baseline checks.

3. Identify one small improvement.

4. Write a short plan.

5. Modify only allowed files.

6. Run checks again.

7. Compare before and after.

8. Keep the change only if:
   - checks pass
   - score improves or stays safe
   - protected files are respected
   - the MVP scope remains intact

9. Revert unsafe changes.

10. Append a log entry to `/codex-loop/EXPERIMENTS.md`.

11. Stop after one loop.

## Good Improvement Candidates

Choose one:

- Improve mobile layout.
- Improve accessibility labels.
- Improve validation messages.
- Add a few more phrase bank entries.
- Improve card copy clarity.
- Improve export error handling.
- Simplify prediction logic.
- Improve README instructions.
- Add one missing test.

## Stop Rules

Stop and ask the user if:

- protected files need changes
- major architecture changes are needed
- build tools are missing
- test results are unclear
- the improvement requires a product decision
- the loop fails twice

One loop equals one improvement.
