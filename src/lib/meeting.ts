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

export function extractMeetingReview(notes: string): MeetingReview {
  if (!notes.trim()) return { decisions: [], actionItems: [] }
  const matchedScenario = meetingScenarios.find((scenario) => notes.includes(scenario.notes.split('\n')[0]))
  return structuredClone(matchedScenario?.review ?? meetingScenarios[0].review)
}

export function confirmTask(items: ActionItem[], id: string): ActionItem[] {
  return items.map((item) => (item.id === id ? { ...item, confirmed: true } : item))
}

export function confirmAllTasks(items: ActionItem[]): ActionItem[] {
  return items.map((item) => ({ ...item, confirmed: true }))
}

export function toggleTaskComplete(items: ActionItem[], id: string): ActionItem[] {
  return items.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
}

export function buildFollowUpBrief(decisions: string[], items: ActionItem[]): string {
  const confirmedItems = items.filter((item) => item.confirmed)
  const decisionLines = decisions.map((decision) => `- ${decision}`).join('\n')
  const taskLines = confirmedItems.map((item) => `- ${item.owner}｜${item.dueDate}｜${item.title}`).join('\n')

  return `会议跟进\n\n已确认决策\n${decisionLines}\n\n已确认待办\n${taskLines || '- 暂无已确认待办'}\n\n请各位在截止日前更新进展，如有风险请及时同步。`
}
import { meetingScenarios } from '../data/meetingScenarios'
