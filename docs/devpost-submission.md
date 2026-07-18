# Devpost submission: CloseLoop

## Target event

- **Event:** OpenAI Build Week
- **Track:** Work and productivity
- **Deadline:** 2026-07-21 17:00 PDT / 2026-07-22 09:00 JST
- **Draft:** https://openai.devpost.com/submit-to/30223-openai-build-week/manage/submissions/1093096/edit

## Project overview

### Name

CloseLoop

### Tagline

Turn meeting notes into human-confirmed work that actually moves forward.

### Project description

Most teams do not lack meeting notes. They lack follow-through.

CloseLoop turns a messy meeting record into a clear set of decisions and
proposed action items. Instead of immediately assigning people work, it asks a
human to review and confirm each item. Confirmed work enters a lightweight
tracker and can be turned into a copy-ready follow-up brief with owners and
deadlines.

The demo includes three real-world meeting scenarios: a customer pilot launch,
a production incident review, and a hiring kickoff. Each creates different
decisions, owners, and time constraints. The core story is simple: paste notes,
generate a review, correct anything the agent misunderstood, confirm the work,
and leave the meeting with a follow-up people can act on.

### What we built

- A React + TypeScript meeting-follow-up application.
- Scenario selection and editable meeting records.
- Proposed decisions and action items with owner/deadline fields.
- Explicit individual or bulk human confirmation.
- A progress tracker and ready-to-copy follow-up brief.
- An on-page 80-second demo script for judges.

### How Codex and GPT-5.6 helped

Codex and GPT-5.6 supported the project end-to-end: narrowing the original
idea into a demonstrable workflow, implementing the React MVP, creating a
testable extraction boundary, writing unit tests, and checking desktop/mobile
interactions. Product choices—especially the human-confirmation boundary and
the demo scenarios—were deliberately reviewed rather than accepted blindly.

### Built with

Codex, GPT-5.6, React, TypeScript, Vite, Vitest, ESLint.

## Assets to supply before final submission

- [ ] Public production URL
- [ ] Public GitHub repository URL, or private repository access for
  `testing@devpost.com` and `build-week-event@openai.com`
- [ ] `<3 minute` public YouTube demo URL
- [ ] `/feedback` Session ID from the primary Codex build session
- [ ] Three project screenshots
- [ ] Confirm all Devpost team invitations have been accepted

## Demo video outline (90 seconds)

1. **0–10 sec — Problem:** “Most meeting tools stop at a summary; work still
   gets lost.”
2. **10–25 sec — Input:** Choose *Production incident review* and show the
   unstructured meeting record.
3. **25–45 sec — Agent proposal:** Generate decisions and four proposed tasks.
4. **45–60 sec — Human control:** Edit one owner or deadline, then confirm all.
5. **60–75 sec — Closed loop:** Show the tracker and mark a task complete.
6. **75–90 sec — Deliverable:** Copy the follow-up brief and explain that real
   transcript extraction is the next OpenAI-backed production layer.
