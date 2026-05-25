// pages/ai/chat.js - 预设场景对线
var scenariosData = require('../../data/scenarios.js')
var rolesData = require('../../data/roles.js')

Page({
  data: {
    hasResult: false,
    roleId: '',
    roleName: '',
    scenarios: [],
    chatting: false,
    currentScenario: null,
    reply: null,
    messages: [],
    isTyping: false,
    chatComplete: false,
    scrollTarget: '',
    _dialogueQueue: [],
    _currentDialogueIndex: 0
  },

  onLoad: function () {
    var scenarios = scenariosData.scenarios
    // 读取测评结果
    var result = null
    try {
      result = wx.getStorageSync('assessmentResult')
    } catch (e) {}

    var hasResult = !!(result && result.role)
    var roleInfo = hasResult ? rolesData.getRoleById(result.role) : null

    this.setData({
      scenarios: scenarios,
      hasResult: hasResult,
      roleId: hasResult ? result.role : '',
      roleName: hasResult && roleInfo ? roleInfo.name : ''
    })
  },

  goToAssessment: function () {
    wx.navigateTo({ url: '/pages/assessment/index' })
  },

  selectScenario: function (e) {
    var id = e.currentTarget.dataset.id
    var title = e.currentTarget.dataset.title
    var desc = e.currentTarget.dataset.desc

    // 获取预设回复
    var reply = scenariosData.getPresetReply(id, this.data.roleId)

    this.setData({
      chatting: true,
      currentScenario: { id: id, title: title, description: desc },
      reply: reply,
      messages: [],
      chatComplete: false,
      _dialogueQueue: [],
      _currentDialogueIndex: 0
    })

    // 开始对话序列
    this._startDialogue(reply)
  },

  _startDialogue: function (reply) {
    var self = this
    var queue = []

    // 开场白（场景描述）
    if (reply.greeting) {
      queue.push({ type: 'opponent', text: reply.greeting })
    }

    // 对话轮次
    if (reply.dialogues) {
      for (var i = 0; i < reply.dialogues.length; i++) {
        queue.push({ type: 'opponent', text: reply.dialogues[i].opponent })
        queue.push({ type: 'suggestion', text: reply.dialogues[i].suggestion })
      }
    }

    this.setData({ _dialogueQueue: queue, _currentDialogueIndex: 0 })

    // 延迟开始第一条消息
    setTimeout(function () {
      self._showNextMessage()
    }, 800)
  },

  _showNextMessage: function () {
    var self = this
    var queue = this.data._dialogueQueue
    var index = this.data._currentDialogueIndex

    if (index >= queue.length) {
      // 对话完成
      this.setData({ chatComplete: true, scrollTarget: 'msg-bottom' })
      return
    }

    var msg = queue[index]
    this.setData({ isTyping: true, scrollTarget: 'msg-bottom' })

    // 模拟打字延迟
    var delay = Math.min(msg.text.length * 30, 2000)
    delay = Math.max(delay, 800)

    setTimeout(function () {
      var messages = self.data.messages.slice()
      messages.push({
        type: msg.type,
        text: msg.text,
        typing: false
      })

      self.setData({
        messages: messages,
        isTyping: false,
        _currentDialogueIndex: index + 1,
        scrollTarget: 'msg-' + (messages.length - 1)
      })

      // 下一条消息延迟
      setTimeout(function () {
        self._showNextMessage()
      }, 500)
    }, delay)
  },

  changeScenario: function () {
    this.setData({
      chatting: false,
      currentScenario: null,
      reply: null,
      messages: [],
      chatComplete: false,
      isTyping: false
    })
  }
})