// utils/almanac.js - 黄历生成逻辑

var almanacData = require('../data/almanac.js')
var random = require('./random.js')

/**
 * 获取今日黄历
 * @param {string} dateStr - 日期字符串 YYYY-MM-DD
 * @returns {Object} 黄历数据
 */
function getAlmanac(dateStr) {
  var seed = random.hashDate(dateStr)

  // 从宜忌池中抽取
  var goodCount = random.seededRandomInt(seed, 3, 5)
  var goodItems = random.pickNFromArray(almanacData.goodPool, seed, goodCount)

  var badSeed = seed + 999
  var badCount = random.seededRandomInt(badSeed, 2, 4)
  var badItems = random.pickNFromArray(almanacData.badPool, badSeed, badCount)

  // 冲煞提示
  var clashSeed = seed + 1234
  var clashIndex = clashSeed % almanacData.clashTemplates.length
  var clash = almanacData.clashTemplates[clashIndex]

  // 古人智慧
  var wisdomSeed = seed + 5678
  var wisdomIndex = wisdomSeed % almanacData.wisdoms.length
  var wisdom = almanacData.wisdoms[wisdomIndex]

  // 综合运势评级 (1-5)
  var ratingSeed = seed + 3456
  var rating = random.seededRandomInt(ratingSeed, 1, 5)

  return {
    date: dateStr,
    good: goodItems,
    bad: badItems,
    clash: clash,
    wisdom: wisdom,
    rating: rating
  }
}

module.exports = {
  getAlmanac: getAlmanac
}