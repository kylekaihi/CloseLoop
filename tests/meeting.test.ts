import { describe, expect, it } from 'vitest'
import { meetingScenarios } from '../src/data/meetingScenarios'
import { confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete } from '../src/lib/meeting'

describe('meeting extraction', () => {
  it('returns no review for empty notes', () => {
    expect(extractMeetingReview('   ')).toEqual({ decisions: [], actionItems: [] })
  })

  it('returns reviewable decisions and action items for notes', () => {
    const review = extractMeetingReview(meetingScenarios[0].notes)
    expect(review.decisions).toHaveLength(1)
    expect(review.actionItems).toHaveLength(4)
    expect(review.actionItems.every((item) => !item.confirmed)).toBe(true)
  })

  it('returns scenario-specific work instead of the same fallback', () => {
    const pilot = extractMeetingReview(meetingScenarios[0].notes)
    const incident = extractMeetingReview(meetingScenarios[1].notes)
    const hiring = extractMeetingReview(meetingScenarios[2].notes)

    expect(pilot.actionItems[0].title).toContain('onboarding')
    expect(incident.actionItems[0].title).toContain('数据库')
    expect(hiring.actionItems[0].title).toContain('职位描述')
    expect(new Set([pilot.decisions[0], incident.decisions[0], hiring.decisions[0]])).toHaveLength(3)
  })
})

describe('task state', () => {
  const items = extractMeetingReview(meetingScenarios[0].notes).actionItems

  it('confirms one task without changing others', () => {
    const updated = confirmTask(items, 'pilot-onboarding')
    expect(updated.find((item) => item.id === 'pilot-onboarding')?.confirmed).toBe(true)
    expect(updated.find((item) => item.id === 'pilot-permissions')?.confirmed).toBe(false)
  })

  it('confirms and completes tasks', () => {
    const confirmed = confirmAllTasks(items)
    expect(confirmed.every((item) => item.confirmed)).toBe(true)
    expect(toggleTaskComplete(confirmed, 'pilot-dashboard').find((item) => item.id === 'pilot-dashboard')?.completed).toBe(true)
  })
})
