import { useMemo, useState } from 'react'
import { MeetingInput } from './components/MeetingInput'
import { ReviewPanel } from './components/ReviewPanel'
import { TaskTracker } from './components/TaskTracker'
import { sampleMeeting } from './data/sampleMeeting'
import { confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete, type ActionItem, type MeetingReview } from './lib/meeting'

export default function App() {
  const [notes, setNotes] = useState('')
  const [review, setReview] = useState<MeetingReview | null>(null)
  const confirmedTasks = useMemo(() => review?.actionItems.filter((task) => task.confirmed) ?? [], [review])

  function generateReview() { setReview(extractMeetingReview(notes)) }
  function updateItems(update: (items: ActionItem[]) => ActionItem[]) { setReview((current) => current ? { ...current, actionItems: update(current.actionItems) } : current) }

  return <main>
    <header className="app-header"><a className="brand" href="/" aria-label="CloseLoop 首页"><span className="brand-mark">C</span><span>CloseLoop</span></a><span className="header-note">让会议继续向前</span></header>
    <div className="hero"><p className="eyebrow">MEETING → MOMENTUM</p><h1>别让会议，<br /><em>停在纪要里。</em></h1><p>CloseLoop 把一段混乱的讨论，变成清晰、经人确认、真正会被推进的下一步。</p></div>
    <div className="workspace">
      <MeetingInput notes={notes} generated={Boolean(review)} onChange={setNotes} onLoadSample={() => { setNotes(sampleMeeting); setReview(null) }} onGenerate={generateReview} />
      <ReviewPanel review={review} onChangeTask={(id, field, value) => updateItems((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item))} onConfirm={(id) => updateItems((items) => confirmTask(items, id))} onConfirmAll={() => updateItems(confirmAllTasks)} />
      <TaskTracker tasks={confirmedTasks} onToggle={(id) => updateItems((items) => toggleTaskComplete(items, id))} />
    </div>
  </main>
}
