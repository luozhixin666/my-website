// MBTI测试题目数据
// 每个题目对应一个维度: E/I, S/N, T/F, J/P
// 选项A通常对应第一个字母(E/S/T/J)，选项B对应第二个字母(I/N/F/P)

export const mbtiQuestions = [
  // E/I 外向/内向 (问题 1-15)
  {
    id: 1,
    question: '在社交聚会中，你通常会：',
    dimension: 'EI',
    options: [
      { label: 'A. 主动与很多人交谈，享受热闹氛围', value: 'E', score: 2 },
      { label: 'B. 更倾向于深入交谈几个人，需要独处恢复精力', value: 'I', score: 2 }
    ]
  },
  {
    id: 2,
    question: '当面对新环境时，你会：',
    dimension: 'EI',
    options: [
      { label: 'A. 迅速适应并主动探索', value: 'E', score: 2 },
      { label: 'B. 需要时间观察和适应', value: 'I', score: 2 }
    ]
  },
  {
    id: 3,
    question: '你更喜欢：',
    dimension: 'EI',
    options: [
      { label: 'A. 边想边说，通过交流整理思路', value: 'E', score: 2 },
      { label: 'B. 先思考清楚再表达观点', value: 'I', score: 2 }
    ]
  },
  {
    id: 4,
    question: '周末你更倾向于：',
    dimension: 'EI',
    options: [
      { label: 'A. 约朋友出去玩或参加活动', value: 'E', score: 2 },
      { label: 'B. 独自在家充电或做自己喜欢的事', value: 'I', score: 2 }
    ]
  },
  {
    id: 5,
    question: '在团队中，你通常：',
    dimension: 'EI',
    options: [
      { label: 'A. 积极发言，推动讨论进展', value: 'E', score: 2 },
      { label: 'B. 倾听他人意见，深思熟虑后发言', value: 'I', score: 2 }
    ]
  },
  {
    id: 6,
    question: '你感到精力充沛的时候是：',
    dimension: 'EI',
    options: [
      { label: 'A. 和朋友在一起时', value: 'E', score: 2 },
      { label: 'B. 独自一人时', value: 'I', score: 2 }
    ]
  },
  {
    id: 7,
    question: '你的朋友圈通常是：',
    dimension: 'EI',
    options: [
      { label: 'A. 广泛但不一定很深', value: 'E', score: 2 },
      { label: 'B. 小而精，关系深厚', value: 'I', score: 2 }
    ]
  },
  {
    id: 8,
    question: '接电话时，你会：',
    dimension: 'EI',
    options: [
      { label: 'A. 立即接听并愿意聊很久', value: 'E', score: 2 },
      { label: 'B. 有时让它响，更喜欢发消息', value: 'I', score: 2 }
    ]
  },
  {
    id: 9,
    question: '在工作中，你更喜欢：',
    dimension: 'EI',
    options: [
      { label: 'A. 开放式办公，与同事互动', value: 'E', score: 2 },
      { label: 'B. 独立工作空间，减少打扰', value: 'I', score: 2 }
    ]
  },
  {
    id: 10,
    question: '遇到问题时，你倾向于：',
    dimension: 'EI',
    options: [
      { label: 'A. 立即找人讨论寻求建议', value: 'E', score: 2 },
      { label: 'B. 先自己思考再决定是否求助', value: 'I', score: 2 }
    ]
  },
  {
    id: 11,
    question: '你认为理想的假期是：',
    dimension: 'EI',
    options: [
      { label: 'A. 热闹的派对或团体活动', value: 'E', score: 2 },
      { label: 'B. 安静的阅读或独自旅行', value: 'I', score: 2 }
    ]
  },
  {
    id: 12,
    question: '长时间社交后，你会感到：',
    dimension: 'EI',
    options: [
      { label: 'A. 兴奋和满足', value: 'E', score: 2 },
      { label: 'B. 疲惫需要独处', value: 'I', score: 2 }
    ]
  },
  {
    id: 13,
    question: '你更容易：',
    dimension: 'EI',
    options: [
      { label: 'A. 主动开始对话', value: 'E', score: 2 },
      { label: 'B. 等待他人开启话题', value: 'I', score: 2 }
    ]
  },
  {
    id: 14,
    question: '在课堂或会议中，你：',
    dimension: 'EI',
    options: [
      { label: 'A. 经常举手发言', value: 'E', score: 2 },
      { label: 'B. 更多时候倾听和记录', value: 'I', score: 2 }
    ]
  },
  {
    id: 15,
    question: '你觉得孤独是：',
    dimension: 'EI',
    options: [
      { label: 'A. 不舒服的，尽量避免', value: 'E', score: 2 },
      { label: 'B. 有时享受的状态', value: 'I', score: 2 }
    ]
  },

  // S/N 感觉/直觉 (问题 16-30)
  {
    id: 16,
    question: '你更关注：',
    dimension: 'SN',
    options: [
      { label: 'A. 具体的事实和细节', value: 'S', score: 2 },
      { label: 'B. 整体模式和可能性', value: 'N', score: 2 }
    ]
  },
  {
    id: 17,
    question: '学习新技能时，你倾向于：',
    dimension: 'SN',
    options: [
      { label: 'A. 按部就班地跟随步骤', value: 'S', score: 2 },
      { label: 'B. 理解原理后自己摸索', value: 'N', score: 2 }
    ]
  },
  {
    id: 18,
    question: '你更信任：',
    dimension: 'SN',
    options: [
      { label: 'A. 亲身经验和实际证据', value: 'S', score: 2 },
      { label: 'B. 直觉和预感', value: 'N', score: 2 }
    ]
  },
  {
    id: 19,
    question: '描述一件事时，你会：',
    dimension: 'SN',
    options: [
      { label: 'A. 详细描述具体细节', value: 'S', score: 2 },
      { label: 'B. 概括主要印象和感受', value: 'N', score: 2 }
    ]
  },
  {
    id: 20,
    question: '你更喜欢：',
    dimension: 'SN',
    options: [
      { label: 'A. 实用的、已被证实有效的方法', value: 'S', score: 2 },
      { label: 'B. 创新的、未尝试过的方法', value: 'N', score: 2 }
    ]
  },
  {
    id: 21,
    question: '阅读时，你倾向于：',
    dimension: 'SN',
    options: [
      { label: 'A. 关注文字本身的意思', value: 'S', score: 2 },
      { label: 'B. 思考字里行间的隐含意义', value: 'N', score: 2 }
    ]
  },
  {
    id: 22,
    question: '你认为自己是：',
    dimension: 'SN',
    options: [
      { label: 'A. 脚踏实地的现实主义者', value: 'S', score: 2 },
      { label: 'B. 富有想象力的理想主义者', value: 'N', score: 2 }
    ]
  },
  {
    id: 23,
    question: '做事时，你更关注：',
    dimension: 'SN',
    options: [
      { label: 'A. 现在和当下', value: 'S', score: 2 },
      { label: 'B. 未来和可能性', value: 'N', score: 2 }
    ]
  },
  {
    id: 24,
    question: '你更容易注意到：',
    dimension: 'SN',
    options: [
      { label: 'A. 具体的事物和变化', value: 'S', score: 2 },
      { label: 'B. 抽象的模式和联系', value: 'N', score: 2 }
    ]
  },
  {
    id: 25,
    question: '你喜欢的故事类型：',
    dimension: 'SN',
    options: [
      { label: 'A. 基于真实事件的', value: 'S', score: 2 },
      { label: 'B. 富有想象力的奇幻故事', value: 'N', score: 2 }
    ]
  },
  {
    id: 26,
    question: '解决问题时，你：',
    dimension: 'SN',
    options: [
      { label: 'A. 使用已知有效的方法', value: 'S', score: 2 },
      { label: 'B. 寻找新颖独特的方案', value: 'N', score: 2 }
    ]
  },
  {
    id: 27,
    question: '你更看重：',
    dimension: 'SN',
    options: [
      { label: 'A. 常识和实用性', value: 'S', score: 2 },
      { label: 'B. 创意和独特性', value: 'N', score: 2 }
    ]
  },
  {
    id: 28,
    question: '在对话中，你更喜欢谈论：',
    dimension: 'SN',
    options: [
      { label: 'A. 实际发生的事情', value: 'S', score: 2 },
      { label: 'B. 理论和抽象概念', value: 'N', score: 2 }
    ]
  },
  {
    id: 29,
    question: '你认为比喻和象征：',
    dimension: 'SN',
    options: [
      { label: 'A. 有时让人困惑，不够直接', value: 'S', score: 2 },
      { label: 'B. 很有趣，能传达深层含义', value: 'N', score: 2 }
    ]
  },
  {
    id: 30,
    question: '工作中，你更重视：',
    dimension: 'SN',
    options: [
      { label: 'A. 准确性和精确度', value: 'S', score: 2 },
      { label: 'B. 创新性和原创性', value: 'N', score: 2 }
    ]
  },

  // T/F 思考/情感 (问题 31-45)
  {
    id: 31,
    question: '做决定时，你更依靠：',
    dimension: 'TF',
    options: [
      { label: 'A. 逻辑分析和客观事实', value: 'T', score: 2 },
      { label: 'B. 个人价值观和他人感受', value: 'F', score: 2 }
    ]
  },
  {
    id: 32,
    question: '你更看重：',
    dimension: 'TF',
    options: [
      { label: 'A. 公平和正义', value: 'T', score: 2 },
      { label: 'B. 和谐和同情', value: 'F', score: 2 }
    ]
  },
  {
    id: 33,
    question: '朋友向你倾诉烦恼时，你会：',
    dimension: 'TF',
    options: [
      { label: 'A. 分析问题并提供解决方案', value: 'T', score: 2 },
      { label: 'B. 倾听理解并给予情感支持', value: 'F', score: 2 }
    ]
  },
  {
    id: 34,
    question: '你认为更重要的是：',
    dimension: 'TF',
    options: [
      { label: 'A. 说实话，即使可能伤人', value: 'T', score: 2 },
      { label: 'B. 照顾他人感受，委婉表达', value: 'F', score: 2 }
    ]
  },
  {
    id: 35,
    question: '评价一个想法时，你首先考虑：',
    dimension: 'TF',
    options: [
      { label: 'A. 是否合理有效', value: 'T', score: 2 },
      { label: 'B. 对相关人员的影响', value: 'F', score: 2 }
    ]
  },
  {
    id: 36,
    question: '你更容易被说服通过：',
    dimension: 'TF',
    options: [
      { label: 'A. 逻辑论证和数据', value: 'T', score: 2 },
      { label: 'B. 情感诉求和个人故事', value: 'F', score: 2 }
    ]
  },
  {
    id: 37,
    question: '在冲突中，你倾向于：',
    dimension: 'TF',
    options: [
      { label: 'A. 就事论事，解决问题', value: 'T', score: 2 },
      { label: 'B. 考虑所有人的感受', value: 'F', score: 2 }
    ]
  },
  {
    id: 38,
    question: '你认为自己是：',
    dimension: 'TF',
    options: [
      { label: 'A. 理性客观的', value: 'T', score: 2 },
      { label: 'B. 富有同情心的', value: 'F', score: 2 }
    ]
  },
  {
    id: 39,
    question: '批评别人时，你会：',
    dimension: 'TF',
    options: [
      { label: 'A. 直接指出问题所在', value: 'T', score: 2 },
      { label: 'B. 委婉地表达关切', value: 'F', score: 2 }
    ]
  },
  {
    id: 40,
    question: '你更欣赏：',
    dimension: 'TF',
    options: [
      { label: 'A. 能力和成就', value: 'T', score: 2 },
      { label: 'B. 善良和热情', value: 'F', score: 2 }
    ]
  },
  {
    id: 41,
    question: '做选择时，你问自己：',
    dimension: 'TF',
    options: [
      { label: 'A. "这样做合理吗?"', value: 'T', score: 2 },
      { label: 'B. "这样做对吗?"', value: 'F', score: 2 }
    ]
  },
  {
    id: 42,
    question: '你认为规则应该：',
    dimension: 'TF',
    options: [
      { label: 'A. 一视同仁地执行', value: 'T', score: 2 },
      { label: 'B. 根据具体情况灵活调整', value: 'F', score: 2 }
    ]
  },
  {
    id: 43,
    question: '被误解时，你：',
    dimension: 'TF',
    options: [
      { label: 'A. 用事实和逻辑解释清楚', value: 'T', score: 2 },
      { label: 'B. 感到受伤，希望被理解', value: 'F', score: 2 }
    ]
  },
  {
    id: 44,
    question: '你更容易：',
    dimension: 'TF',
    options: [
      { label: 'A. 保持冷静客观', value: 'T', score: 2 },
      { label: 'B. 与他人产生情感共鸣', value: 'F', score: 2 }
    ]
  },
  {
    id: 45,
    question: '你认为好的领导应该：',
    dimension: 'TF',
    options: [
      { label: 'A. 果断高效，追求结果', value: 'T', score: 2 },
      { label: 'B. 关心团队，激励人心', value: 'F', score: 2 }
    ]
  },

  // J/P 判断/知觉 (问题 46-60)
  {
    id: 46,
    question: '你更喜欢：',
    dimension: 'JP',
    options: [
      { label: 'A. 事先计划好一切', value: 'J', score: 2 },
      { label: 'B. 保持灵活，随机应变', value: 'P', score: 2 }
    ]
  },
  {
    id: 47,
    question: '你的工作空间通常是：',
    dimension: 'JP',
    options: [
      { label: 'A. 整洁有序的', value: 'J', score: 2 },
      { label: 'B. 自由随意的', value: 'P', score: 2 }
    ]
  },
  {
    id: 48,
    question: '面对截止日期，你会：',
    dimension: 'JP',
    options: [
      { label: 'A. 提前完成任务', value: 'J', score: 2 },
      { label: 'B. 在最后时刻完成', value: 'P', score: 2 }
    ]
  },
  {
    id: 49,
    question: '旅行时，你倾向于：',
    dimension: 'JP',
    options: [
      { label: 'A. 详细规划行程', value: 'J', score: 2 },
      { label: 'B. 随心所欲探索', value: 'P', score: 2 }
    ]
  },
  {
    id: 50,
    question: '你更喜欢：',
    dimension: 'JP',
    options: [
      { label: 'A. 有明确结构的生活', value: 'J', score: 2 },
      { label: 'B. 开放自由的生活', value: 'P', score: 2 }
    ]
  },
  {
    id: 51,
    question: '做决定时，你：',
    dimension: 'JP',
    options: [
      { label: 'A. 喜欢快速决定并执行', value: 'J', score: 2 },
      { label: 'B. 保持选项开放，慢慢考虑', value: 'P', score: 2 }
    ]
  },
  {
    id: 52,
    question: '你认为最好的方式是：',
    dimension: 'JP',
    options: [
      { label: 'A. 先完成工作再玩', value: 'J', score: 2 },
      { label: 'B. 工作和玩乐穿插进行', value: 'P', score: 2 }
    ]
  },
  {
    id: 53,
    question: '你的日程表：',
    dimension: 'JP',
    options: [
      { label: 'A. 详细且严格遵守', value: 'J', score: 2 },
      { label: 'B. 灵活且经常调整', value: 'P', score: 2 }
    ]
  },
  {
    id: 54,
    question: '处理任务时，你：',
    dimension: 'JP',
    options: [
      { label: 'A. 按计划一步步完成', value: 'J', score: 2 },
      { label: 'B. 根据心情和灵感进行', value: 'P', score: 2 }
    ]
  },
  {
    id: 55,
    question: '你觉得压力来自：',
    dimension: 'JP',
    options: [
      { label: 'A. 事情没有按计划进行', value: 'J', score: 2 },
      { label: 'B. 过多的规则和限制', value: 'P', score: 2 }
    ]
  },
  {
    id: 56,
    question: '购物时，你：',
    dimension: 'JP',
    options: [
      { label: 'A. 列好清单，按需购买', value: 'J', score: 2 },
      { label: 'B. 随意逛逛，看到喜欢就买', value: 'P', score: 2 }
    ]
  },
  {
    id: 57,
    question: '你更喜欢：',
    dimension: 'JP',
    options: [
      { label: 'A. 有确定的答案和结论', value: 'J', score: 2 },
      { label: 'B. 保持探索和开放的心态', value: 'P', score: 2 }
    ]
  },
  {
    id: 58,
    question: '你的生活方式：',
    dimension: 'JP',
    options: [
      { label: 'A. 有规律，按部就班', value: 'J', score: 2 },
      { label: 'B. 多变，充满惊喜', value: 'P', score: 2 }
    ]
  },
  {
    id: 59,
    question: '项目结束时，你：',
    dimension: 'JP',
    options: [
      { label: 'A. 感到如释重负', value: 'J', score: 2 },
      { label: 'B. 有些失落', value: 'P', score: 2 }
    ]
  },
  {
    id: 60,
    question: '你认为最佳状态是：',
    dimension: 'JP',
    options: [
      { label: 'A. 一切井井有条', value: 'J', score: 2 },
      { label: 'B. 充满各种可能', value: 'P', score: 2 }
    ]
  }
]

// 测试列表配置
export const testList = [
  {
    id: 'mbti',
    name: 'MBTI人格测试',
    description: '探索你的16型人格,了解真实的自己',
    icon: '🧠',
    color: 'linear-gradient(135deg, #a855f7, #3b82f6)',
    questionCount: 60,
    estimatedTime: '10-15分钟',
    enabled: true
  }
  // 未来可以添加更多测试
  // {
  //   id: 'bigfive',
  //   name: '大五人格测试',
  //   description: '从五个维度全面了解你的性格特质',
  //   icon: '⭐',
  //   color: 'linear-gradient(135deg, #ec4899, #f59e0b)',
  //   questionCount: 50,
  //   estimatedTime: '8-12分钟',
  //   enabled: false
  // }
]
