import { Icon } from './Icon'
import type { Copy } from '../lib/i18n'

type MeetingInputProps = {
  notes: string
  generated: boolean
  onChange: (value: string) => void
  onGenerate: () => void
  copy: Copy
}

export function MeetingInput({ notes, generated, onChange, onGenerate, copy }: MeetingInputProps) {
  return <section className="input-panel" aria-labelledby="meeting-title">
    <div className="section-heading">
      <div>
        <p className="eyebrow">{copy.inputEyebrow}</p><h2 id="meeting-title">{copy.inputTitle}</h2>
      </div>
      <span className="input-hint">{copy.inputHint}</span>
    </div>
    <label className="sr-only" htmlFor="meeting-notes">{copy.notesLabel}</label>
    <textarea id="meeting-notes" value={notes} onChange={(event) => onChange(event.target.value)} placeholder={copy.placeholder} />
    <div className="input-footer">
      <span>{notes.trim().length ? `${notes.trim().length} ${copy.characters}` : copy.chineseNotes}</span>
      <button className="primary-button" onClick={onGenerate} disabled={!notes.trim()}>
        <Icon name="sparkle" size={17} />
        {generated ? copy.regenerate : copy.generate}
        <Icon name="arrow" size={17} />
      </button>
    </div>
  </section>
}
