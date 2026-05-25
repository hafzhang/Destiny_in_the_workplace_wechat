// pages/assessment/index.js - 测评答题页
var assessment = require('../../utils/assessment.js')

Page({
  data: {
    questions: [],
    currentIndex: 0,
    answers: [],
    currentQuestion: null,
    progress: 0,
    selectedOption: -1,
    total: 0,
    animating: false,
    letters: ['A', 'B', 'C', 'D', 'E', 'F']
  },

  onLoad: function () {
    var questions = assessment.getQuestions()
    if (!questions || questions.length === 0) {
      wx.showToast({ title: '题目加载失败', icon: 'none' })
      return
    }

    var firstQuestion = questions[0]
    this.setData({
      questions: questions,
      total: questions.length,
      currentIndex: 0,
      answers: new Array(questions.length).fill(null),
      currentQuestion: firstQuestion,
      progress: Math.round((1 / questions.length) * 100),
      selectedOption: -1,
      animating: false
    })
  },

  /**
   * 选择选项
   */
  selectOption: function (e) {
    if (this.data.animating) return

    var index = e.currentTarget.dataset.index
    var currentIndex = this.data.currentIndex
    var answers = this.data.answers.slice()

    // 记录答案
    answers[currentIndex] = index

    this.setData({
      selectedOption: index,
      answers: answers
    })

    // 延迟后自动进入下一题
    var that = this
    setTimeout(function () {
      // 如果是最后一题，完成测评
      if (currentIndex >= that.data.total - 1) {
        that.finishAssessment()
        return
      }
      that.nextQuestion()
    }, 300)
  },

  /**
   * 下一题
   */
  nextQuestion: function () {
    var nextIndex = this.data.currentIndex + 1
    if (nextIndex >= this.data.total) {
      this.finishAssessment()
      return
    }

    var that = this
    // 触发淡出动画
    this.setData({ animating: true })

    setTimeout(function () {
      var nextQuestion = that.data.questions[nextIndex]
      var previousAnswer = that.data.answers[nextIndex]

      that.setData({
        currentIndex: nextIndex,
        currentQuestion: nextQuestion,
        progress: Math.round(((nextIndex + 1) / that.data.total) * 100),
        selectedOption: previousAnswer !== null && previousAnswer !== undefined ? previousAnswer : -1,
        animating: false
      })
    }, 220)
  },

  /**
   * 上一题
   */
  prevQuestion: function () {
    if (this.data.animating) return
    var prevIndex = this.data.currentIndex - 1
    if (prevIndex < 0) return

    var that = this
    this.setData({ animating: true })

    setTimeout(function () {
      var prevQuestion = that.data.questions[prevIndex]
      var previousAnswer = that.data.answers[prevIndex]

      that.setData({
        currentIndex: prevIndex,
        currentQuestion: prevQuestion,
        progress: Math.round(((prevIndex + 1) / that.data.total) * 100),
        selectedOption: previousAnswer !== null && previousAnswer !== undefined ? previousAnswer : -1,
        animating: false
      })
    }, 220)
  },

  /**
   * 完成测评，计算结果并跳转
   */
  finishAssessment: function () {
    var answers = this.data.answers

    // 检查是否所有题目都已作答
    var unanswered = false
    for (var i = 0; i < answers.length; i++) {
      if (answers[i] === null || answers[i] === undefined) {
        unanswered = true
        break
      }
    }

    if (unanswered) {
      wx.showToast({ title: '还有题目未作答', icon: 'none' })
      return
    }

    wx.showLoading({ title: '天命测算中...' })

    // 调用测评计算逻辑
    var result = assessment.submitAssessment(answers)

    wx.hideLoading()

    if (result) {
      wx.redirectTo({
        url: '/pages/result/index'
      })
    } else {
      wx.showToast({ title: '测评出错了，请重试', icon: 'none' })
    }
  }
})
