import type { MeetingScenario } from '../data/meetingScenarios'
import type { Copy } from '../lib/i18n'

type ScenarioPickerProps = {
  scenarios: MeetingScenario[]
  selectedId: string | null
  onSelect: (scenario: MeetingScenario) => void
  copy: Copy
}

export function ScenarioPicker({ scenarios, selectedId, onSelect, copy }: ScenarioPickerProps) {
  return <section className="scenario-section" aria-labelledby="scenario-title">
    <div className="scenario-intro">
      <p className="eyebrow">{copy.demoLibrary}</p>
      <h2 id="scenario-title">{copy.scenarioTitle}</h2><p>{copy.scenarioBody}</p>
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
