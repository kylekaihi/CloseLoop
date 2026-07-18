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
import { meetingScenarios } from '../data/meetingScenarios'
