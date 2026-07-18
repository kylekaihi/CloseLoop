import { describe, expect, it } from 'vitest'
import { confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete } from '../src/lib/meeting'

describe('meeting extraction', () => {
  it('returns no review for empty notes', () => {
    expect(extractMeetingReview('   ')).toEqual({ decisions: [], actionItems: [] })
  })

  it('returns reviewable decisions and action items for notes', () => {
    const review = extractMeetingReview('产品周会')
    expect(review.decisions).toHaveLength(1)
    expect(review.actionItems).toHaveLength(4)
    expect(review.actionItems.every((item) => !item.confirmed)).toBe(true)
  })
})

describe('task state', () => {
  const items = extractMeetingReview('产品周会').actionItems

  it('confirms one task without changing others', () => {
    const updated = confirmTask(items, 'onboarding')
    expect(updated.find((item) => item.id === 'onboarding')?.confirmed).toBe(true)
    expect(updated.find((item) => item.id === 'permissions')?.confirmed).toBe(false)
  })

  it('confirms and completes tasks', () => {
    const confirmed = confirmAllTasks(items)
    expect(confirmed.every((item) => item.confirmed)).toBe(true)
    expect(toggleTaskComplete(confirmed, 'dashboard').find((item) => item.id === 'dashboard')?.completed).toBe(true)
  })
})
