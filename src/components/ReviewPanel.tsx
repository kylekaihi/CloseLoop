import type { ActionItem, MeetingReview } from '../lib/meeting'
import { Icon } from './Icon'
import type { Copy } from '../lib/i18n'

type ReviewPanelProps = {
  review: MeetingReview | null
  onChangeTask: (id: string, field: keyof Pick<ActionItem, 'title' | 'owner' | 'dueDate'>, value: string) => void
  onConfirm: (id: string) => void
  onConfirmAll: () => void
  copy: Copy
}

export function ReviewPanel({ review, onChangeTask, onConfirm, onConfirmAll, copy }: ReviewPanelProps) {
  if (!review) return <section className="review-panel empty-state"><Icon name="sparkle" size={25} /><h2>{copy.reviewEmptyTitle}</h2><p>{copy.reviewEmptyBody}</p></section>
  const unconfirmed = review.actionItems.filter((item) => !item.confirmed)
  return <section className="review-panel" aria-labelledby="review-title">
    <div className="section-heading">
      <div><p className="eyebrow">{copy.reviewEyebrow}</p><h2 id="review-title">{copy.reviewTitle}</h2></div>
      {unconfirmed.length > 1 && <button className="quiet-button" onClick={onConfirmAll}>{copy.confirmAll}</button>}
    </div>
    <div className="decision-block">
      <div className="label-row"><Icon name="note" size={16} /><span>{copy.decisions}</span></div>
      {review.decisions.map((decision) => <p key={decision}>{decision}</p>)}
    </div>
    <div className="task-list">
      {review.actionItems.map((task) => <article className={`review-task ${task.confirmed ? 'is-confirmed' : ''}`} key={task.id}>
        <div className="task-topline"><span className="task-status">{task.confirmed ? <Icon name="check" size={14} /> : copy.pending}</span>{task.confirmed ? <span>{copy.added}</span> : <button className="confirm-button" onClick={() => onConfirm(task.id)}>{copy.confirm}</button>}</div>
        <input aria-label={copy.taskTitle} value={task.title} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'title', event.target.value)} />
        <div className="task-meta"><input aria-label={copy.owner} value={task.owner} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'owner', event.target.value)} /><span>·</span><input aria-label={copy.dueDate} value={task.dueDate} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'dueDate', event.target.value)} /></div>
      </article>)}
    </div>
  </section>
}
