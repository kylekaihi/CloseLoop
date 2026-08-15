import { meetingScenarios } from '../data/meetingScenarios'

export type ActionItem = {
  id: string
  title: string
  owner: string
  dueDate: string
  confirmed: boolean
  completed: boolean
}

export type MeetingReview = {
  decisions: string[]
  actionItems: ActionItem[]
}

export function extractMeetingReview(notes: string, scenarios = meetingScenarios): MeetingReview {
  if (!notes.trim()) return { decisions: [], actionItems: [] }
  const matchedScenario = scenarios.find((scenario) => notes.includes(scenario.notes.split('\n')[0]))
  // Return an empty review when nothing matches instead of silently reusing the
  // first scenario, so users never see decisions/tasks unrelated to their input.
  return structuredClone(matchedScenario?.review ?? { decisions: [], actionItems: [] })
}

export function confirmTask(items: ActionItem[], id: string): ActionItem[] {
  return items.map((item) => (item.id === id ? { ...item, confirmed: true } : item))
}

export function confirmAllTasks(items: ActionItem[]): ActionItem[] {
  return items.map((item) => ({ ...item, confirmed: true }))
}

export function unconfirmTask(items: ActionItem[], id: string): ActionItem[] {
  return items.map((item) => (item.id === id ? { ...item, confirmed: false } : item))
}

export function unconfirmAllTasks(items: ActionItem[]): ActionItem[] {
  return items.map((item) => ({ ...item, confirmed: false }))
}

export function toggleTaskComplete(items: ActionItem[], id: string): ActionItem[] {
  return items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
}

export function buildFollowUpBrief(decisions: string[], items: ActionItem[], labels = { title: '会议跟进', decisions: '已确认决策', tasks: '已确认待办', noTasks: '暂无已确认待办', footer: '请各位在截止日前更新进展，如有风险请及时同步。' }): string {
  const confirmedItems = items.filter((item) => item.confirmed)
  const decisionLines = decisions.map((decision) => `- ${decision}`).join('\n')
  const taskLines = confirmedItems.map((item) => `- ${item.owner}｜${item.dueDate}｜${item.title}`).join('\n')

  return `${labels.title}\n\n${labels.decisions}\n${decisionLines}\n\n${labels.tasks}\n${taskLines || `- ${labels.noTasks}`}\n\n${labels.footer}`
}
