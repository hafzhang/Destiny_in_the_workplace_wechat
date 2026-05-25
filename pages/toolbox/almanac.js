var almanacUtils = require('../../utils/almanac.js')
var random = require('../../utils/random.js')

Page({
  data: { dateText: '', goodItems: [], badItems: [], clash: '', wisdom: '', rating: 0 },

  onLoad: function() {
    var today = random.formatDate(new Date())
    var almanac = almanacUtils.getAlmanac(today)
    var parts = today.split('-')
    var dateText = parts[0] + '年' + parseInt(parts[1]) + '月' + parseInt(parts[2]) + '日'
    this.setData({
      dateText: dateText,
      goodItems: almanac.good,
      badItems: almanac.bad,
      clash: almanac.clash,
      wisdom: almanac.wisdom,
      rating: almanac.rating
    })
  }
})
