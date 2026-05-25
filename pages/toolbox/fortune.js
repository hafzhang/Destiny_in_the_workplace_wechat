var fortuneUtils = require('../../utils/fortune.js')

Page({
  data: {
    drawn: false,
    alreadyDrawn: false,
    fortune: null,
    shaking: false,
    levelColor: '#2980b9'
  },

  onLoad: function() {
    var result = fortuneUtils.drawFortune()
    if (result.alreadyDrawn) {
      var colors = { '上上签': '#e2b968', '上签': '#27ae60', '中签': '#2980b9', '下签': '#e67e22', '下下签': '#e94560' }
      this.setData({
        drawn: true,
        alreadyDrawn: true,
        fortune: result.fortune,
        levelColor: colors[result.fortune.level] || '#2980b9'
      })
    }
  },

  shakeAndDraw: function() {
    if (this.data.shaking) return
    var self = this
    this.setData({ shaking: true })
    setTimeout(function() {
      var result = fortuneUtils.drawFortune()
      var colors = { '上上签': '#e2b968', '上签': '#27ae60', '中签': '#2980b9', '下签': '#e67e22', '下下签': '#e94560' }
      self.setData({
        shaking: false,
        drawn: true,
        fortune: result.fortune,
        levelColor: colors[result.fortune.level] || '#2980b9'
      })
    }, 1500)
  },

  onShareAppMessage: function() {
    var level = this.data.fortune ? this.data.fortune.level : '天命签文'
    return { title: '我抽到了' + level + '，快来试试你的运势！', path: '/pages/index/index' }
  }
})
