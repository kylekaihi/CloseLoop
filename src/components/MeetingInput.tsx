import { Icon } from './Icon'

type MeetingInputProps = {
  notes: string
  generated: boolean
  onChange: (value: string) => void
  onLoadSample: () => void
  onGenerate: () => void
}

export function MeetingInput({ notes, generated, onChange, onLoadSample, onGenerate }: MeetingInputProps) {
  return <section className="input-panel" aria-labelledby="meeting-title">
    <div className="section-heading">
      <div>
        <p className="eyebrow">01 · 会议输入</p>
        <h2 id="meeting-title">这场会说了什么？</h2>
      </div>
      <button className="text-button" onClick={onLoadSample}>载入示例</button>
    </div>
    <label className="sr-only" htmlFor="meeting-notes">会议记录</label>
    <textarea id="meeting-notes" value={notes} onChange={(event) => onChange(event.target.value)} placeholder="粘贴会议纪要、转写文本或你的速记…" />
    <div className="input-footer">
      <span>{notes.trim().length ? `${notes.trim().length} 个字符` : '支持中文会议记录'}</span>
      <button className="primary-button" onClick={onGenerate} disabled={!notes.trim()}>
        <Icon name="sparkle" size={17} />
        {generated ? '重新生成跟进' : '生成跟进'}
        <Icon name="arrow" size={17} />
      </button>
    </div>
  </section>
}
