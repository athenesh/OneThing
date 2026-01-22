# One Thing – Phased Roadmap To-Do List

Goal: Work one function per phase, verify with tests/typecheck, then proceed.

## Phase 0 – Foundations
- Decide testing stack (Vitest + React Testing Library).
- Add basic unit test for state persistence (localStorage).
- Ensure npm scripts for lint and typecheck exist and run cleanly.
- Definition of Done: tests pass; lint/typecheck clean.

## Phase 1 – Focus Blocks (Timer)
- Implement FocusBlock timer (start/pause/resume/reset; 25/45 min).
- Persist active block state and remaining time to localStorage.
- Hook pet mood to timer state (idle, focusing, break).
- Add minimal UI controls and keyboard shortcuts.
- Tests: tick accuracy, pause/resume correctness, persistence restore.
- Definition of Done: timer reliable; tests pass; pet mood updates.

## Phase 2 – Streaks & Weekly Quest
- Track daily completion and streak length.
- Weekly quest: complete One Thing N days per week (e.g., 5/7).
- Persist and render simple progress chips.
- Tests: streak calc across days; weekly roll-over.
- Definition of Done: streaks update correctly; weekly stats visible.

## Phase 3 – Pet Mechanics
- Define pet mood state machine (happy, focused, bored, proud).
- Unlock simple cosmetics via streak milestones.
- Add supportive dialogue tied to user actions.
- Tests: state transitions; unlock thresholds.
- Definition of Done: mood/cosmetics consistent; tests pass.

## Phase 4 – Personalization
- Theme presets (Tamagotchi, 8-bit dungeon, space station).
- Sound packs via use-retro-sound (chiptune/mellow/silent).
- Persist user preferences; add quick toggle UI.
- Tests: preference persistence; mute survives reloads.
- Definition of Done: themes/sound toggles stable.

## Phase 5 – PWA & Offline
- Add manifest and service worker; cache critical assets.
- Offline-first for timer and completion flow.
- Background sync to future cloud store (stub).
- Tests: offline behavior; service worker registration.
- Definition of Done: app usable offline; stable registration.

## Phase 6 – Progress View & Analytics (Opt-in)
- Minimal dashboard: focus blocks, completion rate, streak length.
- Opt-in telemetry toggle; store locally if off.
- Tests: metrics aggregation; toggle respects privacy.
- Definition of Done: transparent opt-in; dashboard renders.

## Phase 7 – Integrations (MVP)
- Quick-pick import from Reminders/Notion/Trello (manual paste first).
- Calendar-suggested “One Thing” (next event prep).
- Tests: import mapping; suggestion logic basics.
- Definition of Done: import/suggest flows functional.

## Phase 8 – Growth & Events
- Seasonal theme unlocks; gentle re-engagement nudges.
- Referral unlock (non-monetary cosmetic).
- Tests: unlock criteria; nudge frequency caps.
- Definition of Done: events scoped; no spam.

## Phase 9 – Accessibility & Quality
- Keyboard-only navigation; ARIA labels for controls.
- Reduced motion mode; captions for audio feedback.
- Error boundaries and graceful audio fallback.
- Tests: a11y checks; reduced motion applied.
- Definition of Done: accessible defaults; tests pass.

## Next Up
- Start Phase 1: Focus Blocks (Timer) implementation and tests.

