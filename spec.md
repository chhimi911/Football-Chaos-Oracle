# spec.md

## Goal

Build a no-API-key, browser-only web app that generates funny football match prediction cards from user inputs and lets users download/share the result as a PNG.

## Problem

People want a fun, low-friction way to participate in football fever with friends and family without needing deep football knowledge, accounts, betting, or serious analytics.

Most football apps are either official tournament apps, bracket tools, score trackers, fantasy games, trivia sites, or betting-adjacent prediction products. This MVP should be a lighter social toy: funny, fast, shareable, and safe.

## Users

- Primary user: Casual football fan sharing jokes with family, friends, or a group chat.
- Secondary user: Non-football fan joining the hype during major international matches.
- Creator/user: Someone who wants to showcase an AI-assisted build without needing an API key.

## MVP Scope

Version 1 includes:

- One-page responsive web app.
- Team A input.
- Team B input.
- Optional user/group name input.
- Oracle selector with at least 6 oracle types:
  - Duck Oracle
  - Octopus Oracle
  - Chaos Goblin
  - Overconfident Uncle
  - Spreadsheet Analyst
  - Grandma Who Knows Ball
- Generate prediction button.
- Randomized but deterministic-feeling result using local phrase banks.
- Prediction output with:
  - Chosen winner
  - Fake scoreline
  - Chaos event
  - Losing excuse
  - Confidence meter
  - Oracle quote
  - Timestamp or match receipt ID
- Shareable card preview.
- Download card as PNG.
- Regenerate button.
- Copy text summary button.
- “Aged Well” / “Aged Terribly” toggle after generation.
- “How this was built” section explaining:
  - Built with AI-assisted design/coding
  - Runs fully in browser
  - No API key required
  - No user data is sent anywhere
- Basic accessibility and mobile support.

## Non-Goals

Version 1 does not include:

- User accounts.
- Backend server logic beyond normal Next.js static/client rendering.
- Database.
- OpenAI API or any AI API.
- AI image generation.
- Live football scores.
- Official tournament branding.
- Team logos.
- Betting odds.
- Real predictions.
- Payments.
- Leaderboards.
- Social login.
- Cloud deployment setup.
- Push notifications.
- Admin panel.

## Assumptions

- No API key is allowed.
- No environment variables are required.
- This should run locally first.
- Next.js + TypeScript + Tailwind is the default stack.
- Browser-only generation is acceptable.
- Phrase banks can be hardcoded in source files for MVP.
- Cards should be exportable as PNG using a safe browser-side approach.
- The product name should avoid implying official tournament affiliation.
- The app may use generic football language such as “match,” “team,” “oracle,” “chaos,” and “prediction.”
- The app must not use protected official logos, emblems, trophy imagery, or branding.

## Recommended Stack

- Frontend: Next.js with TypeScript.
  - Good default for a polished, mobile-friendly web app.
- Styling: Tailwind CSS.
  - Fast responsive layout and easy card design.
- Backend: None for MVP.
  - This is a static/client-side app.
- Database: None for MVP.
  - Results do not need persistence.
- AI/API: None for MVP.
  - Use local phrase banks and procedural generation.
- PNG export: Use a browser-side library such as `html-to-image` or a simple canvas implementation.
  - Prefer the simplest reliable implementation.
- Testing: Unit tests for generation logic plus build/lint checks.
- Deployment: Local first. Later deployment can be Vercel or Netlify after MVP works.

## Main Workflow

1. User opens the app.
2. User enters Team A and Team B.
3. User optionally enters their name or group chat name.
4. User selects an oracle character.
5. User clicks “Ask the Oracle.”
6. App validates that both team names exist and are different.
7. App generates a prediction using local phrase banks and randomization.
8. App displays a shareable card.
9. User can:
   - Regenerate
   - Download PNG
   - Copy text
   - Mark as “Aged Well”
   - Mark as “Aged Terribly”
10. App updates the card state visually when aged status changes.

## Logic Flow

### Validation

- Team A is required.
- Team B is required.
- Team A and Team B cannot be identical after trimming/lowercasing.
- Team names should have a reasonable length limit, for example 30 characters.
- Group name should be optional and limited, for example 40 characters.
- Show clear inline errors.

### Prediction Generation

Use local arrays and helper functions.

Inputs:

- teamA
- teamB
- oracleType
- groupName optional
- current timestamp or generated seed

Outputs:

- winner
- loser
- scoreA
- scoreB
- confidence
- chaosEvent
- losingExcuse
- oracleQuote
- receiptId
- agedStatus

Rules:

- Pick a winner randomly.
- Generate plausible football scorelines:
  - 1-0
  - 2-1
  - 2-0
  - 3-2
  - 1-1 with penalties note only if draw mode is added later
- MVP should avoid draws unless the UI explains them clearly.
- Confidence should be humorous, not statistical.
  - Example: 73% emotionally verified.
- Receipt ID can be a short random string.
- Oracle quote should change based on oracle type.
- Losing excuse should be silly and non-offensive.
- Avoid insults based on nationality, ethnicity, religion, gender, disability, or protected traits.

## Data Model

### OracleType

- id: string
- name: string
- emoji: string
- description: string
- voice: string

### PredictionInput

- teamA: string
- teamB: string
- groupName?: string
- oracleTypeId: string

### PredictionResult

- id: string
- createdAt: string
- teamA: string
- teamB: string
- winner: string
- loser: string
- scoreA: number
- scoreB: number
- confidence: number
- confidenceLabel: string
- chaosEvent: string
- losingExcuse: string
- oracleQuote: string
- oracleType: OracleType
- agedStatus: "unset" | "aged-well" | "aged-terribly"

