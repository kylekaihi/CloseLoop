import { useEffect, useMemo, useRef, useState } from 'react'
import { AgentPulse } from './components/AgentPulse'
import { DemoGuide } from './components/DemoGuide'
import { MeetingInput } from './components/MeetingInput'
import { ReviewPanel } from './components/ReviewPanel'
import { ScenarioPicker } from './components/ScenarioPicker'
import { TaskTracker } from './components/TaskTracker'
import { englishMeetingScenarios, meetingScenarios, type MeetingScenario } from './data/meetingScenarios'
import { buildFollowUpBrief, confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete, unconfirmAllTasks, unconfirmTask, type ActionItem, type MeetingReview } from './lib/meeting'
import { copy as translations, resolveLocalePreference, type Locale } from './lib/i18n'

export default function App() {
  const [localePreference, setLocalePreference] = useState<Locale | null>(null)
  const locale = resolveLocalePreference(localePreference, navigator.language)
  const copy = translations[locale]
  const scenarios = locale === 'en' ? englishMeetingScenarios : meetingScenarios
  const [notes, setNotes] = useState('')
  const [review, setReview] = useState<MeetingReview | null>(null)
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null)
  const confirmedTasks = useMemo(() => review?.actionItems.filter((task) => task.confirmed) ?? [], [review])
  // An empty review (no decisions and no action items) means the notes matched
  // no scenario; render the no-match empty state instead of a blank panel.
  const displayReview = review && (review.decisions.length > 0 || review.actionItems.length > 0) ? review : null
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyResetTimer = useRef<number | null>(null)

  useEffect(() => { document.documentElement.lang = locale; document.title = copy.documentTitle }, [copy.documentTitle, locale])
  useEffect(() => () => { if (copyResetTimer.current !== null) window.clearTimeout(copyResetTimer.current) }, [])
  function generateReview() { setReview(extractMeetingReview(notes, scenarios)) }
  function updateItems(update: (items: ActionItem[]) => ActionItem[]) { setReview((current) => current ? { ...current, actionItems: update(current.actionItems) } : current) }
  function selectScenario(scenario: MeetingScenario) {
    setSelectedScenarioId(scenario.id)
    setNotes(scenario.notes)
    setReview(null)
  }
  function selectLocale(nextLocale: Locale) {
    setLocalePreference(nextLocale)
    setNotes('')
    setReview(null)
    setSelectedScenarioId(null)
    setCopyState('idle')
  }
  function resetCopyState() {
    if (copyResetTimer.current !== null) window.clearTimeout(copyResetTimer.current)
    copyResetTimer.current = window.setTimeout(() => setCopyState('idle'), 1800)
  }
  async function copyFollowUp() {
    if (!review || !confirmedTasks.length) return
    try {
      await navigator.clipboard.writeText(buildFollowUpBrief(review.decisions, confirmedTasks, { title: copy.followUpTitle, decisions: copy.confirmedDecisions, tasks: copy.confirmedTasks, noTasks: copy.noTasks, footer: copy.followUpFooter }))
      setCopyState('copied')
    } catch {
      setCopyState('error')
    }
    resetCopyState()
  }

  return <main>
    <header className="app-header"><a className="brand" href="/" aria-label={copy.brandHome}><span className="brand-mark">C</span><span>CloseLoop</span></a><div className="header-actions"><span className="header-note">{copy.headerNote}</span><div className="language-switch" aria-label="Language"><button className={locale === 'zh' ? 'is-active' : ''} aria-pressed={locale === 'zh'} onClick={() => selectLocale('zh')}>中</button><button className={locale === 'en' ? 'is-active' : ''} aria-pressed={locale === 'en'} onClick={() => selectLocale('en')}>EN</button></div></div></header>
    <div className="hero"><p className="eyebrow">MEETING → MOMENTUM</p><h1>{copy.hero.split('\n')[0]}<br /><em>{copy.hero.split('\n')[1]}</em></h1><p>{copy.heroBody}</p></div>
    <ScenarioPicker scenarios={scenarios} selectedId={selectedScenarioId} onSelect={selectScenario} copy={copy} />
    <AgentPulse hasNotes={Boolean(notes.trim())} hasReview={Boolean(displayReview)} confirmedCount={confirmedTasks.length} copy={copy} />
    <div className="workspace">
      <MeetingInput notes={notes} generated={Boolean(displayReview)} onChange={(value) => { setNotes(value); setReview(null) }} onGenerate={generateReview} copy={copy} />
      <ReviewPanel review={displayReview} hasNotes={Boolean(notes.trim())} onChangeTask={(id, field, value) => updateItems((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item))} onConfirm={(id) => updateItems((items) => confirmTask(items, id))} onUnconfirm={(id) => updateItems((items) => unconfirmTask(items, id))} onConfirmAll={() => updateItems(confirmAllTasks)} onUnconfirmAll={() => updateItems(unconfirmAllTasks)} copy={copy} />
      <TaskTracker tasks={confirmedTasks} onToggle={(id) => updateItems((items) => toggleTaskComplete(items, id))} onCopy={copyFollowUp} copyState={copyState} copy={copy} />
    </div>
    <p className="sr-only" role="status" aria-live="polite">{copyState === 'copied' ? copy.copied : copyState === 'error' ? copy.copyError : ''}</p>
    <DemoGuide copy={copy} />
  </main>
}
