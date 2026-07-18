import type { Copy } from '../lib/i18n'

export function DemoGuide({ copy }: { copy: Copy }) {
  const steps = copy.guideSteps.map(([time, title, detail]) => ({ time, title, detail }))
  return <section className="demo-guide" aria-labelledby="guide-title">
    <div className="guide-heading"><p className="eyebrow">80-SECOND PITCH</p><h2 id="guide-title">{copy.guideTitle}</h2></div>
    <ol>{steps.map((step, index) => <li key={step.title}><span className="guide-index">{index + 1}</span><div><small>{step.time}</small><strong>{step.title}</strong><p>{step.detail}</p></div></li>)}</ol>
    <blockquote>{copy.guideQuote}</blockquote>
  </section>
}
