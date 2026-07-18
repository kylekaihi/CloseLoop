type AgentPulseProps = { hasNotes: boolean; hasReview: boolean; confirmedCount: number }

export function AgentPulse({ hasNotes, hasReview, confirmedCount }: AgentPulseProps) {
  const stage = !hasNotes ? '等待会议记录' : !hasReview ? '准备分析' : confirmedCount ? '已生成可发送跟进' : '等待人工确认'
  const steps = [
    { label: '读取记录', done: hasNotes },
    { label: '提取决策', done: hasReview },
    { label: '确认承诺', done: confirmedCount > 0 },
  ]

  return <section className="agent-pulse" aria-label="CloseLoop Agent 状态">
    <div><p className="eyebrow">AGENT STATUS</p><strong>{stage}</strong></div>
    <ol>{steps.map((step, index) => <li className={step.done ? 'is-done' : ''} key={step.label}><span>{step.done ? '✓' : index + 1}</span>{step.label}</li>)}</ol>
  </section>
}
