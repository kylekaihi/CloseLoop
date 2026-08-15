import { AgentPulse } from './components/AgentPulse'
import { DemoGuide } from './components/DemoGuide'
import { MeetingInput } from './components/MeetingInput'
import { ReviewPanel } from './components/ReviewPanel'
import { ScenarioPicker } from './components/ScenarioPicker'
import { TaskTracker } from './components/TaskTracker'
import { useCloseLoop } from './lib/useCloseLoop'

export default function App() {
  const {
    locale, copy, scenarios,
    notes, setNotes, setReview, displayReview, selectedScenarioId, confirmedTasks, copyState,
    generateReview, changeTask, confirm, unconfirm, confirmAll, unconfirmAll, toggleComplete,
    selectScenario, selectLocale, copyFollowUp,
  } = useCloseLoop()

  return <main>
    <header className="app-header"><a className="brand" href="/" aria-label={copy.brandHome}><span className="brand-mark">C</span><span>CloseLoop</span></a><div className="header-actions"><span className="header-note">{copy.headerNote}</span><div className="language-switch" aria-label="Language"><button className={locale === 'zh' ? 'is-active' : ''} aria-pressed={locale === 'zh'} onClick={() => selectLocale('zh')}>中</button><button className={locale === 'en' ? 'is-active' : ''} aria-pressed={locale === 'en'} onClick={() => selectLocale('en')}>EN</button></div></div></header>
    <div className="hero"><p className="eyebrow">MEETING → MOMENTUM</p><h1>{copy.hero.split('\n')[0]}<br /><em>{copy.hero.split('\n')[1]}</em></h1><p>{copy.heroBody}</p></div>
    <ScenarioPicker scenarios={scenarios} selectedId={selectedScenarioId} onSelect={selectScenario} copy={copy} />
    <AgentPulse hasNotes={Boolean(notes.trim())} hasReview={Boolean(displayReview)} confirmedCount={confirmedTasks.length} copy={copy} />
    <div className="workspace">
      <MeetingInput notes={notes} generated={Boolean(displayReview)} onChange={(value) => { setNotes(value); setReview(null) }} onGenerate={generateReview} copy={copy} />
      <ReviewPanel review={displayReview} hasNotes={Boolean(notes.trim())} onChangeTask={changeTask} onConfirm={confirm} onUnconfirm={unconfirm} onConfirmAll={confirmAll} onUnconfirmAll={unconfirmAll} copy={copy} />
      <TaskTracker tasks={confirmedTasks} onToggle={toggleComplete} onCopy={copyFollowUp} copyState={copyState} copy={copy} />
    </div>
    <p className="sr-only" role="status" aria-live="polite">{copyState === 'copied' ? copy.copied : copyState === 'error' ? copy.copyError : ''}</p>
    <DemoGuide copy={copy} />
  </main>
}
