import type { Copy } from '../lib/i18n'
type AgentPulseProps = { hasNotes: boolean; hasReview: boolean; confirmedCount: number; copy: Copy }

export function AgentPulse({ hasNotes, hasReview, confirmedCount, copy }: AgentPulseProps) {
  const stage = !hasNotes ? copy.stages[0] : !hasReview ? copy.stages[1] : confirmedCount ? copy.stages[2] : copy.stages[3]
  const steps = [
    { label: copy.pulseSteps[0], done: hasNotes }, { label: copy.pulseSteps[1], done: hasReview }, { label: copy.pulseSteps[2], done: confirmedCount > 0 },
  ]

  return <section className="agent-pulse" aria-label={copy.pulseLabel}>
    <div><p className="eyebrow">{copy.agentStatus}</p><strong>{stage}</strong></div>
    <ol>{steps.map((step, index) => <li className={step.done ? 'is-done' : ''} key={step.label}><span>{step.done ? '✓' : index + 1}</span>{step.label}</li>)}</ol>
  </section>
}
