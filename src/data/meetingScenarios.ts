import type { MeetingReview } from '../lib/meeting'

export type MeetingScenario = {
  id: string
  title: string
  context: string
  duration: string
  accent: 'coral' | 'blue' | 'violet'
  notes: string
  review: MeetingReview
}

export const meetingScenarios: MeetingScenario[] = [
  {
    id: 'customer-pilot',
    title: '客户试点启动',
    context: '产品周会 · 6 人',
    duration: '28 分钟',
    accent: 'coral',
    notes: `产品周会 — 7 月 18 日

林可：下周的客户试点必须按时启动。我们已经确认了 Aster 和 Northstar 两家客户。
王明：我会在周二前把 onboarding 流程和欢迎邮件准备好。
陈雨：产品侧需要在周三前完成管理员权限的最后测试。
林可：决定先不做 Slack 集成，试点期间用邮件通知，避免影响进度。
王明：我会跟 Aster 确认他们的管理员名单，最晚周一下午。
陈雨：我负责整理试点指标仪表盘，周五演示。`,
    review: {
      decisions: ['先不做 Slack 集成；试点期间使用邮件通知，确保按时启动。'],
      actionItems: [
        { id: 'pilot-onboarding', title: '准备 onboarding 流程和欢迎邮件', owner: '王明', dueDate: '周二', confirmed: false, completed: false },
        { id: 'pilot-permissions', title: '完成管理员权限的最后测试', owner: '陈雨', dueDate: '周三', confirmed: false, completed: false },
        { id: 'pilot-admins', title: '确认 Aster 的管理员名单', owner: '王明', dueDate: '周一下午', confirmed: false, completed: false },
        { id: 'pilot-dashboard', title: '整理试点指标仪表盘并演示', owner: '陈雨', dueDate: '周五', confirmed: false, completed: false },
      ],
    },
  },
  {
    id: 'incident-response',
    title: '线上故障复盘',
    context: '工程复盘 · 5 人',
    duration: '36 分钟',
    accent: 'blue',
    notes: `支付服务故障复盘 — 7 月 18 日

周航：昨晚 21:42 开始出现大量超时，根因是数据库连接池在流量高峰被耗尽。
孙宁：我们决定本周先把连接池告警阈值从 90% 调到 70%，扩容方案放到下一迭代。
周航：我今天下班前更新数据库监控和告警规则。
赵清：我会在明天下午前补上连接池耗尽的压力测试。
孙宁：事故说明由我整理，周一发给客服和业务团队。
赵清：下周三之前完成自动降级方案的技术设计。`,
    review: {
      decisions: ['先降低数据库连接池告警阈值至 70%；扩容方案进入下一迭代。'],
      actionItems: [
        { id: 'incident-alerts', title: '更新数据库监控和连接池告警规则', owner: '周航', dueDate: '今天下班前', confirmed: false, completed: false },
        { id: 'incident-load', title: '补充连接池耗尽压力测试', owner: '赵清', dueDate: '明天下午', confirmed: false, completed: false },
        { id: 'incident-brief', title: '发布事故说明给客服和业务团队', owner: '孙宁', dueDate: '周一', confirmed: false, completed: false },
        { id: 'incident-fallback', title: '完成自动降级方案技术设计', owner: '赵清', dueDate: '下周三', confirmed: false, completed: false },
      ],
    },
  },
  {
    id: 'hiring-kickoff',
    title: '招聘计划启动',
    context: '招聘同步 · 4 人',
    duration: '22 分钟',
    accent: 'violet',
    notes: `AI 产品经理招聘启动会 — 7 月 18 日

许然：这个岗位目标是九月底前入职，候选人必须有从零到一的 AI 产品经验。
高悦：我们决定优先看有 B2B SaaS 背景的人，不把大模型研究经验作为硬性要求。
许然：我会在明天中午前定稿职位描述。
高悦：我负责周三前整理 20 人的首批候选人名单。
马骏：面试题和评分表我在周四前准备好。
许然：首轮面试安排从下周一开始，由我和马骏共同参加。`,
    review: {
      decisions: ['优先筛选有 B2B SaaS 背景的候选人；大模型研究经验不作为硬性要求。'],
      actionItems: [
        { id: 'hiring-jd', title: '定稿 AI 产品经理职位描述', owner: '许然', dueDate: '明天中午', confirmed: false, completed: false },
        { id: 'hiring-pipeline', title: '整理 20 人首批候选人名单', owner: '高悦', dueDate: '周三', confirmed: false, completed: false },
        { id: 'hiring-scorecard', title: '准备面试题和候选人评分表', owner: '马骏', dueDate: '周四', confirmed: false, completed: false },
        { id: 'hiring-interviews', title: '安排并启动首轮候选人面试', owner: '许然 / 马骏', dueDate: '下周一', confirmed: false, completed: false },
      ],
    },
  },
]

