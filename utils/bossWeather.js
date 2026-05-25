// utils/bossWeather.js - 老板心情气象台生成逻辑

var bossData = require('../data/bossWeather.js')
var random = require('./random.js')

/**
 * 获取老板心情预报
 * @param {Object} bossInfo - { zodiac, constellation, mbti }
 * @returns {Object} 心情预报数据
 */
function getBossWeather(bossInfo) {
  var today = random.formatDate(new Date())
  var dateSeed = random.hashDate(today)

  // 组合种子：日期 + 老板信息
  var zodiacHash = random.hashString(bossInfo.zodiac || '')
  var constellationHash = random.hashString(bossInfo.constellation || '')
  var mbtiHash = random.hashString(bossInfo.mbti || '')
  var combinedSeed = dateSeed + zodiacHash + constellationHash + mbtiHash

  // 获取特征权重
  var cWeight = bossData.constellationWeights[bossInfo.constellation] || { moodBase: 3, volatility: 3 }
  var zWeight = bossData.zodiacWeights[bossInfo.zodiac] || { moodBase: 3, volatility: 3 }
  var mWeight = bossData.mbtWeights ? bossData.mbtWeights[bossInfo.mbti] : bossData.mbtiWeights[bossInfo.mbti] || { moodBase: 3, volatility: 3 }

  // 计算基础心情（1-5）
  var avgMoodBase = (cWeight.moodBase + zWeight.moodBase + mWeight.moodBase) / 3
  var moodOffset = random.seededRandomInt(combinedSeed, -1, 1)
  var moodLevel = Math.max(1, Math.min(5, Math.round(avgMoodBase + moodOffset)))

  // 根据心情等级选择天气
  var weatherIndex
  if (moodLevel >= 4) {
    var goodWeathers = [0, 1, 7] // sunny, partly_cloudy, rainbow
    weatherIndex = goodWeathers[random.seededRandomInt(combinedSeed + 100, 0, goodWeathers.length - 1)]
  } else if (moodLevel === 3) {
    var neutralWeathers = [1, 2, 6] // partly_cloudy, cloudy, haze
    weatherIndex = neutralWeathers[random.seededRandomInt(combinedSeed + 100, 0, neutralWeathers.length - 1)]
  } else {
    var badWeathers = [3, 4, 5] // overcast, thunderstorm, storm
    weatherIndex = badWeathers[random.seededRandomInt(combinedSeed + 100, 0, badWeathers.length - 1)]
  }
  var weather = bossData.weatherTypes[weatherIndex]

  // 生成温度
  var tempBase = moodLevel * 6 + 6 // mood 1=12°C, mood 5=36°C
  var tempOffset = random.seededRandomInt(combinedSeed + 200, -3, 3)
  var temperature = (tempBase + tempOffset) + '°C'

  // 选择各类模板
  var suggestionIdx = random.seededRandomInt(combinedSeed + 300, 0, bossData.suggestionTemplates.length - 1)
  var avoidIdx = random.seededRandomInt(combinedSeed + 400, 0, bossData.avoidTemplates.length - 1)
  var forecastIdx = random.seededRandomInt(combinedSeed + 500, 0, bossData.forecastTemplates.length - 1)
  var tipIdx = random.seededRandomInt(combinedSeed + 600, 0, bossData.tipTemplates.length - 1)

  return {
    weather: weather,
    temperature: temperature,
    moodLevel: moodLevel,
    moodDescription: bossData.moodDescriptions[moodLevel] || '',
    suggestion: bossData.suggestionTemplates[suggestionIdx],
    avoid: bossData.avoidTemplates[avoidIdx],
    forecast: bossData.forecastTemplates[forecastIdx],
    tips: bossData.tipTemplates[tipIdx]
  }
}

module.exports = {
  getBossWeather: getBossWeather
}