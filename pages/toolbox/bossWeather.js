// pages/toolbox/bossWeather.js - 老板心情气象台
var bossWeatherData = require('../../data/bossWeather.js')
var bossWeatherUtil = require('../../utils/bossWeather.js')
var storage = require('../../utils/storage.js')

Page({
  data: {
    constellations: bossWeatherData.constellations,
    zodiacs: bossWeatherData.zodiacs,
    mbtis: bossWeatherData.mbtis,
    constellationIndex: -1,
    zodiacIndex: -1,
    mbtiIndex: -1,
    bossInfo: {
      zodiac: '',
      constellation: '',
      mbti: ''
    },
    showForecast: false,
    forecast: null
  },

  onLoad: function () {
    // 从 Storage 读取上次保存的老板信息
    var savedBossInfo = storage.get('bossInfo')
    if (savedBossInfo && savedBossInfo.zodiac) {
      var constellationIdx = this.data.constellations.indexOf(savedBossInfo.constellation)
      var zodiacIdx = this.data.zodiacs.indexOf(savedBossInfo.zodiac)
      var mbtiIdx = this.data.mbtis.indexOf(savedBossInfo.mbti)

      this.setData({
        bossInfo: savedBossInfo,
        constellationIndex: constellationIdx >= 0 ? constellationIdx : -1,
        zodiacIndex: zodiacIdx >= 0 ? zodiacIdx : -1,
        mbtiIndex: mbtiIdx >= 0 ? mbtiIdx : -1
      })
    }
  },

  // 星座选择
  onConstellationChange: function (e) {
    var idx = e.detail.value
    this.setData({
      constellationIndex: idx,
      'bossInfo.constellation': this.data.constellations[idx]
    })
  },

  // 生肖选择
  onZodiacChange: function (e) {
    var idx = e.detail.value
    this.setData({
      zodiacIndex: idx,
      'bossInfo.zodiac': this.data.zodiacs[idx]
    })
  },

  // MBTI选择
  onMbtiChange: function (e) {
    var idx = e.detail.value
    this.setData({
      mbtiIndex: idx,
      'bossInfo.mbti': this.data.mbtis[idx]
    })
  },

  // 查看今日预报
  getForecast: function () {
    var bossInfo = this.data.bossInfo

    // 校验三个字段是否都已选择
    if (!bossInfo.constellation) {
      wx.showToast({ title: '请选择老板星座', icon: 'none' })
      return
    }
    if (!bossInfo.zodiac) {
      wx.showToast({ title: '请选择老板生肖', icon: 'none' })
      return
    }
    if (!bossInfo.mbti) {
      wx.showToast({ title: '请选择老板MBTI', icon: 'none' })
      return
    }

    // 保存老板信息到 Storage
    storage.set('bossInfo', bossInfo)

    // 生成天气预报
    var forecast = bossWeatherUtil.getBossWeather(bossInfo)

    // 生成星星数组
    var stars = []
    for (var i = 0; i < 5; i++) {
      stars.push(i < forecast.moodLevel ? 'filled' : 'empty')
    }
    forecast.stars = stars

    this.setData({
      showForecast: true,
      forecast: forecast
    })
  },

  // 修改老板信息，回到表单
  editBossInfo: function () {
    this.setData({
      showForecast: false
    })
  },

  // 重新预测
  refetchForecast: function () {
    var bossInfo = this.data.bossInfo
    var forecast = bossWeatherUtil.getBossWeather(bossInfo)

    var stars = []
    for (var i = 0; i < 5; i++) {
      stars.push(i < forecast.moodLevel ? 'filled' : 'empty')
    }
    forecast.stars = stars

    this.setData({
      forecast: forecast
    })
  }
})