export const englishMeetingScenarios: MeetingScenario[] = [
  {
    id: 'customer-pilot', title: 'Customer pilot kickoff', context: 'Product weekly · 6 people', duration: '28 min', accent: 'coral',
    notes: `Product weekly — July 18

Lina: The customer pilot must launch on time next week. We have confirmed Aster and Northstar as customers.
Ming: I will prepare the onboarding flow and welcome email by Tuesday.
Rain: Product needs to complete final testing for admin permissions by Wednesday.
Lina: We decided not to build the Slack integration yet. During the pilot, we will use email notifications to protect the timeline.
Ming: I will confirm Aster's admin list by Monday afternoon.
Rain: I will assemble the pilot metrics dashboard for a Friday demo.`,
    review: { decisions: ['Do not build the Slack integration yet; use email notifications during the pilot to protect the launch date.'], actionItems: [
      { id: 'pilot-onboarding', title: 'Prepare the onboarding flow and welcome email', owner: 'Ming', dueDate: 'Tuesday', confirmed: false, completed: false },
      { id: 'pilot-permissions', title: 'Complete final testing for admin permissions', owner: 'Rain', dueDate: 'Wednesday', confirmed: false, completed: false },
      { id: 'pilot-admins', title: "Confirm Aster's administrator list", owner: 'Ming', dueDate: 'Monday afternoon', confirmed: false, completed: false },
      { id: 'pilot-dashboard', title: 'Prepare and demo the pilot metrics dashboard', owner: 'Rain', dueDate: 'Friday', confirmed: false, completed: false },
    ] },
  },
  {
    id: 'incident-response', title: 'Production incident review', context: 'Engineering retrospective · 5 people', duration: '36 min', accent: 'blue',
    notes: `Payment service incident review — July 18

Zhou: Large numbers of timeouts started at 21:42 last night. The root cause was the database connection pool being exhausted during peak traffic.
Ning: We decided to lower the connection pool alert threshold from 90% to 70% this week. The scaling plan moves to the next iteration.
Zhou: I will update database monitoring and alert rules before the end of today.
Qing: I will add a load test for pool exhaustion by tomorrow afternoon.
Ning: I will prepare the incident brief for customer support and business teams by Monday.
Qing: I will finish the technical design for automatic degradation by next Wednesday.`,
    review: { decisions: ['Lower the database connection-pool alert threshold to 70% first; move the scaling plan to the next iteration.'], actionItems: [
      { id: 'incident-alerts', title: 'Update database monitoring and connection-pool alert rules', owner: 'Zhou', dueDate: 'End of today', confirmed: false, completed: false },
      { id: 'incident-load', title: 'Add a connection-pool exhaustion load test', owner: 'Qing', dueDate: 'Tomorrow afternoon', confirmed: false, completed: false },
      { id: 'incident-brief', title: 'Send the incident brief to customer support and business teams', owner: 'Ning', dueDate: 'Monday', confirmed: false, completed: false },
      { id: 'incident-fallback', title: 'Complete the automatic degradation technical design', owner: 'Qing', dueDate: 'Next Wednesday', confirmed: false, completed: false },
    ] },
  },
  {
    id: 'hiring-kickoff', title: 'Hiring plan kickoff', context: 'Hiring sync · 4 people', duration: '22 min', accent: 'violet',
    notes: `AI product manager hiring kickoff — July 18

Ran: The goal is for this role to start by the end of September. Candidates need zero-to-one AI product experience.
Yue: We decided to prioritize candidates with B2B SaaS experience. LLM research experience is not a hard requirement.
Ran: I will finalize the job description by noon tomorrow.
Yue: I will prepare an initial list of 20 candidates by Wednesday.
Jun: I will prepare interview questions and the scorecard by Thursday.
Ran: First-round interviews start next Monday, with Jun and me attending.`,
    review: { decisions: ['Prioritize candidates with B2B SaaS experience; LLM research experience is not a hard requirement.'], actionItems: [
      { id: 'hiring-jd', title: 'Finalize the AI product manager job description', owner: 'Ran', dueDate: 'Tomorrow noon', confirmed: false, completed: false },
      { id: 'hiring-pipeline', title: 'Build the initial list of 20 candidates', owner: 'Yue', dueDate: 'Wednesday', confirmed: false, completed: false },
      { id: 'hiring-scorecard', title: 'Prepare interview questions and candidate scorecard', owner: 'Jun', dueDate: 'Thursday', confirmed: false, completed: false },
      { id: 'hiring-interviews', title: 'Schedule and start first-round candidate interviews', owner: 'Ran / Jun', dueDate: 'Next Monday', confirmed: false, completed: false },
    ] },
  },
]
