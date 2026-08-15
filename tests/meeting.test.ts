import { describe, expect, it } from 'vitest'
import { englishMeetingScenarios, meetingScenarios } from '../src/data/meetingScenarios'
import { buildFollowUpBrief, confirmAllTasks, confirmTask, extractMeetingReview, toggleTaskComplete, unconfirmAllTasks, unconfirmTask } from '../src/lib/meeting'
import { resolveLocale, resolveLocalePreference } from '../src/lib/i18n'

describe('system language', () => {
  it('uses English for English browser languages and Chinese as the fallback', () => {
    expect(resolveLocale('en-US')).toBe('en')
    expect(resolveLocale('en-GB')).toBe('en')
    expect(resolveLocale('zh-CN')).toBe('zh')
    expect(resolveLocale('ja-JP')).toBe('zh')
  })

  it('lets an explicit language choice override the system language', () => {
    expect(resolveLocalePreference('en', 'zh-CN')).toBe('en')
    expect(resolveLocalePreference(null, 'en-US')).toBe('en')
  })
})

describe('meeting extraction', () => {
  it('returns no review for empty notes', () => {
    expect(extractMeetingReview('   ')).toEqual({ decisions: [], actionItems: [] })
  })

  it('returns an empty review instead of a silent fallback when notes match no scenario', () => {
    const review = extractMeetingReview('这是一段完全无关的会议记录，没有任何示例标题。')
    expect(review).toEqual({ decisions: [], actionItems: [] })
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

  it('uses the active language scenario data for English meeting notes', () => {
    const review = extractMeetingReview(englishMeetingScenarios[1].notes, englishMeetingScenarios)
    expect(review.decisions[0]).toContain('connection-pool')
    expect(review.actionItems[0].title).toContain('database monitoring')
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

  it('unconfirms a single task without changing others', () => {
    const confirmed = confirmAllTasks(items)
    const updated = unconfirmTask(confirmed, 'pilot-onboarding')
    expect(updated.find((item) => item.id === 'pilot-onboarding')?.confirmed).toBe(false)
    expect(updated.find((item) => item.id === 'pilot-permissions')?.confirmed).toBe(true)
  })

  it('unconfirms every task', () => {
    const confirmed = confirmAllTasks(items)
    expect(unconfirmAllTasks(confirmed).every((item) => !item.confirmed)).toBe(true)
  })
})

describe('follow-up brief', () => {
  it('turns confirmed work into a ready-to-send summary', () => {
    const review = extractMeetingReview(meetingScenarios[1].notes)
    const brief = buildFollowUpBrief(review.decisions, confirmAllTasks(review.actionItems))

    expect(brief).toContain('会议跟进')
    expect(brief).toContain('降低数据库连接池告警阈值')
    expect(brief).toContain('周航｜今天下班前｜更新数据库监控和连接池告警规则')
    expect(brief).toContain('请各位在截止日前更新进展')
  })

  it('omits unconfirmed tasks from the follow-up brief', () => {
    const review = extractMeetingReview(meetingScenarios[0].notes)
    const brief = buildFollowUpBrief(review.decisions, confirmTask(review.actionItems, 'pilot-onboarding'))

    expect(brief).toContain('准备 onboarding 流程和欢迎邮件')
    expect(brief).not.toContain('确认 Aster 的管理员名单')
  })
})
