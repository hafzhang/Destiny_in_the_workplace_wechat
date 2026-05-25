// pages/result/index.js - 测评结果页
var rolesData = require('../../data/roles.js')
var radarChart = require('../../utils/radarChart.js')
var poster = require('../../utils/poster.js')

Page({
  data: { role: null, result: null },

  onLoad: function () {
    var result = null
    try { result = wx.getStorageSync('assessmentResult') } catch (e) { }
    if (!result || !result.role) {
      wx.redirectTo({ url: '/pages/index/index' })
      return
    }
    var role = rolesData.getRoleById(result.role)
    this.setData({ role: role, result: result })
  },

  onReady: function () {
    if (this.data.role) {
      radarChart.drawRadarChart('radarCanvas', this, this.data.role.abilities, this.data.role.color || '#e2b968')
    }
  },

  viewDetail: function () {
    wx.navigateTo({ url: '/pages/result/detail?roleId=' + this.data.result.role })
  },

  reAssess: function () {
    wx.navigateTo({ url: '/pages/assessment/index' })
  },

  generatePoster: function () {
    if (this.data.role) poster.generatePoster(this, this.data.role)
  },

  onShareAppMessage: function () {
    var name = this.data.role ? this.data.role.name : '职场天命'
    return {
      title: '我的职场天命是「' + name + '」，快来测测你的！',
      path: '/pages/index/index'
    }
  }
})
