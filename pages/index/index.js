// pages/index/index.js - 首页
var getRoleById = require('../../data/roles.js').getRoleById

Page({
  data: {
    hasResult: false,
    role: null
  },

  onLoad: function () {
    this._loadResult()
  },

  onShow: function () {
    // 每次显示时重新加载，以便测评完成后返回首页能刷新
    this._loadResult()
  },

  /**
   * 从 Storage 加载测评结果
   */
  _loadResult: function () {
    try {
      var result = wx.getStorageSync('assessmentResult')
      if (result && result.role) {
        var role = getRoleById(result.role)
        this.setData({
          hasResult: true,
          role: role
        })
      } else {
        this.setData({
          hasResult: false,
          role: null
        })
      }
    } catch (e) {
      this.setData({
        hasResult: false,
        role: null
      })
    }
  },

  /**
   * 开始天命测评
   */
  startAssessment: function () {
    wx.navigateTo({
      url: '/pages/assessment/index'
    })
  },

  /**
   * 查看角色详情
   */
  viewDetail: function (e) {
    var roleId = e.currentTarget.dataset.roleId
    wx.navigateTo({
      url: '/pages/result/detail?roleId=' + roleId
    })
  },

  /**
   * 跳转工具页面
   */
  goToTool: function (e) {
    var path = e.currentTarget.dataset.path
    wx.navigateTo({
      url: path
    })
  },

  /**
   * 分享
   */
  onShareAppMessage: function () {
    var hasResult = this.data.hasResult
    var role = this.data.role
    var title = hasResult
      ? '我的职场天命是「' + role.name + '」，快来测测你的！'
      : '测测你的职场天命角色'
    return {
      title: title,
      path: '/pages/index/index'
    }
  }
})
