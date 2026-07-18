import { useMemo, useState } from 'react'
import { AgentPulse } from './components/AgentPulse'
import { DemoGuide } from './components/DemoGuide'
import { MeetingInput } from './components/MeetingInput'
import { ReviewPanel } from './components/ReviewPanel'
import { ScenarioPicker } from './components/ScenarioPicker'
import { TaskTracker } from './components/TaskTracker'
import { meetingScenarios, type MeetingScenario } from './data/meetingScenarios'
import { buildFollowUpBrief, confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete, type ActionItem, type MeetingReview } from './lib/meeting'

export default function App() {
  const [notes, setNotes] = useState('')
  const [review, setReview] = useState<MeetingReview | null>(null)
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null)
  const confirmedTasks = useMemo(() => review?.actionItems.filter((task) => task.confirmed) ?? [], [review])
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle')

  function generateReview() { setReview(extractMeetingReview(notes)) }
  function updateItems(update: (items: ActionItem[]) => ActionItem[]) { setReview((current) => current ? { ...current, actionItems: update(current.actionItems) } : current) }
  function selectScenario(scenario: MeetingScenario) {
    setSelectedScenarioId(scenario.id)
    setNotes(scenario.notes)
    setReview(null)
  }
  async function copyFollowUp() {
    if (!review || !confirmedTasks.length) return
    await navigator.clipboard.writeText(buildFollowUpBrief(review.decisions, confirmedTasks))
    setCopyState('copied')
    window.setTimeout(() => setCopyState('idle'), 1800)
  }

  return <main>
    <header className="app-header"><a className="brand" href="/" aria-label="CloseLoop 首页"><span className="brand-mark">C</span><span>CloseLoop</span></a><span className="header-note">让会议继续向前</span></header>
    <div className="hero"><p className="eyebrow">MEETING → MOMENTUM</p><h1>别让会议，<br /><em>停在纪要里。</em></h1><p>CloseLoop 把一段混乱的讨论，变成清晰、经人确认、真正会被推进的下一步。</p></div>
    <ScenarioPicker scenarios={meetingScenarios} selectedId={selectedScenarioId} onSelect={selectScenario} />
    <AgentPulse hasNotes={Boolean(notes.trim())} hasReview={Boolean(review)} confirmedCount={confirmedTasks.length} />
    <div className="workspace">
      <MeetingInput notes={notes} generated={Boolean(review)} onChange={(value) => { setNotes(value); setReview(null) }} onGenerate={generateReview} />
      <ReviewPanel review={review} onChangeTask={(id, field, value) => updateItems((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item))} onConfirm={(id) => updateItems((items) => confirmTask(items, id))} onConfirmAll={() => updateItems(confirmAllTasks)} />
      <TaskTracker tasks={confirmedTasks} onToggle={(id) => updateItems((items) => toggleTaskComplete(items, id))} onCopy={copyFollowUp} copyState={copyState} />
    </div>
    <DemoGuide />
  </main>
}
