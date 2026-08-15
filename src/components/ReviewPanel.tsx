import type { ActionItem, MeetingReview } from '../lib/meeting'
import { Icon } from './Icon'
import type { Copy } from '../lib/i18n'

type ReviewPanelProps = {
  review: MeetingReview | null
  hasNotes: boolean
  onChangeTask: (id: string, field: keyof Pick<ActionItem, 'title' | 'owner' | 'dueDate'>, value: string) => void
  onConfirm: (id: string) => void
  onUnconfirm: (id: string) => void
  onConfirmAll: () => void
  onUnconfirmAll: () => void
  copy: Copy
}

export function ReviewPanel({ review, hasNotes, onChangeTask, onConfirm, onUnconfirm, onConfirmAll, onUnconfirmAll, copy }: ReviewPanelProps) {
  if (!review) return <section className="review-panel empty-state"><Icon name="sparkle" size={25} /><h2>{hasNotes ? copy.reviewNoMatchTitle : copy.reviewEmptyTitle}</h2><p>{hasNotes ? copy.reviewNoMatchBody : copy.reviewEmptyBody}</p></section>
  const unconfirmed = review.actionItems.filter((item) => !item.confirmed)
  const confirmed = review.actionItems.filter((item) => item.confirmed)
  return <section className="review-panel" aria-labelledby="review-title">
    <div className="section-heading">
      <div><p className="eyebrow">{copy.reviewEyebrow}</p><h2 id="review-title">{copy.reviewTitle}</h2></div>
      {unconfirmed.length > 1 && <button className="quiet-button" onClick={onConfirmAll}>{copy.confirmAll}</button>}
      {confirmed.length > 1 && <button className="quiet-button" onClick={onUnconfirmAll}>{copy.unconfirmAll}</button>}
    </div>
    <div className="decision-block">
      <div className="label-row"><Icon name="note" size={16} /><span>{copy.decisions}</span></div>
      {review.decisions.map((decision) => <p key={decision}>{decision}</p>)}
    </div>
    <div className="task-list">
      {review.actionItems.map((task) => <article className={`review-task ${task.confirmed ? 'is-confirmed' : ''}`} key={task.id}>
        <div className="task-topline"><span className="task-status">{task.confirmed ? <Icon name="check" size={14} /> : copy.pending}</span>{task.confirmed ? <button className="confirm-button" onClick={() => onUnconfirm(task.id)}>{copy.unconfirm}</button> : <button className="confirm-button" onClick={() => onConfirm(task.id)}>{copy.confirm}</button>}</div>
        <input aria-label={copy.taskTitle} value={task.title} onChange={(event) => onChangeTask(task.id, 'title', event.target.value)} />
        <div className="task-meta"><input aria-label={copy.owner} value={task.owner} onChange={(event) => onChangeTask(task.id, 'owner', event.target.value)} /><span>·</span><input aria-label={copy.dueDate} value={task.dueDate} onChange={(event) => onChangeTask(task.id, 'dueDate', event.target.value)} /></div>
      </article>)}
    </div>
  </section>
}
