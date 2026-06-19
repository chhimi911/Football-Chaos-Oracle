# TASKS.md

## Build Goal

Build a no-API-key web app that generates funny football chaos prediction cards and lets users download/share them as PNGs.

## Phase 1: Setup

- [ ] Inspect repo
- [ ] Confirm stack
- [ ] Read `AGENTS.md`
- [ ] Read `spec.md`
- [ ] Read `APP_CONTENT.md`
- [ ] Read `BRANDING_NOTES.md`
- [ ] Create missing Next.js/TypeScript/Tailwind files if needed
- [ ] Add `.env.example`
- [ ] Update README setup section

## Phase 2: Core Logic

- [ ] Add oracle type data
- [ ] Add phrase banks
- [ ] Add prediction result types
- [ ] Add input validation
- [ ] Add scoreline generation
- [ ] Add winner/loser selection
- [ ] Add confidence label generation
- [ ] Add chaos event selection
- [ ] Add losing excuse selection
- [ ] Add receipt ID generation
- [ ] Add unit tests for validation
- [ ] Add unit tests for prediction generation

## Phase 3: UI

- [ ] Build main page
- [ ] Build team input form
- [ ] Build optional group/user name field
- [ ] Build oracle selector
- [ ] Build generate button
- [ ] Build result card
- [ ] Build empty state
- [ ] Build validation error states
- [ ] Build regenerate action
- [ ] Build copy text action
- [ ] Build Aged Well / Aged Terribly toggle
- [ ] Build “How this was built” section
- [ ] Make layout responsive
- [ ] Add accessibility basics

## Phase 4: PNG Export

- [ ] Choose simplest browser-side PNG export method
- [ ] Keep export logic isolated
- [ ] Add download button
- [ ] Confirm exported card is readable
- [ ] Handle export failure gracefully
- [ ] Avoid exporting hidden UI controls
- [ ] Manual smoke test download on desktop viewport
- [ ] Manual smoke test download on mobile viewport if possible

## Phase 5: Brand and Safety

- [ ] Add unofficial fan-made disclaimer
- [ ] Avoid official logos and protected marks
- [ ] Avoid betting language
- [ ] Avoid real odds
- [ ] Keep jokes generic and non-offensive
- [ ] Limit user input length
- [ ] Prevent unsafe rendering of user input

## Phase 6: Testing

- [ ] Run unit tests
- [ ] Run type checks
- [ ] Run lint checks
- [ ] Run build command
- [ ] Run `node codex-loop/run-checks.js`
- [ ] Run manual smoke test:
  - [ ] Enter two teams
  - [ ] Generate prediction
  - [ ] Regenerate
  - [ ] Copy text
  - [ ] Toggle aged status
  - [ ] Download PNG

## Phase 7: Finish

- [ ] Confirm done criteria
- [ ] Update README
- [ ] Confirm `.env.example` is safe
- [ ] List files changed
- [ ] List commands run
- [ ] List known limits

## Phase 8: One Codex Loop

- [ ] Read `/codex-loop/LOOP.md`
- [ ] Run baseline checks
- [ ] Identify one small improvement
- [ ] Make the improvement
- [ ] Run checks again
- [ ] Keep change only if safe
- [ ] Append result to `/codex-loop/EXPERIMENTS.md`
- [ ] Stop after one loop

## Phase 9: Handoff

- [ ] Ensure README has setup steps
- [ ] Ensure README has run/test/build commands
- [ ] Ensure remaining manual steps are clearly listed
- [ ] Return final summary
- [ ] Recommend one next step
