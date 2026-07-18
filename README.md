# CloseLoop

CloseLoop turns a messy meeting record into human-confirmed decisions, owned
tasks, and a ready-to-send follow-up brief. It is built for teams that do not
need another passive meeting summary—they need the meeting to move work forward.

## Demo flow

1. Choose a meeting scenario or paste notes.
2. Generate decisions and proposed action items.
3. Review, edit, and explicitly confirm the work that should be tracked.
4. Mark progress and copy a concise follow-up brief.

The app includes three deterministic scenarios so the on-stage experience is
reliable: a customer pilot launch, a production incident review, and a hiring
kickoff.

## Quick start

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run test` | Run the Vitest unit suite |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |

## Architecture

- `src/data/meetingScenarios.ts` contains the deterministic meeting records and
  expected extraction results used for the demo.
- `src/lib/meeting.ts` is the extraction boundary and owns task-state changes
  plus follow-up brief generation. A production OpenAI extraction call can
  replace the deterministic matcher without changing the UI workflow.
- `src/components/` contains focused UI surfaces for scenario selection, review,
  tracking, agent progress, and the demo guide.

## Human confirmation is deliberate

CloseLoop presents proposed work, but it does not silently assign tasks or send
messages. A human confirms each action item before it enters the tracker or
appears in a follow-up brief. This keeps the agent useful without pretending it
has authority it does not have.

## Built with Codex and GPT-5.6

Codex was used throughout Build Week to explore the project direction, turn the
idea into a scoped MVP, implement the React application, write and run tests,
and perform browser-based QA. GPT-5.6 accelerated the iteration loop while the
team retained responsibility for the product decisions, demo data, and final
review.

## Current scope and next step

The hackathon demo deliberately uses deterministic extraction so the live
workflow is reliable without credentials. The next production step is to connect
the extraction boundary to OpenAI so a real transcript produces decisions and
proposed tasks, while keeping the same human-confirmation step.
