var almanacUtils = require('../../utils/almanac.js')
var random = require('../../utils/random.js')

Page({
  data: { todayRating: 0 },

  onLoad: function() {
    var today = random.formatDate(new Date())
    var almanac = almanacUtils.getAlmanac(today)
    this.setData({ todayRating: almanac.rating || 0 })
  },

  goToPage: function(e) {
    wx.navigateTo({ url: e.currentTarget.dataset.url })
  }
})
