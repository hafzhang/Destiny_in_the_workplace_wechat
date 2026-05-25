// utils/assessment.js - 测评计算逻辑

var roles = require('../data/roles.js').roles
var getRoleById = require('../data/roles.js').getRoleById
var questionsData = require('../data/questions.js')

/**
 * 获取打乱后的题目列表
 */
function getQuestions() {
  return questionsData.shuffleWithinDimension()
}

/**
 * 计算四维得分
 * 根据题目维度和选项统计 communication/execution/value/crisis 得分
 */
function calculateDimensionScores(answers, questions) {
  var dimensions = { communication: 0, execution: 0, value: 0, crisis: 0 }
  for (var i = 0; i < answers.length; i++) {
    var q = questions[i]
    if (q && q.dimension && answers[i] !== undefined && answers[i] !== null) {
      dimensions[q.dimension] += 1
    }
  }
  return dimensions
}

/**
 * 打破平局 - 按各维度得分倾向选择差异最大的角色
 */
function breakTie(answers, tiedRoles, questions) {
  // 计算每个并列角色在不同维度的得分差异
  var bestRole = tiedRoles[0][0]
  var bestVariance = -1

  for (var i = 0; i < tiedRoles.length; i++) {
    var roleId = tiedRoles[i][0]
    var role = getRoleById(roleId)
    if (!role) continue

    // 计算角色能力的方差（差异越大越有特色）
    var abilities = role.abilities
    var values = [
      abilities.strategy, abilities.execution, abilities.communication,
      abilities.creativity, abilities.adaptability, abilities.stress
    ]
    var mean = 0
    for (var j = 0; j < values.length; j++) mean += values[j]
    mean /= values.length

    var variance = 0
    for (var j = 0; j < values.length; j++) {
      variance += (values[j] - mean) * (values[j] - mean)
    }
    variance /= values.length

    if (variance > bestVariance) {
      bestVariance = variance
      bestRole = roleId
    }
  }
  return bestRole
}

/**
 * 提交测评 - 前端评分算法
 * @param {Array} answers - 答案数组，索引为题号，值为选项索引
 * @returns {Object} 测评结果
 */
function submitAssessment(answers) {
  var questions = questionsData.questions

  // 1. 初始化15个角色得分
  var scores = {}
  for (var i = 0; i < roles.length; i++) {
    scores[roles[i].roleId] = 0
  }

  // 2. 遍历答案，累加各角色得分
  for (var i = 0; i < answers.length; i++) {
    if (answers[i] === undefined || answers[i] === null) continue
    var question = questions[i]
    if (!question || !question.options[answers[i]]) continue

    var option = question.options[answers[i]]
    var optionScores = option.scores || {}
    for (var key in optionScores) {
      if (optionScores.hasOwnProperty(key)) {
        scores[key] = (scores[key] || 0) + optionScores[key]
      }
    }
  }

  // 3. 找出最高分
  var maxScore = -1
  for (var key in scores) {
    if (scores.hasOwnProperty(key) && scores[key] > maxScore) {
      maxScore = scores[key]
    }
  }

  // 4. 检查并列
  var tiedRoles = []
  for (var key in scores) {
    if (scores.hasOwnProperty(key) && scores[key] === maxScore) {
      tiedRoles.push([key, maxScore])
    }
  }

  // 5. 打破平局
  var matchedRole
  if (tiedRoles.length > 1) {
    matchedRole = breakTie(answers, tiedRoles, questions)
  } else {
    matchedRole = tiedRoles[0][0]
  }

  // 6. 构建结果
  var roleInfo = getRoleById(matchedRole)
  var result = {
    role: matchedRole,
    roleName: roleInfo ? roleInfo.name : matchedRole,
    scores: calculateDimensionScores(answers, questions),
    roleScores: scores,
    assessedAt: new Date().toISOString()
  }

  // 7. 保存到本地 Storage
  try {
    wx.setStorageSync('assessmentResult', result)
  } catch (e) {
    // Storage 写入失败，忽略
  }

  return result
}

module.exports = {
  getQuestions: getQuestions,
  submitAssessment: submitAssessment,
  getRoleById: getRoleById
}