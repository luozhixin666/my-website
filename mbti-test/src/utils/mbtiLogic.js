// MBTI测试逻辑和结果计算

/**
 * 计算MBTI类型
 * @param {Object} answers - 用户的答案对象 {questionId: selectedValue}
 * @returns {string} - MBTI类型字符串,如 "INFJ"
 */
export function calculateMBTIType(answers) {
  const scores = {
    E: 0, I: 0,  // 外向/内向
    S: 0, N: 0,  // 感觉/直觉
    T: 0, F: 0,  // 思考/情感
    J: 0, P: 0   // 判断/知觉
  }

  // 统计每个维度的得分
  Object.values(answers).forEach(answer => {
    if (answer && scores.hasOwnProperty(answer)) {
      scores[answer] += 2  // 每个回答得2分
    }
  })

  // 确定每个维度的倾向
  const type = {
    EI: scores.E >= scores.I ? 'E' : 'I',
    SN: scores.S >= scores.N ? 'S' : 'N',
    TF: scores.T >= scores.F ? 'T' : 'F',
    JP: scores.J >= scores.P ? 'J' : 'P'
  }

  return type.EI + type.SN + type.TF + type.JP
}

/**
 * 计算A/T倾向 (Assertive自信型 vs Turbulent敏感型)
 * 基于答题的一致性和倾向强度
 * @param {Object} answers - 用户的答案
 * @returns {string} - "A" 或 "T"
 */
export function calculateIdentity(answers) {
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  }

  Object.values(answers).forEach(answer => {
    if (answer && scores.hasOwnProperty(answer)) {
      scores[answer] += 2
    }
  })

  // 计算每个维度的倾向强度
  const dimensions = [
    Math.abs(scores.E - scores.I),
    Math.abs(scores.S - scores.N),
    Math.abs(scores.T - scores.F),
    Math.abs(scores.J - scores.P)
  ]

  // 平均倾向强度
  const avgStrength = dimensions.reduce((a, b) => a + b, 0) / dimensions.length
  const maxScore = 30  // 每个维度最大分数差
  const strengthRatio = avgStrength / maxScore

  // 倾向强度越高,越接近Assertive (A)
  // 倾向强度越低(选择更犹豫),越接近Turbulent (T)
  return strengthRatio > 0.35 ? 'A' : 'T'
}

/**
 * 获取完整的MBTI类型(包含A/T)
 * @param {Object} answers - 用户的答案
 * @returns {string} - 如 "INFJ-T"
 */
export function getFullMBTIType(answers) {
  const baseType = calculateMBTIType(answers)
  const identity = calculateIdentity(answers)
  return `${baseType}-${identity}`
}

/**
 * 计算每个维度的百分比
 * @param {Object} answers - 用户的答案
 * @returns {Object} - 各维度的百分比
 */
export function calculateDimensionPercentages(answers) {
  const scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  }

  Object.values(answers).forEach(answer => {
    if (answer && scores.hasOwnProperty(answer)) {
      scores[answer] += 2
    }
  })

  const total = {
    EI: scores.E + scores.I || 1,
    SN: scores.S + scores.N || 1,
    TF: scores.T + scores.F || 1,
    JP: scores.J + scores.P || 1
  }

  return {
    E: Math.round((scores.E / total.EI) * 100),
    I: Math.round((scores.I / total.EI) * 100),
    S: Math.round((scores.S / total.SN) * 100),
    N: Math.round((scores.N / total.SN) * 100),
    T: Math.round((scores.T / total.TF) * 100),
    F: Math.round((scores.F / total.TF) * 100),
    J: Math.round((scores.J / total.JP) * 100),
    P: Math.round((scores.P / total.JP) * 100)
  }
}

/**
 * 验证答题完整性
 * @param {Object} answers - 用户的答案
 * @param {number} totalQuestions - 总题数
 * @returns {boolean} - 是否完成所有题目
 */
export function validateAnswers(answers, totalQuestions) {
  return Object.keys(answers).length === totalQuestions
}
