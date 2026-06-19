# README_START_HERE.md

## What This Is

This is a Codex handoff package for **Football Chaos Oracle**, a no-API-key, browser-only football prediction toy.

The app lets a user enter two teams, choose a silly oracle character, generate a funny match prediction, and download a shareable PNG card.

This is not an official tournament app, not a betting app, and not a serious prediction model.

## Files Included

```text
football-chaos-oracle-codex-handoff/
├── README_START_HERE.md
├── spec.md
├── AGENTS.md
├── TASKS.md
├── CODEX_PROMPT.md
├── .env.example
├── APP_CONTENT.md
├── BRANDING_NOTES.md
└── codex-loop/
    ├── LOOP.md
    ├── EVALUATOR.md
    ├── PROTECTED_FILES.md
    ├── EXPERIMENTS.md
    ├── RUN_CHECKS.md
    └── run-checks.js
```

## Recommended Codex Desktop Workflow

1. Download the zip.
2. Unzip it.
3. Open the unzipped folder in Codex Desktop.
4. Open `CODEX_PROMPT.md`.
5. Paste the prompt into Codex.
6. Let Codex build the MVP locally.
7. After Codex finishes, run the app and generate a few test cards.

## Recommended Stack

Codex should build this as a simple web app:

- Next.js
- TypeScript
- Tailwind CSS
- Client-side state only
- No backend
- No database
- No API key
- PNG export from the browser

## What Not To Do Yet

Do not add:

- Login
- Database
- Live scores
- Betting odds
- Official tournament logos
- AI API calls
- Image generation APIs
- Complex animation
- User tracking or analytics

Focus on the core. That detail comes after the build works.

## One Next Action

Open `CODEX_PROMPT.md`, copy the full prompt, and paste it into Codex Desktop.
