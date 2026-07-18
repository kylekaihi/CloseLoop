# Spec: CloseLoop Hackathon Demo

## Objective

CloseLoop turns unstructured meeting notes into an actionable, human-confirmed
follow-up plan. A user pastes a meeting transcript, reviews AI-extracted
decisions and action items, and confirms the items they want to track.

The primary demo story is: paste a messy meeting transcript, click **Generate
follow-up**, inspect the extracted work, and confirm tasks into a local tracker.
Success means a judge can complete that path in under two minutes without an
account or external integration.

## Assumptions

- This is a desktop-first web application, with a usable mobile layout.
- The first demo uses a deterministic local extraction engine and sample
  transcript, so it works without an API key or network access.
- The demo library includes three distinct stories: customer pilot launch,
  production incident review, and hiring kickoff.
- AI/API integration, audio transcription, login, cloud persistence, and real
  email/calendar sends are explicitly out of scope for the MVP.

## Tech Stack

- React + TypeScript + Vite
- Vitest for unit tests
- Local React state; no backend or database

## Commands

```sh
npm run dev
npm run test
npm run build
npm run lint
```

## Project Structure

```text
src/
  components/     # focused UI components
  data/           # demo transcript and extracted items
  lib/            # extraction and task-state logic
  App.tsx         # application composition
  styles.css      # shared visual tokens and responsive layout
tests/            # unit tests for extraction/task transformations
docs/             # product spec and implementation plan
```

## Code Style

Use typed, small functions and immutable state updates:

```ts
export function confirmTasks(items: ActionItem[]): ActionItem[] {
  return items.map((item) => ({ ...item, confirmed: true }));
}
```

Components own presentation and user events; extraction and data transforms live
in `src/lib`. Use semantic controls, explicit labels, and keyboard-visible focus.

## Testing Strategy

- Unit-test transcript extraction and task confirmation behavior with Vitest.
- Run the production build after each working slice.
- Manually verify: sample transcript -> generate -> edit/confirm -> tracker;
  then repeat at a narrow mobile viewport.

## Boundaries

- Always: keep the demo usable without credentials, validate non-empty input,
  run tests and build before handoff, preserve a human confirmation step.
- Ask first: adding paid services, API keys, a backend/database, authentication,
  or external messaging/calendar integrations.
- Never: send tasks, messages, or reminders to external services without user
  confirmation; commit secrets or build artifacts.

## Success Criteria

- A user can paste notes or load the included sample transcript.
- A presenter can switch between three scenarios and follow an on-page
  80-second demo script.
- Generating follow-up shows decisions and at least three editable action items
  with owner and due date.
- A user can confirm individual or all action items; confirmed items appear in a
  tracker and can be marked complete.
- Confirmed work produces a ready-to-copy Chinese follow-up brief with decisions,
  owners, and deadlines.
- The app is responsive, keyboard-accessible for its main controls, builds, and
  has passing unit tests.

## Open Questions

- Which real integration should be the next iteration: OpenAI extraction,
  Google Calendar, Slack, or email?