## Screens or Interfaces

### Home / Generator Screen

Contains:

- App title.
- Short explanation.
- Team A input.
- Team B input.
- Optional group/user name input.
- Oracle selector.
- Generate button.
- Result card area.
- Download PNG button.
- Copy text button.
- Regenerate button.
- Aged Well / Aged Terribly toggle.
- “How this was built” section.

### Result Card

Card must include:

- Product name.
- Oracle name and emoji.
- Matchup.
- Predicted winner.
- Fake scoreline.
- Chaos event.
- Losing excuse.
- Confidence meter.
- Oracle quote.
- Receipt ID.
- Small disclaimer: “For fun only. Not real odds.”

## AI Behavior

AI is not part of the runtime MVP.

The app may say:

```text
Built with AI-assisted design and coding. Runtime generation uses local templates only. No API key required.
```

The app must not claim that live AI generated the result unless an API is actually added in a later version.

## File Structure

Codex should inspect the folder first. If there is no existing app, create a structure similar to:

```text
football-chaos-oracle/
├── README.md
├── AGENTS.md
├── spec.md
├── TASKS.md
├── CODEX_PROMPT.md
├── .env.example
├── package.json
├── next.config.js
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── OracleForm.tsx
│   │   ├── OracleSelector.tsx
│   │   ├── PredictionCard.tsx
│   │   └── HowBuilt.tsx
│   ├── lib/
│   │   ├── oracleData.ts
│   │   ├── generatePrediction.ts
│   │   ├── validation.ts
│   │   └── exportCard.ts
│   └── tests/
│       ├── generatePrediction.test.ts
│       └── validation.test.ts
└── codex-loop/
    ├── LOOP.md
    ├── EVALUATOR.md
    ├── PROTECTED_FILES.md
    ├── EXPERIMENTS.md
    ├── RUN_CHECKS.md
    └── run-checks.js
```

If Codex creates a different standard Next.js structure, that is acceptable if the app works and the README explains it.

## Accessibility Requirements

For the web app:

- Use semantic HTML.
- Label all form fields.
- Support keyboard navigation.
- Use visible focus states.
- Maintain readable color contrast.
- Do not rely only on color to communicate winner, loser, or aged status.
- Use button text that explains actions.
- Add alt text or accessible labels where visual emoji/card elements are used.
- Avoid rapid flashing animations.
- Respect reduced-motion preferences where practical.
- Ensure the PNG export action is also available through a normal button.

## Privacy and Security

- No accounts.
- No database.
- No cookies required.
- No analytics unless explicitly added later.
- No user input should leave the browser.
- Do not include API keys or secrets.
- `.env.example` should state that no environment variables are required.
- Sanitize and limit user input to prevent layout issues and unsafe rendering.
- Do not use `dangerouslySetInnerHTML` for user-provided content.
- Do not fetch from external APIs in MVP.

## Brand and Legal Safety

- Do not use official tournament logos, marks, trophy images, mascot art, team crest images, or official typography.
- Do not imply affiliation with FIFA, national teams, broadcasters, sponsors, or tournament organizers.
- Use a small disclaimer:
  - “Unofficial fan-made game. For entertainment only.”
- Avoid betting or gambling framing.
- Avoid real odds, wagering language, or calls to bet.
- Avoid protected-trait jokes or stereotypes.
- Keep comedy about football situations, fan behavior, and generic chaos.

## Testing Plan

Codex should add or run:

- Unit tests for validation:
  - empty team names fail
  - duplicate team names fail
  - valid names pass
  - length limits work
- Unit tests for prediction generation:
  - returns required fields
  - winner is one of the teams
  - loser is the other team
  - confidence is within expected range
  - result has a receipt ID
- Build check:
  - app compiles
- Lint check if configured.
- Manual smoke test:
  - enter two teams
  - generate prediction
  - regenerate
  - toggle aged status
  - copy text
  - download PNG

## Build Order

1. Inspect existing folder.
2. Set up Next.js/TypeScript/Tailwind if missing.
3. Add app shell and responsive layout.
4. Add oracle data and phrase banks.
5. Add validation logic.
6. Add prediction generation logic.
7. Add generator UI.
8. Add result card UI.
9. Add copy text behavior.
10. Add PNG download behavior.
11. Add “How this was built” section.
12. Add tests for core logic.
13. Add README setup/run/test/build instructions.
14. Run available checks.
15. Fix errors.
16. Run one Codex loop from `/codex-loop/LOOP.md`.
17. Append loop result to `/codex-loop/EXPERIMENTS.md`.

## Risks

- PNG export can be brittle across browsers. Keep the card design simple.
- Random output can feel repetitive if phrase banks are too small.
- Official branding misuse could create avoidable legal risk.
- Over-polishing the UI can distract from the core workflow.
- The app may feel less “AI” because no runtime AI is used. Solve this with an honest “built with AI-assisted design and coding” section.
- User-provided long team names could break the card layout. Use limits and wrapping.

## Done Criteria

The MVP is done when:

- App runs locally.
- Team inputs validate.
- Oracle selection works.
- Prediction generation works.
- Result card displays.
- Card can be downloaded as PNG.
- Text can be copied.
- Aged Well / Aged Terribly toggle works.
- No API key is required.
- `.env.example` exists and contains no secrets.
- Tests/checks pass or known limits are explained.
- README is updated with setup, run, test, and build commands.
- Codex reports changed files and commands run.
- One Codex improvement loop is run and logged in `/codex-loop/EXPERIMENTS.md`.
