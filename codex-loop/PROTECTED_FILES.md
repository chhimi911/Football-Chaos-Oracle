# PROTECTED_FILES.md

Codex must not modify these files unless the user explicitly approves:

- `.env`
- `.env.local`
- `package-lock.json`
- `yarn.lock`
- `pnpm-lock.yaml`
- `AGENTS.md`
- `spec.md`
- `TASKS.md`
- `CODEX_PROMPT.md`
- `README_START_HERE.md`
- `APP_CONTENT.md`
- `BRANDING_NOTES.md`
- `/codex-loop/LOOP.md`
- `/codex-loop/EVALUATOR.md`
- `/codex-loop/PROTECTED_FILES.md`

Codex may append to:

- `/codex-loop/EXPERIMENTS.md`

Codex may modify:

- source files
- tests
- styles
- components
- README.md
- assets when needed
- `/codex-loop/run-checks.js` when improving the loop itself

Codex must not add:

- API keys
- external AI API calls
- official logos
- betting integrations
