import type { ActionItem } from '../lib/meeting'
import { Icon } from './Icon'
import type { Copy } from '../lib/i18n'

export function TaskTracker({ tasks, onToggle, onCopy, copyState, copy }: {
  tasks: ActionItem[]
  onToggle: (id: string) => void
  onCopy: () => void
  copyState: 'idle' | 'copied' | 'error'
  copy: Copy
}) {
  const completeCount = tasks.filter((task) => task.completed).length
  return <section className="tracker" aria-labelledby="tracker-title">
    <div className="tracker-header"><div><p className="eyebrow">{copy.trackerEyebrow}</p><h2 id="tracker-title">{copy.trackerTitle}</h2></div><span className="count">{completeCount}/{tasks.length || 0}</span></div>
    {!tasks.length ? <p className="tracker-empty">{copy.trackerEmpty}</p> : <><ul>{tasks.map((task) => <li key={task.id} className={task.completed ? 'done' : ''}><button className="check-button" aria-label={`${copy.complete}: ${task.title}`} onClick={() => onToggle(task.id)}><Icon name="check" size={14} /></button><div><strong>{task.title}</strong><span>{task.owner} · {task.dueDate}</span></div><Icon name="calendar" size={16} /></li>)}</ul><button className="copy-brief" onClick={onCopy}>{copyState === 'copied' ? copy.copied : copyState === 'error' ? copy.copyError : copy.copy}</button></>}
  </section>
}
