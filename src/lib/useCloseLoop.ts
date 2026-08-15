import { useEffect, useMemo, useRef, useState } from 'react'
import { englishMeetingScenarios, meetingScenarios, type MeetingScenario } from '../data/meetingScenarios'
import { buildFollowUpBrief, confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete, unconfirmAllTasks, unconfirmTask, type ActionItem, type MeetingReview } from './meeting'
import { copy as translations, resolveLocalePreference, type Locale } from './i18n'

const STORAGE_KEY = 'closeloop.state'

type PersistedState = {
  notes: string
  review: MeetingReview | null
  selectedScenarioId: string | null
  localePreference: Locale | null
}

const EMPTY_STATE: PersistedState = { notes: '', review: null, selectedScenarioId: null, localePreference: null }

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY_STATE
    const parsed = JSON.parse(raw) as Partial<PersistedState>
    return {
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
      review: parsed.review ?? null,
      selectedScenarioId: typeof parsed.selectedScenarioId === 'string' ? parsed.selectedScenarioId : null,
      localePreference: parsed.localePreference === 'en' || parsed.localePreference === 'zh' ? parsed.localePreference : null,
    }
  } catch {
    return EMPTY_STATE
  }
}

export function useCloseLoop() {
  const persisted = useMemo(loadPersistedState, [])
  const [localePreference, setLocalePreference] = useState<Locale | null>(persisted.localePreference)
  const locale = resolveLocalePreference(localePreference, navigator.language)
  const copy = translations[locale]
  const scenarios = locale === 'en' ? englishMeetingScenarios : meetingScenarios
  const [notes, setNotes] = useState(persisted.notes)
  const [review, setReview] = useState<MeetingReview | null>(persisted.review)
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(persisted.selectedScenarioId)
  const confirmedTasks = useMemo(() => review?.actionItems.filter((task) => task.confirmed) ?? [], [review])
  // An empty review (no decisions and no action items) means the notes matched
  // no scenario; render the no-match empty state instead of a blank panel.
  const displayReview = review && (review.decisions.length > 0 || review.actionItems.length > 0) ? review : null
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const copyResetTimer = useRef<number | null>(null)

  // Persist user state across reloads.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ notes, review, selectedScenarioId, localePreference }))
    } catch {
      // Ignore quota/security errors; persistence is best-effort.
    }
  }, [notes, review, selectedScenarioId, localePreference])

  useEffect(() => { document.documentElement.lang = locale; document.title = copy.documentTitle }, [copy.documentTitle, locale])
  useEffect(() => () => { if (copyResetTimer.current !== null) window.clearTimeout(copyResetTimer.current) }, [])

  function generateReview() { setReview(extractMeetingReview(notes, scenarios)) }
  function updateItems(update: (items: ActionItem[]) => ActionItem[]) { setReview((current) => current ? { ...current, actionItems: update(current.actionItems) } : current) }
  function changeTask(id: string, field: keyof Pick<ActionItem, 'title' | 'owner' | 'dueDate'>, value: string) {
    updateItems((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item))
  }
  function confirm(id: string) { updateItems((items) => confirmTask(items, id)) }
  function unconfirm(id: string) { updateItems((items) => unconfirmTask(items, id)) }
  function confirmAll() { updateItems(confirmAllTasks) }
  function unconfirmAll() { updateItems(unconfirmAllTasks) }
  function toggleComplete(id: string) { updateItems((items) => toggleTaskComplete(items, id)) }
  function selectScenario(scenario: MeetingScenario) {
    setSelectedScenarioId(scenario.id)
    setNotes(scenario.notes)
    setReview(null)
  }
  // Switching language keeps the user's notes and review; only the copy changes.
  function selectLocale(nextLocale: Locale) {
    setLocalePreference(nextLocale)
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

  return {
    locale, copy, scenarios,
    notes, setNotes, review, setReview, displayReview, selectedScenarioId, confirmedTasks, copyState,
    generateReview, changeTask, confirm, unconfirm, confirmAll, unconfirmAll, toggleComplete,
    selectScenario, selectLocale, copyFollowUp,
  }
}
