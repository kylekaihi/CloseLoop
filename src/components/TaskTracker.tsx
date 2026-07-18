import type { ActionItem } from '../lib/meeting'
import { Icon } from './Icon'

export function TaskTracker({ tasks, onToggle, onCopy, copyState }: {
  tasks: ActionItem[]
  onToggle: (id: string) => void
  onCopy: () => void
  copyState: 'idle' | 'copied'
}) {
  const completeCount = tasks.filter((task) => task.completed).length
  return <section className="tracker" aria-labelledby="tracker-title">
    <div className="tracker-header"><div><p className="eyebrow">03 · 持续跟进</p><h2 id="tracker-title">本周承诺</h2></div><span className="count">{completeCount}/{tasks.length || 0}</span></div>
    {!tasks.length ? <p className="tracker-empty">确认任务后，它们会在这里成为真正可推进的工作。</p> : <><ul>{tasks.map((task) => <li key={task.id} className={task.completed ? 'done' : ''}><button className="check-button" aria-label={`标记「${task.title}」完成`} onClick={() => onToggle(task.id)}><Icon name="check" size={14} /></button><div><strong>{task.title}</strong><span>{task.owner} · {task.dueDate}</span></div><Icon name="calendar" size={16} /></li>)}</ul><button className="copy-brief" onClick={onCopy}>{copyState === 'copied' ? '已复制跟进摘要' : '复制会后跟进摘要'}</button></>}
  </section>
}
