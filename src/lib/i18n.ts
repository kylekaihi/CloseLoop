export type Locale = 'zh' | 'en'

export function resolveLocale(language?: string): Locale {
  return language?.toLowerCase().startsWith('en') ? 'en' : 'zh'
}

export function resolveLocalePreference(preference: Locale | null, systemLanguage?: string): Locale {
  return preference ?? resolveLocale(systemLanguage)
}

export const copy = {
  zh: {
    documentTitle: 'CloseLoop — 让会议继续向前', brandHome: 'CloseLoop 首页', headerNote: '让会议继续向前', hero: '别让会议，\n停在纪要里。', heroBody: 'CloseLoop 把一段混乱的讨论，变成清晰、经人确认、真正会被推进的下一步。',
    scenarioTitle: '选择一个会议现场', scenarioBody: '每个示例都包含不同的决策、负责人和时间约束。',
    stages: ['等待会议记录', '准备分析', '已生成可发送跟进', '等待人工确认'], pulseSteps: ['读取记录', '提取决策', '确认承诺'], pulseLabel: 'CloseLoop Agent 状态', agentStatus: 'AGENT STATUS', demoLibrary: 'DEMO LIBRARY', pitch: '80 秒演示',
    inputEyebrow: '01 · 会议输入', inputTitle: '这场会说了什么？', inputHint: '支持粘贴与编辑', notesLabel: '会议记录', placeholder: '粘贴会议纪要、转写文本或你的速记…', chineseNotes: '支持中文会议记录', characters: '个字符', generate: '生成跟进', regenerate: '重新生成跟进',
    reviewEmptyTitle: '等待会议记录', reviewEmptyBody: '粘贴或载入一场会议，CloseLoop 会先把需要推进的工作整理出来。', reviewNoMatchTitle: '未识别到会议', reviewNoMatchBody: '这段记录与示例场景不匹配。请选择一个示例，或粘贴更完整的会议记录。', reviewEyebrow: '02 · 人工审阅', reviewTitle: '确认下一步', confirmAll: '全部确认', unconfirmAll: '全部取消确认', decisions: '已识别的决策', pending: '待确认', added: '已加入跟进', confirm: '确认', unconfirm: '取消确认', taskTitle: '任务内容', owner: '负责人', dueDate: '截止时间',
    trackerEyebrow: '03 · 持续跟进', trackerTitle: '本周承诺', trackerEmpty: '确认任务后，它们会在这里成为真正可推进的工作。', complete: '完成', copied: '已复制跟进摘要', copyError: '复制失败，请手动复制', copy: '复制会后跟进摘要',
    guideTitle: '现场演示脚本', guideSteps: [['0–20 秒', '先展示混乱', '载入示例，让评委看到真实、未经整理的会议记录。'], ['20–50 秒', '让 Agent 收口', '生成决策与待办，现场修改一个负责人，再确认所有任务。'], ['50–80 秒', '证明闭环', '在右侧完成一项任务：会议结果已经变成可追踪的承诺。']], guideQuote: '“我们不再生成一份没人看的纪要，而是把每场会议变成真正会被推进的工作。”',
    followUpTitle: '会议跟进', confirmedDecisions: '已确认决策', confirmedTasks: '已确认待办', noTasks: '暂无已确认待办', followUpFooter: '请各位在截止日前更新进展，如有风险请及时同步。',
  },
  en: {
    documentTitle: 'CloseLoop — Turn meetings into momentum', brandHome: 'CloseLoop home', headerNote: 'Keep meetings moving', hero: "Don't let meetings\nstop at notes.", heroBody: 'CloseLoop turns a messy discussion into clear, human-confirmed next steps that actually move forward.',
    scenarioTitle: 'Choose a meeting scenario', scenarioBody: 'Each example includes different decisions, owners, and time constraints.',
    stages: ['Waiting for meeting notes', 'Ready to analyze', 'Follow-up ready to send', 'Waiting for human confirmation'], pulseSteps: ['Read notes', 'Extract decisions', 'Confirm commitments'], pulseLabel: 'CloseLoop Agent status', agentStatus: 'AGENT STATUS', demoLibrary: 'DEMO LIBRARY', pitch: '80-SECOND PITCH',
    inputEyebrow: '01 · MEETING INPUT', inputTitle: 'What did the meeting say?', inputHint: 'Paste and edit supported', notesLabel: 'Meeting notes', placeholder: 'Paste meeting notes, a transcript, or your rough notes…', chineseNotes: 'Paste meeting notes to start', characters: 'characters', generate: 'Generate follow-up', regenerate: 'Regenerate follow-up',
    reviewEmptyTitle: 'Waiting for meeting notes', reviewEmptyBody: 'Paste or load a meeting and CloseLoop will organize the work that needs to move forward.', reviewNoMatchTitle: 'No meeting recognized', reviewNoMatchBody: 'This record does not match a sample scenario. Choose a sample, or paste fuller meeting notes.', reviewEyebrow: '02 · HUMAN REVIEW', reviewTitle: 'Confirm next steps', confirmAll: 'Confirm all', unconfirmAll: 'Unconfirm all', decisions: 'Decisions identified', pending: 'Pending', added: 'Added to follow-up', confirm: 'Confirm', unconfirm: 'Unconfirm', taskTitle: 'Task', owner: 'Owner', dueDate: 'Due date',
    trackerEyebrow: '03 · FOLLOW THROUGH', trackerTitle: 'This week’s commitments', trackerEmpty: 'Once confirmed, tasks become work the team can actually move forward here.', complete: 'Mark task complete', copied: 'Follow-up copied', copyError: 'Copy failed — copy manually', copy: 'Copy meeting follow-up',
    guideTitle: 'Live demo script', guideSteps: [['0–20 sec', 'Show the mess first', 'Load a sample so judges see authentic, unstructured meeting notes.'], ['20–50 sec', 'Let the agent converge', 'Generate decisions and tasks, edit an owner, then confirm every task.'], ['50–80 sec', 'Prove the loop is closed', 'Complete a task on the right: meeting output is now a trackable commitment.']], guideQuote: '“We don’t generate notes nobody reads. We turn every meeting into work that actually moves forward.”',
    followUpTitle: 'Meeting follow-up', confirmedDecisions: 'Confirmed decisions', confirmedTasks: 'Confirmed action items', noTasks: 'No confirmed action items', followUpFooter: 'Please update progress before the due date and flag risks early.',
  },
} as const

export type Copy = (typeof copy)[Locale]
