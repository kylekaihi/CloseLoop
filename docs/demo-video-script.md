# CloseLoop — OpenAI Build Week demo script

Most meeting tools stop after they write a summary. CloseLoop turns the meeting
into a plan someone can act on.

Here is a production incident review. The original notes are messy: there is a
root cause, a decision, several owners, and a sequence of deadlines.

CloseLoop reads the record and proposes one decision plus four action items. It
does not silently assign work. A human can review the proposal, correct an owner
or deadline, and explicitly confirm the work that belongs in the follow-up.

Once confirmed, the commitments appear in a lightweight tracker. We can mark an
item complete and copy a ready-to-send follow-up brief with the decision, owners,
and deadlines.

I built CloseLoop with Codex and GPT-5.6 during Build Week. They helped me scope
the workflow, implement the React application, test the task logic, and refine
the responsive experience. The product decision was deliberate: the agent
proposes, but people retain the authority to confirm work.

CloseLoop makes meetings move forward, instead of leaving the team with another
document nobody will revisit.
