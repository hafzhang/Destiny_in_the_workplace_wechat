// pages/result/detail.js - 角色详情页
var rolesData = require('../../data/roles.js')
var radarChart = require('../../utils/radarChart.js')

Page({
  data: {
    role: null,
    abilityList: []
  },

  onLoad: function (options) {
    if (!options.roleId) {
      this.setData({ role: null })
      return
    }
    var role = rolesData.getRoleById(options.roleId)
    if (role) {
      // 构建能力列表用于进度条展示
      var abilityList = [
        { key: 'strategy', label: '策略', value: role.abilities.strategy || 0 },
        { key: 'execution', label: '执行', value: role.abilities.execution || 0 },
        { key: 'communication', label: '沟通', value: role.abilities.communication || 0 },
        { key: 'creativity', label: '创意', value: role.abilities.creativity || 0 },
        { key: 'adaptability', label: '适应', value: role.abilities.adaptability || 0 },
        { key: 'stress', label: '抗压', value: role.abilities.stress || 0 }
      ]
      this.setData({ role: role, abilityList: abilityList })
      wx.setNavigationBarTitle({ title: role.name })
    } else {
      this.setData({ role: null })
    }
  },

  onReady: function () {
    if (this.data.role) {
      radarChart.drawRadarChart('radarCanvas', this, this.data.role.abilities, this.data.role.color || '#e2b968')
    }
  },

  goBack: function () {
    wx.navigateBack()
  }
})
