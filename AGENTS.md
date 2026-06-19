# AGENTS.md

## Project Mission

Build the MVP described in `spec.md`: a no-API-key, browser-only football chaos prediction toy that creates funny shareable PNG cards.

The goal is to create a small, working version first. Do not overengineer.

## Read First

Before editing files:

1. Read this `AGENTS.md`.
2. Read `spec.md`.
3. Read `TASKS.md`.
4. Read `APP_CONTENT.md`.
5. Read `BRANDING_NOTES.md`.
6. Inspect the existing project structure.
7. Identify the stack.
8. Plan the smallest safe change.

## Stack Rules

Use:

- Next.js
- TypeScript
- Tailwind CSS
- Client-side state
- Local phrase banks
- Browser-side PNG export

Do not use:

- OpenAI API
- Any AI API
- Backend database
- User accounts
- Live scores API
- Betting odds API
- Official logos or protected tournament branding

## Build Rules

- Follow `spec.md`.
- Keep the MVP small.
- Prefer simple, readable code.
- Do not add unnecessary dependencies.
- Do not invent credentials.
- Do not hard-code secrets.
- Create `.env.example`.
- If no environment variables are required, `.env.example` must say so.
- Update `README.md` with setup and run steps.
- Keep changes focused.
- Adapt to the existing repo structure if one exists.
- Do not rewrite the whole project unless necessary.
- Runtime generation must use local code and templates only.

## Coding Standards

- Use clear names.
- Keep functions small.
- Keep core logic testable outside UI components.
- Add comments only where they clarify non-obvious logic.
- Handle errors clearly.
- Validate user input.
- Avoid hidden magic.
- Avoid `dangerouslySetInnerHTML` for user input.
- Keep phrase banks in a clearly named file.
- Keep PNG export code isolated in a helper.

## UX Rules

- Make the first successful generation possible in under 15 seconds.
- The main button should be obvious.
- The result should look like a shareable card.
- Empty states should explain what to do.
- Error states should be plain and helpful.
- Mobile layout matters more than desktop polish.
- Add a disclaimer: “Unofficial fan-made game. For entertainment only.”

## Testing Rules

Run available checks:

- Unit tests
- Type checks
- Lint checks
- Build checks
- Manual smoke test

Suggested commands, depending on what exists:

```bash
npm install
npm run lint
npm run typecheck
npm run test
npm run build
node codex-loop/run-checks.js
```

If a command does not exist, do not invent it. Report that it was unavailable and continue with available checks.

If a command fails:

1. Read the error.
2. Fix the root cause.
3. Run the command again.
4. Repeat until passing or blocked.

## Accessibility Rules

- Use semantic HTML.
- Label form fields.
- Support keyboard navigation.
- Use visible focus states.
- Use sufficient color contrast.
- Do not rely only on color to communicate meaning.
- Avoid rapid flashing animations.
- Respect reduced-motion preferences where practical.
- Use descriptive button text.
- Ensure the card export button is keyboard accessible.

## Security Rules

- Do not commit secrets.
- Do not hard-code API keys.
- Do not add API keys.
- Do not fetch from external APIs in MVP.
- Sanitize and limit user input.
- Do not add analytics unless explicitly requested.
- Do not send user data to external services.
- Keep `.env.example` safe.

## Brand Safety Rules

- Do not use official tournament logos, trophy art, mascots, crests, or protected marks.
- Do not imply affiliation with FIFA, national teams, broadcasters, sponsors, or tournament organizers.
- Use generic football language.
- Keep comedy about match chaos, fan behavior, and oracle absurdity.
- Avoid jokes based on protected traits.
- Avoid betting, gambling, or odds language.

## Self-Correction Rules

If blocked by an error:

1. Read the logs.
2. Identify the smallest fix.
3. Apply the fix.
4. Run the failed command again.
5. Continue until passing or a true blocker exists.

After the MVP is built and baseline checks pass or known limits are documented, run one controlled improvement loop using `/codex-loop/LOOP.md`.

## True Blockers

Stop only if:

- The repo structure prevents safe editing.
- Required build tools are unavailable.
- PNG export requires a product decision not covered by the spec.
- A legal, security, privacy, or brand-safety risk requires user confirmation.

Missing API keys are not a blocker because this MVP must not use API keys.

## Done Criteria

The task is complete when:

- The app runs.
- The main workflow works.
- Team validation works.
- Prediction generation works.
- Card rendering works.
- PNG download works or a clearly explained fallback exists.
- Copy text works.
- Aged Well / Aged Terribly works.
- No API key is required.
- `.env.example` exists.
- Tests or checks pass.
- `README.md` is updated.
- One Codex loop is run and logged.
- Changed files are listed.
- Commands run are listed.
- Remaining risks are explained.
