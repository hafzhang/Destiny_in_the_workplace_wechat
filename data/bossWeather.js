// data/bossWeather.js - 老板心情气象数据

var weatherTypes = [
  { id: 'sunny', name: '晴空万里', icon: '☀️', moodRange: [4, 5] },
  { id: 'partly_cloudy', name: '多云转晴', icon: '⛅', moodRange: [3, 5] },
  { id: 'cloudy', name: '多云', icon: '☁️', moodRange: [3, 4] },
  { id: 'overcast', name: '阴天', icon: '🌥️', moodRange: [2, 3] },
  { id: 'thunderstorm', name: '雷阵雨', icon: '⛈️', moodRange: [1, 2] },
  { id: 'storm', name: '狂风暴雨', icon: '🌪️', moodRange: [1, 2] },
  { id: 'haze', name: '雾霾', icon: '🌫️', moodRange: [2, 3] },
  { id: 'rainbow', name: '雨后彩虹', icon: '🌈', moodRange: [4, 5] }
]

var moodDescriptions = {
  5: '老板今天心情大好，春风满面！',
  4: '老板心情不错，状态良好。',
  3: '老板心情平平，波澜不惊。',
  2: '老板心情欠佳，可能有烦心事。',
  1: '老板心情糟糕，雷区遍布，小心行事！'
}

var suggestionTemplates = [
  '今日宜提加薪，老板心情不错，成功率较高。',
  '今日宜汇报成果，趁老板心情好展示你的业绩。',
  '今日宜请假，老板不太会注意到你的缺席。',
  '今日宜低调做事，不要引起老板特别注意。',
  '今日宜主动请缨，老板可能需要有人站出来。',
  '今日宜与老板沟通，但要注意措辞和时机。',
  '今日宜独善其身，专注自己手头的工作。',
  '今日宜大胆提出创新方案，老板心态开放。'
]

var avoidTemplates = [
  '今日老板可能关注项目进度，提前准备好进度汇报。',
  '今日不宜迟到早退，老板可能会查考勤。',
  '今日不宜在群里发言太多，保持低调为妙。',
  '今日老板可能情绪不稳定，避免讨论敏感话题。',
  '今日不宜请假，老板可能会因此不悦。',
  '今日注意邮件措辞，老板可能会仔细检查。',
  '今日不宜提交不完善的方案，老板标准可能提高。',
  '今日避免与同事在老板面前争论。'
]

var forecastTemplates = [
  '上午心情一般（可能有早会），下午转为晴朗，建议下午2-4点找老板沟通。',
  '上午状态不错，午饭后可能下降，建议上午处理重要事务。',
  '全天心情平稳，适合安排日常工作，不宜有大的变动。',
  '上午心情极佳，是提需求的最佳时机，下午逐渐回落。',
  '上午心情低落（可能看了报表），下午有所回升，傍晚趋于平稳。',
  '全天心情波动较大，建议等待合适时机再行动。',
  '上午平淡无奇，下午可能有好消息传来，傍晚心情大好。',
  '上午心情沉重，午饭后明显好转，下午是沟通黄金时间。'
]

var tipTemplates = [
  '今日宜穿正式一些，老板可能会突然召见。',
  '今日带些零食分享，营造轻松氛围。',
  '今日整理好桌面，给老板留下好印象。',
  '今日准备一份简短的口头汇报，以备不时之需。',
  '今日注意表情管理，保持微笑。',
  '今日适合用邮件而非当面沟通，留个书面记录。',
  '今日注意倾听，少发表意见。',
  '今日如果被点名，用数据说话，避免感性表达。'
]

// 星座特征权重
var constellationWeights = {
  '白羊座': { moodBase: 3, volatility: 5 },
  '金牛座': { moodBase: 4, volatility: 2 },
  '双子座': { moodBase: 3, volatility: 4 },
  '巨蟹座': { moodBase: 3, volatility: 3 },
  '狮子座': { moodBase: 4, volatility: 4 },
  '处女座': { moodBase: 3, volatility: 3 },
  '天秤座': { moodBase: 4, volatility: 2 },
  '天蝎座': { moodBase: 2, volatility: 5 },
  '射手座': { moodBase: 4, volatility: 3 },
  '摩羯座': { moodBase: 3, volatility: 2 },
  '水瓶座': { moodBase: 3, volatility: 4 },
  '双鱼座': { moodBase: 3, volatility: 3 }
}

// 生肖特征权重
var zodiacWeights = {
  '鼠': { moodBase: 3, volatility: 3 },
  '牛': { moodBase: 4, volatility: 2 },
  '虎': { moodBase: 3, volatility: 5 },
  '兔': { moodBase: 4, volatility: 2 },
  '龙': { moodBase: 4, volatility: 4 },
  '蛇': { moodBase: 3, volatility: 3 },
  '马': { moodBase: 3, volatility: 4 },
  '羊': { moodBase: 4, volatility: 2 },
  '猴': { moodBase: 3, volatility: 4 },
  '鸡': { moodBase: 3, volatility: 3 },
  '狗': { moodBase: 4, volatility: 2 },
  '猪': { moodBase: 4, volatility: 1 }
}

// MBTI 特征
var mbtiWeights = {
  'INTJ': { moodBase: 3, volatility: 2 },
  'INTP': { moodBase: 3, volatility: 3 },
  'ENTJ': { moodBase: 4, volatility: 3 },
  'ENTP': { moodBase: 3, volatility: 4 },
  'INFJ': { moodBase: 3, volatility: 3 },
  'INFP': { moodBase: 3, volatility: 4 },
  'ENFJ': { moodBase: 4, volatility: 3 },
  'ENFP': { moodBase: 4, volatility: 4 },
  'ISTJ': { moodBase: 4, volatility: 1 },
  'ISFJ': { moodBase: 4, volatility: 2 },
  'ESTJ': { moodBase: 3, volatility: 3 },
  'ESFJ': { moodBase: 4, volatility: 2 },
  'ISTP': { moodBase: 3, volatility: 3 },
  'ISFP': { moodBase: 3, volatility: 3 },
  'ESTP': { moodBase: 3, volatility: 5 },
  'ESFP': { moodBase: 4, volatility: 4 }
}

var constellations = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座']
var zodiacs = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']
var mbtis = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP']

module.exports = {
  weatherTypes: weatherTypes,
  moodDescriptions: moodDescriptions,
  suggestionTemplates: suggestionTemplates,
  avoidTemplates: avoidTemplates,
  forecastTemplates: forecastTemplates,
  tipTemplates: tipTemplates,
  constellationWeights: constellationWeights,
  zodiacWeights: zodiacWeights,
  mbtiWeights: mbtiWeights,
  constellations: constellations,
  zodiacs: zodiacs,
  mbtis: mbtis
}