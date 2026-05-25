// utils/storage.js - Storage 读写封装

var storage = {
  /**
   * 读取 Storage
   * @param {string} key - 键名
   * @param {*} defaultVal - 默认值
   */
  get: function(key, defaultVal) {
    try {
      var val = wx.getStorageSync(key)
      if (val === '' || val === undefined || val === null) {
        return defaultVal !== undefined ? defaultVal : null
      }
      return val
    } catch (e) {
      return defaultVal !== undefined ? defaultVal : null
    }
  },

  /**
   * 写入 Storage
   * @param {string} key - 键名
   * @param {*} val - 值
   */
  set: function(key, val) {
    try {
      wx.setStorageSync(key, val)
      return true
    } catch (e) {
      return false
    }
  },

  /**
   * 删除 Storage
   * @param {string} key - 键名
   */
  remove: function(key) {
    try {
      wx.removeStorageSync(key)
      return true
    } catch (e) {
      return false
    }
  }
}

module.exports = storage