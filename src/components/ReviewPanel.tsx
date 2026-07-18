import type { ActionItem, MeetingReview } from '../lib/meeting'
import { Icon } from './Icon'

type ReviewPanelProps = {
  review: MeetingReview | null
  onChangeTask: (id: string, field: keyof Pick<ActionItem, 'title' | 'owner' | 'dueDate'>, value: string) => void
  onConfirm: (id: string) => void
  onConfirmAll: () => void
}

export function ReviewPanel({ review, onChangeTask, onConfirm, onConfirmAll }: ReviewPanelProps) {
  if (!review) return <section className="review-panel empty-state"><Icon name="sparkle" size={25} /><h2>等待会议记录</h2><p>粘贴或载入一场会议，CloseLoop 会先把需要推进的工作整理出来。</p></section>
  const unconfirmed = review.actionItems.filter((item) => !item.confirmed)
  return <section className="review-panel" aria-labelledby="review-title">
    <div className="section-heading">
      <div><p className="eyebrow">02 · 人工审阅</p><h2 id="review-title">确认下一步</h2></div>
      {unconfirmed.length > 1 && <button className="quiet-button" onClick={onConfirmAll}>全部确认</button>}
    </div>
    <div className="decision-block">
      <div className="label-row"><Icon name="note" size={16} /><span>已识别的决策</span></div>
      {review.decisions.map((decision) => <p key={decision}>{decision}</p>)}
    </div>
    <div className="task-list">
      {review.actionItems.map((task) => <article className={`review-task ${task.confirmed ? 'is-confirmed' : ''}`} key={task.id}>
        <div className="task-topline"><span className="task-status">{task.confirmed ? <Icon name="check" size={14} /> : '待确认'}</span>{task.confirmed ? <span>已加入跟进</span> : <button className="confirm-button" onClick={() => onConfirm(task.id)}>确认</button>}</div>
        <input aria-label="任务内容" value={task.title} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'title', event.target.value)} />
        <div className="task-meta"><input aria-label="负责人" value={task.owner} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'owner', event.target.value)} /><span>·</span><input aria-label="截止时间" value={task.dueDate} disabled={task.confirmed} onChange={(event) => onChangeTask(task.id, 'dueDate', event.target.value)} /></div>
      </article>)}
    </div>
  </section>
}
