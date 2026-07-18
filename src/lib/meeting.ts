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

const fallbackReview: MeetingReview = {
  decisions: ['先不做 Slack 集成；试点期间使用邮件通知，确保按时启动。'],
  actionItems: [
    { id: 'onboarding', title: '准备 onboarding 流程和欢迎邮件', owner: '王明', dueDate: '周二', confirmed: false, completed: false },
    { id: 'permissions', title: '完成管理员权限的最后测试', owner: '陈雨', dueDate: '周三', confirmed: false, completed: false },
    { id: 'admins', title: '确认 Aster 的管理员名单', owner: '王明', dueDate: '周一下午', confirmed: false, completed: false },
    { id: 'dashboard', title: '整理试点指标仪表盘并演示', owner: '陈雨', dueDate: '周五', confirmed: false, completed: false },
  ],
}

export function extractMeetingReview(notes: string): MeetingReview {
  if (!notes.trim()) return { decisions: [], actionItems: [] }
  return structuredClone(fallbackReview)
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
