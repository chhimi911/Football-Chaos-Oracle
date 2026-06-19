# Football Chaos Oracle

A no-API-key, browser-only football prediction toy that creates funny,
shareable match receipt cards.

## What it does

- Accepts two team names and an optional group/user name.
- Offers six deliberately unreliable oracle characters.
- Generates a local, procedural prediction with a winner, scoreline, chaos
  event, excuse, confidence label, quote, and receipt ID.
- Copies the prediction as text.
- Downloads the visible receipt card as a PNG.
- Lets the user mark the receipt as **Aged Well** or **Aged Terribly**.

No user accounts, database, analytics, external APIs, or API keys are used.
User input stays in the browser.

## Requirements

- Node.js 20.9 or newer
- npm

## Setup

```bash
npm install --no-package-lock
```

The project intentionally does not require environment variables. See
`.env.example`.

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run test
npm run typecheck
npm run lint
npm run build
node codex-loop/run-checks.js
```

## Implementation notes

- Next.js App Router, React, TypeScript, and Tailwind CSS.
- Client-side state only.
- Prediction logic and phrase banks live under `src/lib`.
- PNG export is isolated in `src/lib/exportCard.ts` and uses `html-to-image`
  only after the user presses the download button.
- Inputs are length-limited and rendered through React text nodes.

## Disclaimer

Football Chaos Oracle is an unofficial fan-made game. It is not affiliated
with tournament organizers, broadcasters, sponsors, or teams. Predictions are
procedurally generated for entertainment only and are not betting advice.
