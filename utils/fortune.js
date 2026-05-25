// utils/fortune.js - 签文抽取逻辑

var fortunes = require('../data/fortunes.js')
var storage = require('./storage.js')
var random = require('./random.js')

/**
 * 抽取签文
 * 1. 检查 Storage 是否今日已抽签
 * 2. 如果已抽过，返回已有结果
 * 3. 如果未抽过，按权重随机抽取并保存
 * @returns {Object} { fortune, alreadyDrawn }
 */
function drawFortune() {
  var today = random.formatDate(new Date())
  var record = storage.get('fortuneRecord')

  // 检查是否今日已抽签
  if (record && record.date === today) {
    return {
      fortune: record.fortune,
      alreadyDrawn: true
    }
  }

  // 未抽过，按权重随机抽取
  var seed = Date.now()
  var fortune = random.weightedRandomPick(fortunes, seed)

  // 保存到 Storage
  storage.set('fortuneRecord', {
    date: today,
    fortune: fortune
  })

  return {
    fortune: fortune,
    alreadyDrawn: false
  }
}

/**
 * 获取签文等级颜色
 * @param {string} level - 签文等级
 * @returns {string} 颜色值
 */
function getLevelColor(level) {
  var colors = {
    '上上签': '#e2b968',
    '上签': '#27ae60',
    '中签': '#2980b9',
    '下签': '#e67e22',
    '下下签': '#e94560'
  }
  return colors[level] || '#e2b968'
}

module.exports = {
  drawFortune: drawFortune,
  getLevelColor: getLevelColor
}
