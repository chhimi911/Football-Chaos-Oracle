# RUN_CHECKS.md

Codex should run the strongest available checks for this project.

Recommended order:

1. Install dependencies if needed.
2. Run build.
3. Run tests.
4. Run lint.
5. Run the custom check script.

Common commands:

```bash
npm install
npm run build
npm test
npm run lint
node codex-loop/run-checks.js
```

If a command does not exist, skip it and log that it was unavailable.

This project must not require any API key.
