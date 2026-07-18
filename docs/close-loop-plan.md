# Implementation Plan: CloseLoop Hackathon Demo

## Overview

Build a credential-free, polished React demo that transforms meeting notes into
reviewable work and then into a lightweight follow-up tracker.

## Architecture Decisions

- Use deterministic extraction rules plus seeded data for a reliable on-stage
  demo; place the extraction boundary in `src/lib` so an OpenAI call can replace
  it later.
- Keep all state in the browser. The product value being demonstrated is the
  closed-loop workflow, not multi-user persistence.
- Require task confirmation before tracking; this avoids pretending the agent is
  allowed to autonomously assign people work.

## Task List

### Task 1: Bootstrap and extraction contract

- Acceptance: A Vite React TypeScript app runs; typed extracted decision/task
  data can be produced from the seeded transcript.
- Verify: extraction tests pass and `npm run build` succeeds.
- Files: package/config, `src/lib/*`, `src/data/*`, `tests/*`.

### Task 2: Meeting input and review surface

- Acceptance: User can load sample notes or paste notes, generate a review, and
  see decisions plus editable action items.
- Verify: manual browser path and production build.
- Dependencies: Task 1.
- Files: `src/App.tsx`, `src/components/*`, `src/styles.css`.

### Task 3: Confirmation and tracker loop

- Acceptance: User can confirm selected tasks and mark confirmed items complete.
- Verify: behavior tests, manual browser path, production build.
- Dependencies: Task 2.
- Files: `src/lib/*`, `src/App.tsx`, `src/components/*`, `tests/*`.

### Task 4: Responsive and accessibility polish

- Acceptance: Core flow works at desktop and mobile widths; controls have labels
  and visible keyboard focus.
- Verify: browser inspection at desktop/mobile and build.
- Dependencies: Tasks 1–3.
- Files: `src/components/*`, `src/styles.css`.

### Task 5: Demo story library

- Acceptance: Presenter can choose among three distinct meetings; each produces
  scenario-specific decisions and tasks, with an on-page 80-second pitch guide.
- Verify: scenario tests, desktop/mobile browser screenshots, and full core flow.
- Dependencies: Tasks 1–4.
- Files: `src/data/*`, `src/components/*`, `src/App.tsx`, `src/styles.css`, `tests/*`.

### Task 6: Follow-up deliverable

- Acceptance: The UI clearly exposes Agent progress and lets a presenter copy a
  post-meeting brief that includes only human-confirmed tasks.
- Verify: unit tests for summary content and browser confirmation/copy flow.
- Dependencies: Task 5.
- Files: `src/lib/*`, `src/components/*`, `src/App.tsx`, `src/styles.css`, `tests/*`.

## Checkpoints

- After Task 1: unit tests and build pass.
- After Task 3: complete demo path works end-to-end.
- After Task 4: browser QA passes at both breakpoints.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Model output varies during a live demo | High | Deterministic local extraction and seeded transcript |
| Demo looks like a static mock | Medium | Real editable local state and confirmation flow |
| Scope expands into a full collaboration suite | High | Exclude auth, integrations, notifications, and persistence |
