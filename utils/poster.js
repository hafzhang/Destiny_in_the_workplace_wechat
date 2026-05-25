// utils/poster.js - Canvas 分享海报生成

/**
 * 生成分享海报
 * @param {Object} component - 页面 this 上下文
 * @param {Object} role - 角色对象
 */
function generatePoster(component, role) {
  var query = wx.createSelectorQuery()
  query.select('#posterCanvas')
    .fields({ node: true, size: true })
    .exec(function (res) {
      if (!res[0]) {
        wx.showToast({ title: '海报生成失败', icon: 'none' })
        return
      }

      var canvas = res[0].node
      var ctx = canvas.getContext('2d')
      var dpr = wx.getWindowInfo().pixelRatio || 2
      canvas.width = 750 * dpr
      canvas.height = 1334 * dpr
      ctx.scale(dpr, dpr)

      // 背景渐变
      var gradient = ctx.createLinearGradient(0, 0, 0, 1334)
      gradient.addColorStop(0, '#16213e')
      gradient.addColorStop(0.5, '#1a1a2e')
      gradient.addColorStop(1, '#0f3460')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 750, 1334)

      // 顶部装饰线
      ctx.strokeStyle = '#e2b968'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(100, 80)
      ctx.lineTo(650, 80)
      ctx.stroke()

      // 角色名
      ctx.fillStyle = '#e2b968'
      ctx.font = 'bold 56px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText(role.name || '', 375, 180)

      // 角色判词标题
      ctx.fillStyle = '#ffffff'
      ctx.font = '32px Georgia, serif'
      ctx.fillText(role.title || '', 375, 240)

      // 分割线
      ctx.strokeStyle = 'rgba(226, 185, 104, 0.3)'
      ctx.beginPath()
      ctx.moveTo(100, 280)
      ctx.lineTo(650, 280)
      ctx.stroke()

      // 角色判词（节选，最多3行）
      ctx.fillStyle = '#cccccc'
      ctx.font = '28px sans-serif'
      ctx.textAlign = 'left'
      var verdict = role.verdict || ''
      var maxWidth = 550
      var lines = wrapText(ctx, verdict, maxWidth)
      var maxLines = Math.min(lines.length, 3)
      for (var i = 0; i < maxLines; i++) {
        ctx.fillText(lines[i], 100, 340 + i * 44)
      }

      // 能力概览区域
      var abilities = role.abilities || {}
      var abilityNames = ['策略', '执行', '沟通', '创意', '适应', '抗压']
      var abilityKeys = ['strategy', 'execution', 'communication', 'creativity', 'adaptability', 'stress']
      var startY = 560
      ctx.fillStyle = '#e2b968'
      ctx.font = 'bold 30px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('— 能力概览 —', 375, startY)

      for (var i = 0; i < abilityKeys.length; i++) {
        var y = startY + 60 + i * 50
        var val = abilities[abilityKeys[i]] || 0

        // 标签
        ctx.fillStyle = '#8e8e93'
        ctx.font = '26px sans-serif'
        ctx.textAlign = 'right'
        ctx.fillText(abilityNames[i], 180, y)

        // 进度条背景
        ctx.fillStyle = 'rgba(255,255,255,0.1)'
        roundRect(ctx, 200, y - 18, 400, 20, 10)
        ctx.fill()

        // 进度条填充
        var progressColor = role.color || '#e2b968'
        ctx.fillStyle = progressColor
        var barWidth = Math.max(20, (val / 100) * 400)
        roundRect(ctx, 200, y - 18, barWidth, 20, 10)
        ctx.fill()

        // 数值
        ctx.fillStyle = '#ffffff'
        ctx.font = '22px sans-serif'
        ctx.textAlign = 'left'
        ctx.fillText(val + '', 620, y)
      }

      // 底部分割线
      ctx.strokeStyle = 'rgba(226, 185, 104, 0.3)'
      ctx.beginPath()
      ctx.moveTo(100, 1020)
      ctx.lineTo(650, 1020)
      ctx.stroke()

      // 底部标语
      ctx.fillStyle = '#e2b968'
      ctx.font = 'bold 36px Georgia, serif'
      ctx.textAlign = 'center'
      ctx.fillText('测测你的职场天命角色', 375, 1100)

      // 小程序码占位
      ctx.strokeStyle = 'rgba(255,255,255,0.3)'
      ctx.lineWidth = 1
      ctx.strokeRect(530, 1160, 160, 160)
      ctx.fillStyle = 'rgba(255,255,255,0.1)'
      ctx.fillRect(530, 1160, 160, 160)
      ctx.fillStyle = '#8e8e93'
      ctx.font = '22px sans-serif'
      ctx.fillText('小程序码', 610, 1250)

      // 底部装饰线
      ctx.strokeStyle = '#e2b968'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(100, 1350)
      ctx.lineTo(650, 1350)
      ctx.stroke()

      // 导出图片
      setTimeout(function () {
        wx.canvasToTempFilePath({
          canvas: canvas,
          success: function (res) {
            wx.saveImageToPhotosAlbum({
              filePath: res.tempFilePath,
              success: function () {
                wx.showToast({ title: '海报已保存到相册', icon: 'success' })
              },
              fail: function () {
                wx.showModal({
                  title: '保存失败',
                  content: '请在设置中开启相册权限',
                  confirmText: '去设置',
                  success: function (modalRes) {
                    if (modalRes.confirm) {
                      wx.openSetting()
                    }
                  }
                })
              }
            })
          },
          fail: function () {
            wx.showToast({ title: '海报生成失败', icon: 'none' })
          }
        })
      }, 300)
    })
}

/**
 * 文字自动换行
 */
function wrapText(ctx, text, maxWidth) {
  var lines = []
  var line = ''
  for (var i = 0; i < text.length; i++) {
    var testLine = line + text[i]
    var metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && line.length > 0) {
      lines.push(line)
      line = text[i]
    } else {
      line = testLine
    }
  }
  if (line) lines.push(line)
  return lines
}

/**
 * 圆角矩形
 */
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

module.exports = {
  generatePoster: generatePoster
}