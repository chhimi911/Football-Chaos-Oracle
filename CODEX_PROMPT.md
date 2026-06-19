# CODEX_PROMPT.md

## Role

You are an autonomous senior software engineer.

## Mission

Build the MVP described in `spec.md`.

The app is **Football Chaos Oracle**: a no-API-key, browser-only football prediction toy that generates funny shareable PNG cards.

## Read First

Before editing:

1. Inspect the repo or folder.
2. Read `AGENTS.md`.
3. Read `spec.md`.
4. Read `TASKS.md`.
5. Read `APP_CONTENT.md`.
6. Read `BRANDING_NOTES.md`.
7. Read `/codex-loop/LOOP.md`, `/codex-loop/EVALUATOR.md`, and `/codex-loop/PROTECTED_FILES.md`.
8. Identify the current stack.
9. Decide the smallest safe implementation path.

## Hard Constraints

- No OpenAI API.
- No AI API.
- No API key.
- No database.
- No login.
- No live scores.
- No betting odds.
- No official tournament logos or protected branding.
- Do not invent credentials.
- Do not hard-code secrets.
- Runtime generation must use local phrase banks and procedural logic only.
- The app must work locally.

## Product Requirements

Build a one-page responsive web app where a user can:

1. Enter Team A.
2. Enter Team B.
3. Optionally enter a group/user name.
4. Choose an oracle character.
5. Click “Ask the Oracle.”
6. Get a funny match prediction card with:
   - Winner
   - Fake scoreline
   - Chaos event
   - Losing excuse
   - Confidence meter
   - Oracle quote
   - Receipt ID
   - “For fun only” disclaimer
7. Regenerate the card.
8. Copy a text version.
9. Download the card as PNG.
10. Mark the card as “Aged Well” or “Aged Terribly.”
11. Read a short “How this was built” section explaining that the app was built with AI-assisted design/coding but runs fully in-browser with no API key.

## Recommended Implementation

Use the simplest working implementation.

Preferred stack if the repo is empty:

- Next.js
- TypeScript
- Tailwind CSS
- Client-side React state
- Local phrase banks
- Browser-side PNG export using `html-to-image` or a simple canvas approach

If a Next.js app already exists, adapt to it.

## Implementation Steps

1. Inspect current files.
2. Confirm or create project structure.
3. Create or update missing files.
4. Implement the data model/types.
5. Implement validation logic.
6. Implement prediction generation logic.
7. Implement the UI.
8. Implement copy text behavior.
9. Implement PNG download.
10. Add error handling.
11. Add tests for validation and prediction logic.
12. Create `.env.example`.
13. Update `README.md`.
14. Run available checks.
15. Fix errors.
16. Run one build-check-improve-log loop.
17. Report final results.

## Validation Commands

Run available commands only.

Try common commands when relevant:

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
node codex-loop/run-checks.js
```

If a command does not exist, do not invent it. Report that it was unavailable.

## Self-Correction Loop

If a command fails:

1. Read the error.
2. Identify the root cause.
3. Make one focused fix.
4. Run the command again.
5. Continue until the command passes or a true blocker exists.

## Required Codex Loop After Initial Build

After the MVP is built and baseline checks pass or known limitations are documented:

1. Read `/codex-loop/LOOP.md`.
2. Run baseline checks.
3. Identify one small improvement.
4. Write a short plan.
5. Modify only allowed files.
6. Run checks again.
7. Compare before and after.
8. Keep the change only if checks pass and protected files are respected.
9. Revert unsafe changes.
10. Append a log entry to `/codex-loop/EXPERIMENTS.md`.
11. Stop after one loop.

Do not continue into multiple loops.

## True Blockers

Stop only if:

- Required build tools are unavailable.
- The repo structure prevents safe editing.
- PNG export cannot be implemented without a major product decision.
- A legal, security, privacy, or brand-safety risk requires user confirmation.

Missing API keys are not a blocker. This MVP must not use API keys.

## Done Criteria

The task is complete when:

- The app runs.
- Team input validation works.
- Oracle selection works.
- Prediction generation works.
- Result card displays.
- PNG download works or a clearly explained fallback exists.
- Copy text works.
- Aged Well / Aged Terribly works.
- No API key is required.
- `.env.example` exists and contains no secrets.
- README is updated with setup, run, test, and build commands.
- Tests/checks pass or known failures are clearly explained.
- One Codex loop is run and logged in `/codex-loop/EXPERIMENTS.md`.
- Changed files are listed.
- Commands run are listed.
- Remaining risks are explained.

## Final Response Format

Return:

### Build Summary

Briefly explain what you built.

### Files Changed

List changed files.

### Commands Run

List commands run.

### Tests and Checks

List what passed and what failed.

### Codex Loop Result

Summarize the one improvement loop and link to `/codex-loop/EXPERIMENTS.md`.

### Known Limits

List remaining limitations.

### Next Recommended Step

Give one next step.
