// utils/radarChart.js - 雷达图绘制工具

/**
 * 绘制六边形雷达图
 * @param {string} canvasId - canvas 元素的 id
 * @param {Object} page - 页面 this 上下文（用于 SelectorQuery.in）
 * @param {Object} abilities - 能力值对象 { strategy, execution, communication, creativity, adaptability, stress }
 * @param {string} color - 主色调，如 '#e2b968'
 */
function drawRadarChart(canvasId, page, abilities, color) {
  var query = wx.createSelectorQuery().in(page)
  query.select('#' + canvasId).fields({ node: true, size: true }).exec(function (res) {
    if (!res || !res[0]) return
    var canvas = res[0].node
    var ctx = canvas.getContext('2d')
    var dpr = wx.getWindowInfo().pixelRatio || 2
    var w = 650, h = 500
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    var centerX = w / 2
    var centerY = h / 2
    var radius = 160
    var labels = ['策略', '执行', '沟通', '创意', '适应', '抗压']
    var keys = ['strategy', 'execution', 'communication', 'creativity', 'adaptability', 'stress']
    var sides = 6

    // 清空画布
    ctx.clearRect(0, 0, w, h)

    // 绘制3层网格
    for (var layer = 1; layer <= 3; layer++) {
      var r = radius * layer / 3
      ctx.beginPath()
      for (var i = 0; i <= sides; i++) {
        var angle = (Math.PI * 2 / sides) * i - Math.PI / 2
        var x = centerX + r * Math.cos(angle)
        var y = centerY + r * Math.sin(angle)
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // 绘制轴线
    for (var i = 0; i < sides; i++) {
      var angle = (Math.PI * 2 / sides) * i - Math.PI / 2
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(
        centerX + radius * Math.cos(angle),
        centerY + radius * Math.sin(angle)
      )
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'
      ctx.lineWidth = 1
      ctx.stroke()
    }

    // 绘制数据多边形
    ctx.beginPath()
    for (var i = 0; i <= sides; i++) {
      var idx = i % sides
      var val = (abilities[keys[idx]] || 0) / 100
      var angle = (Math.PI * 2 / sides) * i - Math.PI / 2
      var x = centerX + radius * val * Math.cos(angle)
      var y = centerY + radius * val * Math.sin(angle)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()

    // 填充半透明区域
    ctx.fillStyle = color + '40'
    ctx.fill()

    // 描边
    ctx.strokeStyle = color
    ctx.lineWidth = 2
    ctx.stroke()

    // 绘制数据点
    for (var i = 0; i < sides; i++) {
      var val = (abilities[keys[i]] || 0) / 100
      var angle = (Math.PI * 2 / sides) * i - Math.PI / 2
      var x = centerX + radius * val * Math.cos(angle)
      var y = centerY + radius * val * Math.sin(angle)

      // 外圈光晕
      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fillStyle = color + '30'
      ctx.fill()

      // 内圈实心点
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
    }

    // 绘制标签和数值
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (var i = 0; i < sides; i++) {
      var angle = (Math.PI * 2 / sides) * i - Math.PI / 2
      var labelX = centerX + (radius + 36) * Math.cos(angle)
      var labelY = centerY + (radius + 36) * Math.sin(angle)

      // 标签名
      ctx.fillStyle = '#ffffff'
      ctx.font = '22px sans-serif'
      ctx.fillText(labels[i], labelX, labelY - 10)

      // 数值
      var val = abilities[keys[i]] || 0
      ctx.fillStyle = color
      ctx.font = '18px sans-serif'
      ctx.fillText(val + '', labelX, labelY + 12)
    }
  })
}

module.exports = {
  drawRadarChart: drawRadarChart
}
