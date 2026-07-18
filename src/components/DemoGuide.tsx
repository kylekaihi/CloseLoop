const steps = [
  { time: '0–20 秒', title: '先展示混乱', detail: '载入示例，让评委看到真实、未经整理的会议记录。' },
  { time: '20–50 秒', title: '让 Agent 收口', detail: '生成决策与待办，现场修改一个负责人，再确认所有任务。' },
  { time: '50–80 秒', title: '证明闭环', detail: '在右侧完成一项任务：会议结果已经变成可追踪的承诺。' },
]

export function DemoGuide() {
  return <section className="demo-guide" aria-labelledby="guide-title">
    <div className="guide-heading"><p className="eyebrow">80-SECOND PITCH</p><h2 id="guide-title">现场演示脚本</h2></div>
    <ol>{steps.map((step, index) => <li key={step.title}><span className="guide-index">{index + 1}</span><div><small>{step.time}</small><strong>{step.title}</strong><p>{step.detail}</p></div></li>)}</ol>
    <blockquote>“我们不再生成一份没人看的纪要，而是把每场会议变成真正会被推进的工作。”</blockquote>
  </section>
}
