import type { MeetingScenario } from '../data/meetingScenarios'

type ScenarioPickerProps = {
  scenarios: MeetingScenario[]
  selectedId: string | null
  onSelect: (scenario: MeetingScenario) => void
}

export function ScenarioPicker({ scenarios, selectedId, onSelect }: ScenarioPickerProps) {
  return <section className="scenario-section" aria-labelledby="scenario-title">
    <div className="scenario-intro">
      <p className="eyebrow">DEMO LIBRARY</p>
      <h2 id="scenario-title">选择一个会议现场</h2>
      <p>每个示例都包含不同的决策、负责人和时间约束。</p>
    </div>
    <div className="scenario-list">
      {scenarios.map((scenario, index) => <button
        className={`scenario-option accent-${scenario.accent} ${selectedId === scenario.id ? 'is-selected' : ''}`}
        key={scenario.id}
        onClick={() => onSelect(scenario)}
        aria-pressed={selectedId === scenario.id}
      >
        <span className="scenario-number">0{index + 1}</span>
        <span className="scenario-copy"><strong>{scenario.title}</strong><small>{scenario.context} · {scenario.duration}</small></span>
        <span className="scenario-arrow" aria-hidden="true">↗</span>
      </button>)}
    </div>
  </section>
}
