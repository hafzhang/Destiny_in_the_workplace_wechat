# 职场天命 - 开发者文档

## 一、项目概述

**项目名称**：职场天命（Destiny in the Workplace）
**项目类型**：微信小程序（纯前端，无需云服务）
**核心定位**：古今职场性格测评 + 日常工具 + AI增值服务
**技术栈**：微信小程序原生框架（纯前端，零服务端依赖）
**设计理念**：用完即走，无需登录，无需注册，打开即用

**架构特点**：
- 无云开发依赖，不使用云函数、云数据库、云存储
- 无用户登录，无需获取 openid
- 所有数据内嵌于小程序包内或本地缓存
- 测评结果、抽签记录等存储在 `wx.Storage`
- 部署简单，上传即可使用，无任何服务端成本

---

## 二、页面结构与路由

### 2.1 TabBar 页面（2个）

| 页面路径 | Tab名称 | 说明 |
|---------|---------|------|
| `pages/index/index` | 天命 | 首页/测评入口 |
| `pages/toolbox/index` | 工具箱 | 天命工具箱 |

> 注意：移除了"社区"Tab（社区功能依赖后端服务，纯前端无法实现用户间互动）。

### 2.2 非 TabBar 页面

| 页面路径 | 说明 |
|---------|------|
| `pages/assessment/index` | 测评答题页 |
| `pages/result/index` | 测评结果页 |
| `pages/result/detail` | 角色详情页 |
| `pages/toolbox/almanac` | 每日黄历·职场版 |
| `pages/toolbox/bossWeather` | 老板心情气象台 |
| `pages/toolbox/fortune` | 天命签文 |
| `pages/ai/chat` | AI模拟对线 |

> 移除的页面：`pages/community/index`、`pages/community/storyDetail`、`pages/community/topicDetail`、`pages/ai/resume`、`pages/user/profile`

### 2.3 app.json 配置

```json
{
  "pages": [
    "pages/index/index",
    "pages/assessment/index",
    "pages/result/index",
    "pages/result/detail",
    "pages/toolbox/index",
    "pages/toolbox/almanac",
    "pages/toolbox/bossWeather",
    "pages/toolbox/fortune",
    "pages/ai/chat"
  ],
  "window": {
    "backgroundColor": "#1a1a2e",
    "backgroundTextStyle": "dark",
    "navigationBarBackgroundColor": "#16213e",
    "navigationBarTitleText": "职场天命",
    "navigationBarTextStyle": "white"
  },
  "tabBar": {
    "color": "#8e8e93",
    "selectedColor": "#e2b968",
    "backgroundColor": "#16213e",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "天命",
        "iconPath": "images/tab/destiny.png",
        "selectedIconPath": "images/tab/destiny-active.png"
      },
      {
        "pagePath": "pages/toolbox/index",
        "text": "工具箱",
        "iconPath": "images/tab/toolbox.png",
        "selectedIconPath": "images/tab/toolbox-active.png"
      }
    ]
  },
  "sitemapLocation": "sitemap.json",
  "style": "v2",
  "lazyCodeLoading": "requiredComponents"
}
```

---

## 三、数据设计（本地数据 + Storage）

### 3.1 架构说明

所有数据分为两类：

| 类型 | 存储方式 | 说明 |
|------|---------|------|
| 静态数据 | JS 模块文件内嵌 | 角色设定、测评题目、签文库、黄历池等 |
| 用户状态 | `wx.setStorageSync` / `wx.getStorageSync` | 测评结果、抽签记录、老板信息等 |

### 3.2 本地存储结构（Storage keys）

| Key | 类型 | 说明 |
|-----|------|------|
| `assessmentResult` | Object | 最近一次测评结果 `{ role, roleName, scores, roleScores, assessedAt }` |
| `fortuneRecord` | Object | 抽签记录 `{ date: "2026-05-07", fortune: {...} }`（每日一条，按日期覆盖） |
| `bossInfo` | Object | 老板信息 `{ zodiac, constellation, mbti }`（用户在气象台页填写，本地保存） |
| `assessmentHistory` | Array | 历史测评记录（可选，最多保留10条） |

**assessmentResult 结构示例**：
```json
{
  "role": "ppt_zhuge",
  "roleName": "天命·PPT诸葛",
  "scores": { "communication": 8, "execution": 5, "value": 7, "crisis": 6 },
  "roleScores": { "ppt_zhuge": 25, "liubamen": 12, "xiaoyao_xian": 8, "yanguan_xia": 15, "shangyang_pai": 10, "suqin_heishou": 6, "luban_jiang": 4, "guiguzi_mou": 9, "zhongyong_dao": 7, "mengzi_ji": 3, "hanxin_jiang": 5, "taibai_xian": 2, "laoniu_chen": 4, "jinyi_wei": 1, "heshen_shu": 3 },
  "assessedAt": "2026-05-07T10:30:00.000Z"
}
```

### 3.3 静态数据文件结构

```
data/
├── roles.js          # 15个角色完整定义（内嵌JS对象）
├── questions.js      # 28道测评题目（内嵌JS数组）
├── fortunes.js       # 签文库（30-50条签文，内嵌JS数组）
├── almanac.js        # 黄历宜忌池 + 冲煞模板 + 生成算法
└── bossWeather.js    # 老板心情生成算法 + 天气数据
```

### 3.4 roles.js - 角色数据结构

每个角色为内嵌对象，无 `_id`、无 `count`（无排行榜）、无 `icon`/`illustration` 的云存储ID：

| 字段 | 类型 | 说明 |
|------|------|------|
| `roleId` | String | 角色标识（如 `ppt_zhuge`） |
| `name` | String | 角色名 |
| `title` | String | 角色判词标题 |
| `verdict` | String | 角色判词 |
| `ancientRef` | String | 古代典故 |
| `modernRef` | String | 现代对应 |
| `abilities` | Object | 能力雷达图 |
| `survivalGuide` | Array | 职场生存指南 |
| `color` | String | 主题色 |
| `shareImage` | String | 分享图片本地路径（如 `/images/roles/ppt_zhuge_share.png`） |

### 3.5 questions.js - 题目数据结构

题目直接内嵌为 JS 数组，无需云数据库查询：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Number | 题目序号（1-28） |
| `dimension` | String | 维度标识 |
| `text` | String | 题目文字 |
| `options` | Array | 选项列表 `{ text, scores, tag }` |

> 注意：`scores` 字段仍保留在数据中（前端计算需要），但与云版本不同，这里不再需要从服务端隐藏。

### 3.6 fortunes.js - 签文数据结构

签文预置 30-50 条，内嵌为 JS 数组：

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | Number | 签文编号 |
| `level` | String | 签位 |
| `poem` | String | 签诗 |
| `interpretation` | String | 解签 |
| `advice` | String | 建议 |
| `ancientWisdom` | String | 古人原文 |
| `weight` | Number | 抽中权重（用于控制概率分布） |

---

## 四、前端业务逻辑（替代云函数）

所有原云函数逻辑移至前端页面 JS 或工具模块中。

### 4.1 测评相关逻辑

**`utils/assessment.js`** - 测评计算模块

```javascript
// 提交测评 - 原云函数 submitAssessment，现改为前端函数
function submitAssessment(answers) {
  // 1. 从 questions.js 获取题目数据
  // 2. 根据答案统计各角色得分（15个角色）
  const scores = { ppt_zhuge: 0, liubamen: 0, xiaoyao_xian: 0, yanguan_xia: 0, shangyang_pai: 0, suqin_heishou: 0, luban_jiang: 0, guiguzi_mou: 0, zhongyong_dao: 0, mengzi_ji: 0, hanxin_jiang: 0, taibai_xian: 0, laoniu_chen: 0, jinyi_wei: 0, heshen_shu: 0 }
  answers.forEach((optionIndex, questionIndex) => {
    const question = questions[questionIndex]
    const option = question.options[optionIndex]
    Object.entries(option.scores).forEach(([role, score]) => {
      scores[role] += score
    })
  })
  // 3. 找出最高分角色
  const role = findMaxScoreRole(scores)
  // 4. 保存到本地 Storage
  const result = { role: role.roleId, roleName: role.name, roleScores: scores, assessedAt: new Date().toISOString() }
  wx.setStorageSync('assessmentResult', result)
  // 5. 返回结果
  return result
}

// 获取题目 - 原云函数 getQuestions，现直接读取本地数据
function getQuestions() {
  // 从 questions.js 导入，可选择性打乱同维度内题目顺序
  return shuffleWithinDimension(questions)
}
```

### 4.2 工具箱相关逻辑

**`utils/almanac.js`** - 黄历生成模块

```javascript
// 获取今日黄历 - 原云函数 getAlmanac，现改为纯前端算法
function getAlmanac(date) {
  // 1. 以日期字符串为种子生成伪随机数
  const seed = hashDate(date)
  // 2. 从宜忌池中按种子抽取3-5项
  const good = pickItems(goodPool, seed, 3, 5)
  const bad = pickItems(badPool, seed + 1, 2, 4)
  // 3. 生成冲煞、幸运等
  // 4. 返回黄历内容（无网络请求）
  return { date, good, bad, clash, lucky, overallFortune, wisdom }
}
```

**`utils/bossWeather.js`** - 老板心情模块

```javascript
// 获取老板心情预报 - 原云函数 getBossWeather
function getBossWeather(bossInfo) {
  // 1. 从 Storage 读取 bossInfo（用户之前填写的）
  // 2. 结合当日日期种子 + 老板星座/生肖/MBTI 组合计算
  // 3. 纯算法生成天气、温度、建议等
  // 4. 返回结果（无网络请求）
  return { weather, temperature, moodLevel, suggestion, avoid, forecast, tips }
}
```

**`utils/fortune.js`** - 签文抽取模块

```javascript
// 抽取签文 - 原云函数 drawFortune
function drawFortune() {
  // 1. 检查 Storage 中今日是否已抽签
  const today = formatDate(new Date())
  const record = wx.getStorageSync('fortuneRecord')
  if (record && record.date === today) {
    return { fortune: record.fortune, alreadyDrawn: true }
  }
  // 2. 按 weight 加权随机抽取一条签文
  const fortune = weightedRandomPick(fortunes)
  // 3. 记录到 Storage
  wx.setStorageSync('fortuneRecord', { date: today, fortune })
  // 4. 返回签文
  return { fortune, alreadyDrawn: false }
}
```

### 4.3 AI相关逻辑

**`utils/aiApi.js`** - AI接口调用模块

```javascript
// AI模拟对线 - 原云函数 aiChat，现改为前端直接调用
// 注意：需用户自行配置API Key，或使用 wx.request 直接请求第三方AI接口
function aiChat(role, scenario, messages) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: 'https://your-ai-api-endpoint.com/chat',
      method: 'POST',
      data: {
        role: role.roleId,
        scenario,
        messages,
        prompt: buildPrompt(role, scenario)
      },
      success(res) { resolve(res.data) },
      fail(err) { reject(err) }
    })
  })
}
```

> 注意：AI功能需要外部 API 支持。如不想依赖外部服务，可将 AI 回复改为预设模板匹配（根据角色+场景返回预设回复）。

---

## 五、测评模块详细设计

### 5.1 四维测评体系

| 维度 | 英文标识 | 说明 | 对应古代/现代标签 |
|------|---------|------|------------------|
| 沟通风格 | `communication` | 日常沟通偏好 | 纵横家/PPT大师 等 |
| 执行方式 | `execution` | 任务执行偏好 | 墨家工匠/敏捷开发 等 |
| 价值追求 | `value` | 工作价值观 | 儒家入世/KPI导向 等 |
| 危机处理 | `crisis` | 面对危机的应对 | 空城计/邮件抄送 等 |

### 5.2 天命角色定义（完整版）

| 角色ID | 角色名 | 核心特点 | 关键词 | 主题色 |
|--------|--------|---------|--------|--------|
| `ppt_zhuge` | 天命·PPT诸葛 | 战略型沟通者，擅长汇报规划 | 策略、汇报、PPT、战略 | `#e2b968` 金色 |
| `liubamen` | 天命·六扇门卷王 | 高效执行者，使命必达 | 执行、KPI、追任务、靠谱 | `#c0392b` 赤色 |
| `xiaoyao_xian` | 天命·逍遥摸鱼仙 | 无为而治，平衡大师 | 摸鱼、WLB、最低消耗、佛系 | `#27ae60` 青色 |
| `yanguan_xia` | 天命·言官谏言侠 | 敢言直谏，风险管理 | 风险、敢言、审计、吹哨 | `#2980b9` 蓝色 |
| `shangyang_pai` | 天命·商鞅变法派 | 改革推动者，流程优化 | 变法、流程、改革、推动 | `#8e44ad` 紫色 |
| `suqin_heishou` | 天命·苏秦合纵手 | 人脉经营者，擅长结盟协调 | 人脉、社交、结盟、协调 | `#e67e22` 橙色 |
| `luban_jiang` | 天命·鲁班匠心 | 技术钻研者，追求完美 | 技术、工匠、打磨、细节 | `#795548` 棕色 |
| `guiguzi_mou` | 天命·鬼谷子谋 | 深度思考者，洞察本质 | 分析、洞察、谋略、冷静 | `#34495e` 墨色 |
| `zhongyong_dao` | 天命·中庸和事佬 | 团队润滑剂，善于调解 | 中庸、平衡、调解、和谐 | `#16a085` 碧色 |
| `mengzi_ji` | 天命·孟尝食客 | 博学多才者，持续学习 | 学习、多元、博学、成长 | `#f39c12` 琥珀色 |
| `hanxin_jiang` | 天命·韩信点兵将 | 统帅型领导，排兵布阵 | 领导、决策、带队、统筹 | `#d4a017` 皇金色 |
| `taibai_xian` | 天命·太白灵感仙 | 创意担当，脑洞无限 | 创意、灵感、脑洞、天马行空 | `#e84393` 粉色 |
| `laoniu_chen` | 天命·老牛忠臣 | 任劳任怨，默默耕耘 | 忠诚、勤恳、默默付出、可靠 | `#6c5b3e` 褐色 |
| `jinyi_wei` | 天命·锦衣情报卫 | 消息灵通，无所不知 | 情报、八卦、嗅觉、消息 | `#2d3436` 暗灰 |
| `heshen_shu` | 天命·和珅周旋术 | 向上管理，高情商周旋 | 向上管理、情商、周旋、揣摩 | `#fdcb6e` 暖黄 |

### 5.3 角色详细设定

#### 天命·PPT诸葛

```json
{
  "roleId": "ppt_zhuge",
  "name": "天命·PPT诸葛",
  "title": "运筹帷幄之中，决胜会议室之外",
  "verdict": "你的PPT就是你的《隆中对》。你擅长用精美的幻灯片规划战略、说服老板，在会议室里运筹帷幄。你不是在写PPT，你是在书写职场三国。",
  "ancientRef": "诸葛亮·隆中对",
  "modernRef": "PPT战略师/咨询顾问",
  "abilities": {
    "strategy": 95,
    "execution": 60,
    "communication": 90,
    "creativity": 80,
    "adaptability": 75,
    "stress": 70
  },
  "survivalGuide": [
    "适时收起PPT，用一句话总结核心观点，老板会刮目相看",
    "警惕过度包装，内容为王才是长久之计",
    "你的战略眼光是团队最宝贵的资产，多做分享",
    "小心陷入'只规划不执行'的陷阱，找一位六扇门卷王搭档"
  ],
  "color": "#e2b968"
}
```

#### 天命·六扇门卷王

```json
{
  "roleId": "liubamen",
  "name": "天命·六扇门卷王",
  "title": "铁肩担道义，辣手…KPI",
  "verdict": "你如同古代六扇门捕快，对任务穷追不舍，使命必达。你是团队里最可靠的执行者，没有你搞不定的DDL，只有还没到的DDL。",
  "ancientRef": "六扇门捕快",
  "modernRef": "项目执行专家/Scrum Master",
  "abilities": {
    "strategy": 55,
    "execution": 95,
    "communication": 65,
    "creativity": 50,
    "adaptability": 80,
    "stress": 90
  },
  "survivalGuide": [
    "学会适度放权，不是所有事都需要亲力亲为",
    "偶尔停下来思考方向，效率不等于效果",
    "你的执行力是稀缺资源，但也要注意身体",
    "找一个PPT诸葛帮你规划方向，你就是最强组合"
  ],
  "color": "#c0392b"
}
```

#### 天命·逍遥摸鱼仙

```json
{
  "roleId": "xiaoyao_xian",
  "name": "天命·逍遥摸鱼仙",
  "title": "世人笑我太疯癫，我笑他人看不穿",
  "verdict": "你深谙道家无为而治的精髓，总能以最小的消耗维持工作与生活的微妙平衡。你不是在摸鱼，你是在践行《庄子》的哲学。",
  "ancientRef": "庄子·逍遥游",
  "modernRef": "效率专家/工作生活平衡倡导者",
  "abilities": {
    "strategy": 70,
    "execution": 45,
    "communication": 75,
    "creativity": 85,
    "adaptability": 95,
    "stress": 40
  },
  "survivalGuide": [
    "无为不是不作为，把省下的精力用在刀刃上",
    "你的松弛感是团队需要的，但关键时刻要能站出来",
    "学会'战略性摸鱼'，让产出和投入不成正比才是真本事",
    "警惕在舒适区待太久，偶尔给自己一个挑战"
  ],
  "color": "#27ae60"
}
```

#### 天命·言官谏言侠

```json
{
  "roleId": "yanguan_xia",
  "name": "天命·言官谏言侠",
  "title": "文死谏，武死战",
  "verdict": "你如同古代言官，不畏强权，敢于在会议上指出项目风险。你是团队的'诤友'，虽然有时会让老板头疼，但所有人都知道你说的是对的。",
  "ancientRef": "唐代言官/魏征直谏",
  "modernRef": "QA工程师/风险管理/审计",
  "abilities": {
    "strategy": 75,
    "execution": 65,
    "communication": 85,
    "creativity": 60,
    "adaptability": 55,
    "stress": 80
  },
  "survivalGuide": [
    "注意表达方式，忠言也可以不逆耳",
    "提问题的同时带上解决方案，让你的谏言更有分量",
    "选择合适的时机和场合提建议，效果会翻倍",
    "适当学习一下PPT诸葛的包装技巧，让你的发现更容易被接受"
  ],
  "color": "#2980b9"
}
```

#### 天命·商鞅变法派

```json
{
  "roleId": "shangyang_pai",
  "name": "天命·商鞅变法派",
  "title": "治世不一道，便国不法古",
  "verdict": "你是天生的改革者，热衷于优化流程、推行新政。你是推动团队进化的核心动力，但也要注意变法的方式——毕竟商鞅最后的结局你也知道。",
  "ancientRef": "商鞅变法",
  "modernRef": "流程优化专家/变革管理",
  "abilities": {
    "strategy": 85,
    "execution": 80,
    "communication": 70,
    "creativity": 75,
    "adaptability": 65,
    "stress": 85
  },
  "survivalGuide": [
    "变法需循序渐进，一口气改太多容易翻车",
    "先取得关键利益相关者的支持再推动改革",
    "用数据说话，量化改革效果才能服众",
    "关注团队成员的感受，变革中的人情味很重要"
  ],
  "color": "#8e44ad"
}
```

#### 天命·苏秦合纵手

```json
{
  "roleId": "suqin_heishou",
  "name": "天命·苏秦合纵手",
  "title": "合纵连横，天下我有",
  "verdict": "你如同战国苏秦，深谙人际关系的艺术。你擅长结交各路人脉，在跨部门协作中如鱼得水。你的通讯录就是你的合纵盟约，一顿饭局能解决别人一周搞不定的事。",
  "ancientRef": "苏秦·合纵连横",
  "modernRef": "公关经理/跨部门协调人/商务拓展",
  "abilities": {
    "strategy": 70,
    "execution": 60,
    "communication": 95,
    "creativity": 75,
    "adaptability": 90,
    "stress": 65
  },
  "survivalGuide": [
    "人脉是工具不是目的，别忘了提升自己的硬实力",
    "注意维护关系的深度，而不是广度——十個铁哥们比一百个点赞之交管用",
    "社交耗能很高，记得给自己留独处充电的时间",
    "警惕被人情绑架，学会优雅地说不"
  ],
  "color": "#e67e22"
}
```

#### 天命·鲁班匠心

```json
{
  "roleId": "luban_jiang",
  "name": "天命·鲁班匠心",
  "title": "匠心独运，精益求精",
  "verdict": "你如同传奇工匠鲁班，对技术有着近乎偏执的追求。别人觉得'能用就行'的东西，你非要打磨到极致。你的代码/作品就是你的传世之作，每一行都透着匠人精神。",
  "ancientRef": "鲁班·百工之祖",
  "modernRef": "资深工程师/技术专家/工匠精神",
  "abilities": {
    "strategy": 50,
    "execution": 85,
    "communication": 45,
    "creativity": 90,
    "adaptability": 55,
    "stress": 70
  },
  "survivalGuide": [
    "完美主义是双刃剑，学会区分'够好'和'完美'的场景",
    "多跟团队沟通你的思路，别让技术成为信息孤岛",
    "适当抬头看路，技术是为业务服务的",
    "找一个PPT诸葛帮你'包装'你的技术成果，价值才能被看到"
  ],
  "color": "#795548"
}
```

#### 天命·鬼谷子谋

```json
{
  "roleId": "guiguzi_mou",
  "name": "天命·鬼谷子谋",
  "title": "深谋远虑，一眼万年",
  "verdict": "你如同隐世高人鬼谷子，总是能在纷繁复杂的表象下洞察本质。你不爱出风头，但每次发言都直击要害。你是团队里那个'默默把所有事情看透'的人。",
  "ancientRef": "鬼谷子·捭阖之术",
  "modernRef": "数据分析师/战略顾问/深度思考者",
  "abilities": {
    "strategy": 90,
    "execution": 55,
    "communication": 60,
    "creativity": 85,
    "adaptability": 70,
    "stress": 75
  },
  "survivalGuide": [
    "想得深也要说得出来，把洞察转化为行动建议",
    "不要过度分析导致决策瘫痪，有时候先开枪后瞄准",
    "你的分析能力是团队的宝藏，但要注意表达方式让人能听懂",
    "找一位六扇门卷王帮你落地执行，你负责想，TA负责做"
  ],
  "color": "#34495e"
}
```

#### 天命·中庸和事佬

```json
{
  "roleId": "zhongyong_dao",
  "name": "天命·中庸和事佬",
  "title": "和气生财，以和为贵",
  "verdict": "你深谙中庸之道，是团队中不可或缺的润滑剂。当各方争执不下时，你总能找到那个让所有人都能接受的方案。你不追求赢，你追求'大家都还行'。",
  "ancientRef": "儒家·中庸之道",
  "modernRef": "项目经理/HR/团队协调者",
  "abilities": {
    "strategy": 65,
    "execution": 70,
    "communication": 85,
    "creativity": 55,
    "adaptability": 90,
    "stress": 85
  },
  "survivalGuide": [
    "和事佬不等于没立场，关键时刻要有自己的判断",
    "注意不要为了和谐而牺牲原则，有些事不能和稀泥",
    "你的情绪感知能力是天赋，善用它来化解更大的冲突",
    "学会在适当的时候说'这样不行'，边界感也是一种力量"
  ],
  "color": "#16a085"
}
```

#### 天命·孟尝食客

```json
{
  "roleId": "mengzi_ji",
  "name": "天命·孟尝食客",
  "title": "鸡鸣狗盗，皆为我用",
  "verdict": "你如同孟尝君门下的食客，博闻强识，涉猎广泛。你是团队里的'百科全书'，什么都能聊两句，什么领域都懂一点。你的多元视角是创新的最佳土壤。",
  "ancientRef": "孟尝君·三千食客",
  "modernRef": "全栈人才/知识工作者/跨界达人",
  "abilities": {
    "strategy": 70,
    "execution": 60,
    "communication": 80,
    "creativity": 95,
    "adaptability": 85,
    "stress": 60
  },
  "survivalGuide": [
    "博学不如专精，找到一个领域深耕下去才能形成壁垒",
    "你的跨界思维是创新源泉，多做'连接不同领域'的事",
    "避免成为'什么都会一点但什么都不精'的万金油",
    "找一个鲁班匠心做搭档，你的创意加上TA的技术，天下无敌"
  ],
  "color": "#f39c12"
}
```

#### 天命·韩信点兵将

```json
{
  "roleId": "hanxin_jiang",
  "name": "天命·韩信点兵将",
  "title": "韩信点兵，多多益善",
  "verdict": "你是天生的统帅，擅长识人用人、排兵布阵。给你一个团队，你能让每个人都在最适合的位置发光。你不是最强的执行者，但你是最强的组织者。",
  "ancientRef": "韩信·点兵多多益善",
  "modernRef": "团队Leader/项目经理/部门经理",
  "abilities": {
    "strategy": 85,
    "execution": 70,
    "communication": 80,
    "creativity": 60,
    "adaptability": 75,
    "stress": 85
  },
  "survivalGuide": [
    "带团队不是事必躬亲，学会信任和放权",
    "注意平衡团队中不同性格的人，你的统筹能力需要因人而异",
    "别忘了自己也要持续成长，否则团队会超越你",
    "找一个鬼谷子谋做军师，你的领导力加上TA的洞察力，无往不利"
  ],
  "color": "#d4a017"
}
```

#### 天命·太白灵感仙

```json
{
  "roleId": "taibai_xian",
  "name": "天命·太白灵感仙",
  "title": "天生我材必有用，灵感千金散尽还复来",
  "verdict": "你如同诗仙李白附体，脑洞大开、灵感泉涌。你是团队里的创意担当，别人想不到的点子你张口就来。你的工位永远是最乱的，因为你的思维从来不在框框里。",
  "ancientRef": "李白·诗仙天马行空",
  "modernRef": "创意总监/设计师/内容策划",
  "abilities": {
    "strategy": 60,
    "execution": 45,
    "communication": 80,
    "creativity": 98,
    "adaptability": 70,
    "stress": 55
  },
  "survivalGuide": [
    "灵感是廉价的，执行力才是稀缺品，找一个六扇门卷王帮你落地",
    "学会把天马行空的想法转化为可执行的方案",
    "记录你的灵感，好记性不如烂笔头",
    "别忘了deadline的存在，再好的创意迟到就是废纸"
  ],
  "color": "#e84393"
}
```

#### 天命·老牛忠臣

```json
{
  "roleId": "laoniu_chen",
  "name": "天命·老牛忠臣",
  "title": "俯首甘为孺子牛",
  "verdict": "你是职场中最可靠的基石，任劳任怨、默默耕耘。你不争不抢，但所有人都知道——把事情交给你最放心。你可能永远不是最耀眼的那个，但一定是最不可或缺的那个。",
  "ancientRef": "鲁迅·俯首甘为孺子牛",
  "modernRef": "资深老员工/行政骨干/后勤保障",
  "abilities": {
    "strategy": 40,
    "execution": 80,
    "communication": 50,
    "creativity": 35,
    "adaptability": 60,
    "stress": 90
  },
  "survivalGuide": [
    "默默付出值得尊敬，但也要学会让成果被看见",
    "适当拒绝不合理的工作量，善良不等于好欺负",
    "你的忠诚和可靠是稀缺品质，但也要保护自己的利益",
    "找一个苏秦合纵手做朋友，TA能帮你争取到应得的资源"
  ],
  "color": "#6c5b3e"
}
```

#### 天命·锦衣情报卫

```json
{
  "roleId": "jinyi_wei",
  "name": "天命·锦衣情报卫",
  "title": "眼观六路，耳听八方",
  "verdict": "你如同明朝锦衣卫，消息灵通、嗅觉敏锐。公司里发生什么事你总是第一个知道，谁和谁不对付、哪个部门要招人、老板最近心情如何——你的信息网络堪比情报机构。",
  "ancientRef": "明朝锦衣卫·情报网络",
  "modernRef": "行政前台/信息枢纽/八卦达人",
  "abilities": {
    "strategy": 65,
    "execution": 55,
    "communication": 90,
    "creativity": 60,
    "adaptability": 95,
    "stress": 60
  },
  "survivalGuide": [
    "信息是力量，但传播不当会变成祸端，注意信息边界",
    "把情报能力用在正道上——帮助团队规避风险、抓住机会",
    "学会分辨哪些信息该传、哪些不该传",
    "你的信息优势可以和鬼谷子谋的分析能力结合，成为团队的情报分析中心"
  ],
  "color": "#2d3436"
}
```

#### 天命·和珅周旋术

```json
{
  "roleId": "heshen_shu",
  "name": "天命·和珅周旋术",
  "title": "世事洞明皆学问，人情练达即文章",
  "verdict": "你深谙职场权力游戏，是向上管理的大师。你总能精准把握领导的心思，用最恰当的方式汇报、请示、邀功。你的情商高到让同事又佩服又羡慕——虽然偶尔也有点嫉妒。",
  "ancientRef": "和珅·世故圆滑/红楼梦对联",
  "modernRef": "向上管理高手/职场高情商/老板面前的红人",
  "abilities": {
    "strategy": 80,
    "execution": 60,
    "communication": 95,
    "creativity": 65,
    "adaptability": 90,
    "stress": 70
  },
  "survivalGuide": [
    "向上管理是门艺术，但别变成阿谀奉承——真才实学才是根基",
    "帮领导解决问题比拍马屁有用一百倍",
    "注意在同事中的口碑，别让'会来事'变成'只会来事'",
    "找一个言官谏言侠做搭档，你的圆滑加TA的直率，团队沟通无死角"
  ],
  "color": "#fdcb6e"
}
```

### 5.4 测评题目设计（每维度7题，共28题）

#### 维度一：沟通风格（communication）

**Q1：会议上突然被老板点名发言，你的第一反应是？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 打开提前准备好的PPT，从容展示你的完整方案 | `ppt_zhuge: +3` |
| B | 直接说结论，然后列出三个执行要点 | `liubamen: +3` |
| C | 先肯定别人的观点，再委婉地提出补充意见 | `zhongyong_dao: +3` |
| D | 从多个角度深度分析，给出犀利见解 | `guiguzi_mou: +3` |
| E | 用一个生动的比喻或故事来阐述你的观点 | `taibai_xian: +3` |

**Q2：你需要说服同事配合你的工作，你会怎么沟通？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 写一封结构清晰、论据充分的邮件 | `ppt_zhuge: +3` |
| B | 直接找对方当面沟通，明确任务和截止时间 | `liubamen: +3` |
| C | 请对方吃个饭，在轻松的氛围中谈合作 | `suqin_heishou: +3` |
| D | 找到双方的利益共同点，让合作变成双赢 | `guiguzi_mou: +2` |
| E | 先摸清对方的顾虑和需求，见招拆招 | `heshen_shu: +3` |

**Q3：群里有人发了一个明显有问题的方案，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 整理一份完整的分析报告，条理清晰地反驳 | `ppt_zhuge: +2, yanguan_xia: +1` |
| B | 直接说"这个方案有问题"，然后说出你的看法 | `yanguan_xia: +3` |
| C | 私聊提建议，不在群里公开说 | `zhongyong_dao: +3` |
| D | 指出方案中的技术硬伤，给出专业修改建议 | `luban_jiang: +3` |
| E | 先看看是谁发的，再决定怎么说 | `heshen_shu: +2, jinyi_wei: +1` |

**Q4：你在团队中的沟通角色通常是？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 战略规划者——负责梳理方向和框架 | `ppt_zhuge: +3` |
| B | 任务推进者——负责确认分工和进度 | `liubamen: +3` |
| C | 人脉连接者——负责协调各方资源和关系 | `suqin_heishou: +3` |
| D | 问题发现者——负责指出风险和漏洞 | `yanguan_xia: +3` |
| E | 领头羊——负责带团队冲锋 | `hanxin_jiang: +3` |
| F | 信息中枢——公司里的事没有我不知道的 | `jinyi_wei: +3` |

**Q5：跨部门沟通遇到阻力，你的策略是？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 准备好数据和方案，找对方领导沟通 | `ppt_zhuge: +2, shangyang_pai: +1` |
| B | 穷追不舍，持续跟进直到解决 | `liubamen: +3` |
| C | 找到对方部门里认识的熟人，通过关系疏通 | `suqin_heishou: +3` |
| D | 深入分析阻力背后的根本原因，对症下药 | `guiguzi_mou: +3` |
| E | 先搞清楚对方的真实诉求，投其所好 | `heshen_shu: +3` |

**Q6：领导交代的任务你没完全听懂，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 整理出自己的理解，发邮件跟领导确认 | `ppt_zhuge: +3` |
| B | 先按理解做，不懂的地方边做边问 | `liubamen: +3` |
| C | 去问问旁边的老同事，之前类似任务怎么做的 | `laoniu_chen: +3` |
| D | 观察领导最近的关注点和说话风格，揣摩真实意图 | `heshen_shu: +3` |
| E | 四处打听一下，看看别的部门有没有类似信息 | `jinyi_wei: +3` |

**Q7：开会时你觉得自己的好想法被打断了，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 找个合适的时机重新组织语言再说一次 | `ppt_zhuge: +2, hanxin_jiang: +1` |
| B | 直接说"让我说完"，把想法完整表达 | `yanguan_xia: +3` |
| C | 算了，记下来下次再说 | `laoniu_chen: +3` |
| D | 会后单独找关键人物聊，效果更好 | `heshen_shu: +3` |
| E | 换个更天马行空的方式重新吸引大家注意 | `taibai_xian: +3` |

#### 维度二：执行方式（execution）

**Q8：接到一个新项目，你第一步做什么？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 做一份详细的项目规划PPT和甘特图 | `ppt_zhuge: +3` |
| B | 直接开干，边做边调整 | `liubamen: +3` |
| C | 先梳理现有类似项目的经验，看看能借鉴什么 | `mengzi_ji: +3` |
| D | 先审视现有流程，看看能不能优化再执行 | `shangyang_pai: +3` |
| E | 先深入了解需求的技术细节，确保方案可行 | `luban_jiang: +3` |
| F | 先把团队成员召集起来，分配好各自的任务 | `hanxin_jiang: +3` |

**Q9：面对一个复杂的技术难题，你倾向怎么解决？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 系统分析，制定详细的攻关计划 | `ppt_zhuge: +2, guiguzi_mou: +1` |
| B | 死磕到底，加班也要攻克 | `liubamen: +3` |
| C | 看看有没有现成的工具或方案能直接用 | `xiaoyao_xian: +2, mengzi_ji: +1` |
| D | 自己动手造一个完美的解决方案 | `luban_jiang: +3` |
| E | 找到最合适的人来攻克，我不一定要亲自动手 | `hanxin_jiang: +3` |

**Q10：项目进行到一半，发现方向可能不对，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 立即汇报，带上新的方向方案 | `ppt_zhuge: +2, yanguan_xia: +1` |
| B | 加快执行速度，先做出来再说 | `liubamen: +2` |
| C | 召集团队讨论，让各方都表达意见后统一调整 | `zhongyong_dao: +3, hanxin_jiang: +1` |
| D | 复盘现有流程，找出导致偏离的原因 | `shangyang_pai: +3` |
| E | 查阅相关案例和资料，看看其他团队怎么处理类似情况 | `mengzi_ji: +2` |

**Q11：你的工位桌面是什么样的？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 整洁有序，文件按项目分类归档 | `ppt_zhuge: +2, shangyang_pai: +1` |
| B | 堆满资料但自己能找到——那叫战时状态 | `liubamen: +3` |
| C | 有各种零食和茶具，温馨舒适 | `xiaoyao_xian: +2, suqin_heishou: +1` |
| D | 摆满了各种技术书籍和手办模型 | `luban_jiang: +2, mengzi_ji: +2` |
| E | 到处是便签、灵感涂鸦和创意小物 | `taibai_xian: +3` |

**Q12：你完成工作的方式更接近？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 规划清晰，按部就班推进 | `ppt_zhuge: +2, shangyang_pai: +1` |
| B | 全力冲刺，提前完成 | `liubamen: +3` |
| C | 找到最高效的方式，用最少时间完成 | `xiaoyao_xian: +3` |
| D | 反复打磨，直到自己满意为止 | `luban_jiang: +3` |
| E | 默默做完了就行了，不用张扬 | `laoniu_chen: +3` |

**Q13：团队要做一个从没做过的创新项目，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 先制定详细的创新路线图和里程碑 | `ppt_zhuge: +2, hanxin_jiang: +1` |
| B | 不管了先开干，在实践中摸索 | `liubamen: +3` |
| C | 头脑风暴，想出十个天马行空的点子再筛选 | `taibai_xian: +3` |
| D | 安排最合适的人去做最合适的部分 | `hanxin_jiang: +3` |
| E | 默默接下最苦最累的部分，保证项目能落地 | `laoniu_chen: +3` |

**Q14：领导让你负责带一个新人，你会怎么带？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 制定一份详细的新人培养计划和里程碑 | `ppt_zhuge: +2, shangyang_pai: +1` |
| B | 直接丢任务给TA，在实践中成长最快 | `liubamen: +3` |
| C | 先了解新人的特点和擅长领域，因材施教 | `hanxin_jiang: +3` |
| D | 把自己积累的经验资料都整理给TA | `mengzi_ji: +3, laoniu_chen: +2` |
| E | 先带TA认识团队里所有关键人物 | `suqin_heishou: +3` |

#### 维度三：价值追求（value）

**Q15：以下哪种工作状态最让你有成就感？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 做出了一份让老板拍案叫绝的战略方案 | `ppt_zhuge: +3` |
| B | 顺利完成了一个所有人都觉得不可能的任务 | `liubamen: +3` |
| C | 做出了一个技术上无可挑剔的作品 | `luban_jiang: +3` |
| D | 成功化解了一场团队危机 | `zhongyong_dao: +3` |
| E | 带领团队打赢了一场漂亮的战役 | `hanxin_jiang: +3` |
| F | 想出了一个让所有人惊艳的创意方案 | `taibai_xian: +3` |

**Q16：如果可以自由选择，你希望你的工作？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 能影响公司方向和战略 | `ppt_zhuge: +3` |
| B | 有挑战性的目标，达成后有明确回报 | `liubamen: +3` |
| C | 能接触不同领域的人和事，拓展人脉 | `suqin_heishou: +3` |
| D | 能不断学习新知识，保持成长 | `mengzi_ji: +3` |
| E | 能带团队，有决策权和影响力 | `hanxin_jiang: +3` |

**Q17：你怎么看待996？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 如果是做战略规划，偶尔可以接受 | `ppt_zhuge: +1` |
| B | 只要KPI达标，什么方式都行 | `liubamen: +2` |
| C | 坚决反对，这是对效率的最大讽刺 | `xiaoyao_xian: +3` |
| D | 关键看投入产出比，如果是为了打磨精品可以接受 | `luban_jiang: +2` |
| E | 如果是为自己负责的项目，付出多少都值得 | `laoniu_chen: +3` |
| F | 重点不是工作时间，而是领导怎么看你 | `heshen_shu: +2` |

**Q18：年终评优，你最想获得什么称号？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 最佳战略贡献奖 | `ppt_zhuge: +3` |
| B | 最强执行力奖 | `liubamen: +3` |
| C | 最佳技术匠心奖 | `luban_jiang: +3` |
| D | 最具洞察力奖 | `guiguzi_mou: +3` |
| E | 最佳团队领袖奖 | `hanxin_jiang: +3` |
| F | 最具创意奖 | `taibai_xian: +3` |
| G | 最默默奉献奖 | `laoniu_chen: +3` |
| H | 最灵通消息奖 | `jinyi_wei: +3` |
| I | 最高情商奖 | `heshen_shu: +3` |

**Q19：你理想中的团队是怎样的？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 有清晰的战略方向，大家劲往一处使 | `ppt_zhuge: +2` |
| B | 执行力爆表，说干就干 | `liubamen: +3` |
| C | 人际关系融洽，互帮互助 | `suqin_heishou: +3` |
| D | 和而不同，求同存异 | `zhongyong_dao: +3` |
| E | 每个人都有明确的定位，各司其职 | `hanxin_jiang: +3` |

**Q20：升职和加薪只能选一个，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 升职，更高的职位意味着更大的影响力 | `ppt_zhuge: +2, hanxin_jiang: +2` |
| B | 加薪，实打实的回报最重要 | `liubamen: +3` |
| C | 升职，能管理更多人、获取更多信息 | `jinyi_wei: +3` |
| D | 升职，权力大了才能推动更大的改革 | `shangyang_pai: +3` |
| E | 加薪就好，升职意味着更多压力和是非 | `xiaoyao_xian: +2, laoniu_chen: +1` |
| F | 都不急，先把本事学到手再说 | `mengzi_ji: +3` |

**Q21：以下哪种情况最让你受不了？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 方向不清晰，团队像无头苍蝇 | `ppt_zhuge: +3` |
| B | 规则朝令夕改，刚做好的东西又要推翻 | `shangyang_pai: +3` |
| C | 团队内部勾心斗角，互相拆台 | `zhongyong_dao: +3` |
| D | 做了很多事但功劳被别人抢走 | `laoniu_chen: +3` |
| E | 好创意被埋没，只能做无聊的重复劳动 | `taibai_xian: +3` |

#### 维度四：危机处理（crisis）

**Q22：项目即将延期，你第一反应是？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 立即整理一份补救方案PPT，带上ABC三个选项 | `ppt_zhuge: +3` |
| B | 加班搞定，自己扛下来 | `liubamen: +3` |
| C | 评估一下延期的影响，也许没那么严重 | `xiaoyao_xian: +3` |
| D | 分析延期的根本原因，确保不再犯 | `shangyang_pai: +2, guiguzi_mou: +2` |
| E | 协调各方资源，看看能不能借力解决 | `suqin_heishou: +3` |
| F | 重新调配团队，把最合适的人放到最关键的位置 | `hanxin_jiang: +3` |

**Q23：同事甩锅给你，你怎么办？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 用邮件和聊天记录，整理一份完整的时间线 | `ppt_zhuge: +2, yanguan_xia: +2` |
| B | 直接怼回去，据理力争 | `liubamen: +2, yanguan_xia: +1` |
| C | 大事化小，小事化了 | `xiaoyao_xian: +3` |
| D | 建议完善责任划分制度，从根本上杜绝甩锅 | `shangyang_pai: +3` |
| E | 先忍了，但记住这件事，关键时刻用得上 | `jinyi_wei: +3` |

**Q24：公司突然宣布重大调整（裁员/重组），你？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 快速分析形势，制定应对策略 | `ppt_zhuge: +3` |
| B | 先确保手头工作不受影响 | `liubamen: +2, laoniu_chen: +2` |
| C | 淡定，兵来将挡水来土掩 | `xiaoyao_xian: +3` |
| D | 第一时间联系各路朋友，了解内幕消息 | `suqin_heishou: +3, jinyi_wei: +2` |
| E | 立即评估团队哪些人要留、哪些事要做 | `hanxin_jiang: +3` |

**Q25：老板在会上提出了一个你明知不可行的方案，你？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 会后单独找老板，带着数据和替代方案 | `ppt_zhuge: +3` |
| B | 先执行，边做边调整 | `liubamen: +2` |
| C | 点头称是，但按自己的方式来 | `xiaoyao_xian: +3` |
| D | 当场委婉地指出问题 | `yanguan_xia: +3` |
| E | 提出一个折中方案，兼顾老板意图和可行性 | `zhongyong_dao: +3` |
| F | 先顺着老板的意思说，再巧妙引导到可行方向 | `heshen_shu: +3` |

**Q26：你的项目被砍了，你怎么面对？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 总结复盘，准备下一个项目的提案 | `ppt_zhuge: +3` |
| B | 很沮丧但迅速投入下一个任务 | `liubamen: +2` |
| C | 正好，可以休息一下 | `xiaoyao_xian: +3` |
| D | 利用空闲时间学习新技术，提升自己 | `mengzi_ji: +3` |
| E | 深入分析被砍的深层原因，看透背后的逻辑 | `guiguzi_mou: +3` |

**Q27：团队里有两个人起了严重冲突，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 分析冲突的根源，给出系统性的解决方案 | `guiguzi_mou: +3` |
| B | 直接把他们叫到一起，当面把话说清楚 | `liubamen: +3` |
| C | 先分别跟两人聊，了解各自的想法再调解 | `zhongyong_dao: +3` |
| D | 根据两人的特点重新调整分工，从根本上减少摩擦 | `hanxin_jiang: +3` |
| E | 了解一下来龙去脉，掌握一手信息 | `jinyi_wei: +3` |

**Q28：你发现公司有个制度明显不合理，你会？**

| 选项 | 文字 | 得分 |
|------|------|------|
| A | 收集数据和案例，写一份详细的改革提案 | `shangyang_pai: +3` |
| B | 直接在会议上提出来 | `yanguan_xia: +3` |
| C | 先摸清这个制度是谁定的、为什么定的，再行动 | `heshen_shu: +3` |
| D | 不管了，默默遵守，慢慢熬 | `laoniu_chen: +3` |
| E | 想一个创新的替代方案，让大家自然地过渡到新方式 | `taibai_xian: +2, shangyang_pai: +1` |

### 5.5 评分算法

```javascript
// 前端评分算法（替代云函数 submitAssessment）
function calculateResult(answers) {
  // 1. 初始化计分器（15个角色）
  const scores = { ppt_zhuge: 0, liubamen: 0, xiaoyao_xian: 0, yanguan_xia: 0, shangyang_pai: 0, suqin_heishou: 0, luban_jiang: 0, guiguzi_mou: 0, zhongyong_dao: 0, mengzi_ji: 0, hanxin_jiang: 0, taibai_xian: 0, laoniu_chen: 0, jinyi_wei: 0, heshen_shu: 0 }

  // 2. 遍历28道题的答案，累加各选项对应的角色得分
  answers.forEach((optionIndex, questionIndex) => {
    const question = questions[questionIndex]
    const option = question.options[optionIndex]
    for (const [role, score] of Object.entries(option.scores)) {
      scores[role] = (scores[role] || 0) + score
    }
  })

  // 3. 找出得分最高的角色作为匹配结果
  let maxScore = -1
  let matchedRole = null
  for (const [roleId, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score
      matchedRole = roleId
    }
  }

  // 4. 若出现并列最高分，按以下优先级处理：
  //    - 检查各维度得分倾向
  //    - 选择在各维度得分差异最大的角色
  const tiedRoles = Object.entries(scores).filter(([_, s]) => s === maxScore)
  if (tiedRoles.length > 1) {
    matchedRole = breakTie(answers, tiedRoles)
  }

  // 5. 保存到本地 Storage
  const result = {
    role: matchedRole,
    roleName: getRoleById(matchedRole).name,
    roleScores: scores,
    assessedAt: new Date().toISOString()
  }
  wx.setStorageSync('assessmentResult', result)

  return result
}
```

---

## 六、工具箱模块详细设计

### 6.1 每日黄历·职场版

**数据来源**：纯前端算法，以日期为种子从预置池中生成（无云数据库依赖）

**宜忌事项库**（内嵌于 `data/almanac.js`）：

宜事项池（`goodPool`）：
```
["汇报工作", "推进项目", "写周报", "提加薪", "请客户吃饭",
 "启动新项目", "团建活动", "学新技能", "约老板喝咖啡", "发朋友圈展示成果",
 "整理工位", "备份文件", "做年度规划", "申请资源", "跨部门沟通"]
```

忌事项池（`badPool`）：
```
["提离职", "开需求会", "背锅", "和某位同事沟通", "加班",
 "发邮件给大老板", "做重要决定", "提交代码", "面试新人", "请假",
 "和产品经理争论", "在群里发言", "承诺deadline", "转发行业负面新闻"]
```

**冲煞模板**（内嵌于 `data/almanac.js`）：
```
"今日不宜与属'{role}'的同事发生正面冲突。"
"今日'{department}'部门气场较强，绕道走。"
"今日与'{zodiac}'属相的同事合作需谨慎。"
```

**生成算法**：
```javascript
// 以日期字符串为种子的确定性随机，同一天结果一致
function hashDate(dateStr) {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash) + dateStr.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}
```

### 6.2 老板心情气象台

**输入参数**：
- 老板星座（12选1）
- 老板生肖（12选1）
- 老板MBTI（16选1）
- 今日日期

**数据存储**：老板信息保存在 `wx.setStorageSync('bossInfo', ...)` 中，下次打开自动填充。

**天气类型**：`晴空万里` / `多云转晴` / `多云` / `阴天` / `雷阵雨` / `狂风暴雨` / `雾霾` / `雨后彩虹`

**输出结构**：
```json
{
  "weather": "多云转晴",
  "temperature": "26°C",
  "moodLevel": 4,
  "suggestion": "宜提加薪，忌请假",
  "avoid": "今日老板可能关注项目进度，提前准备好进度汇报",
  "forecast": "上午心情一般（可能有早会），下午转为晴朗，建议下午2-4点找老板沟通",
  "tips": "今日宜穿正式一些，老板可能会突然召见"
}
```

### 6.3 天命签文

**数据来源**：签文预置 30-50 条，内嵌于 `data/fortunes.js`

**签位概率分布**：

| 签位 | 概率 | 签诗示例 |
|------|------|---------|
| 上上签 | 5% | 鹏程万里任翱翔，职场风云你称王 |
| 上签 | 20% | 山重水复疑无路，柳暗花明又一村 |
| 中签 | 40% | 路漫漫其修远兮，吾将上下而求索 |
| 下签 | 25% | 风萧萧兮易水寒，项目一去兮不复还 |
| 下下签 | 10% | 屋漏偏逢连夜雨，需求改到三更鼓 |

**每日限抽**：通过 `wx.getStorageSync('fortuneRecord')` 检查今日是否已抽签，已抽则直接返回之前的结果。

**解签模板**（中签示例）：
```
签诗：路漫漫其修远兮，吾将上下而求索。
解签：今日工作虽有波折，但坚持不懈终有所获。
职场解读：今天可能遇到一些阻碍，但不要气馁，这正是考验你的时候。
建议：保持耐心，专注手头的工作，下午会有转机。
古人智慧：屈原《离骚》——在逆境中保持初心，终会看到曙光。
```

---

## 七、古今职场对对碰（预设内容展示）

> 注意：无后端服务，此处改为预设话题的内容展示，用户无法发布回答，但可以查看各角色的预设回答。

### 7.1 预设话题（内嵌数据）

```json
[
  {
    "title": "如果你的老板是秦始皇，你作为PPT诸葛该如何汇报？",
    "scenario": "你准备了三个月的项目方案要向'始皇'汇报，但听说上一个提反对意见的同事已经被'坑'了...",
    "answers": {
      "ppt_zhuge": "先上一张'统一六国'的战略地图，告诉始皇这个方案能帮他统一行业...",
      "liubamen": "直接列出三个可执行的方案，附上时间表，始皇最恨磨叽...",
      "xiaoyao_xian": "先把汇报做成'沉浸式体验'，让始皇觉得有趣再说正事...",
      "yanguan_xia": "在方案中加入风险评估，提醒始皇当年的焚书坑儒教训...",
      "shangyang_pai": "建议改革汇报制度，让所有项目都走标准流程..."
    }
  },
  {
    "title": "六扇门卷王穿越到古代，会如何完成KPI？",
    "scenario": "你穿越到了大明王朝的六扇门，皇上要求你一个月内侦破100个大案...",
    "answers": {
      "ppt_zhuge": "先制定详细的侦破计划和分工方案，提高整体效率...",
      "liubamen": "一个月100个案子？没问题！按优先级排好，日夜不休开干...",
      "xiaoyao_xian": "先看看有没有什么'快速结案'的规则可以利用...",
      "yanguan_xia": "指出100个案子一个月不现实，建议重新评估...",
      "shangyang_pai": "建立一套标准化的办案流程，让效率翻倍..."
    }
  },
  {
    "title": "逍遥摸鱼仙在商鞅变法团队里如何生存？",
    "scenario": "你所在的部门来了一位新领导，要推行996制度和严格的KPI考核...",
    "answers": {
      "ppt_zhuge": "制定一个'平衡改革'方案，让效率提升的同时不增加工时...",
      "liubamen": "拥抱变化，第一个提交KPI达标报告...",
      "xiaoyao_xian": "表面上积极响应，实际找到最省力的达标方式...",
      "yanguan_xia": "私下向HR反馈996的合规风险...",
      "shangyang_pai": "帮助新领导优化改革方案，减少不必要的加班..."
    }
  },
  {
    "title": "言官谏言侠如何面对'和珅'型同事？",
    "scenario": "你发现一位深受老板信任的同事在项目中虚报数据...",
    "answers": {
      "ppt_zhuge": "整理一份完整的数据对比报告，在合适时机向老板展示...",
      "liubamen": "直接收集证据，找老板当面汇报...",
      "xiaoyao_xian": "暗中记录，但不主动挑事，保护自己...",
      "yanguan_xia": "准备好详实的证据链，通过正式渠道举报...",
      "shangyang_pai": "建议建立数据审计制度，从根本上防止此类问题..."
    }
  }
]
```

---

## 八、AI模块详细设计

### 8.1 AI模拟对线

**实现方式**：前端通过 `wx.request` 直接调用第三方 AI API（如 OpenAI、文心一言、通义千问等）

**场景预设**（内嵌于 `data/scenarios.js`）：

```json
[
  { "id": "reject_request", "title": "拒绝同事不合理请求" },
  { "id": "ask_raise", "title": "向老板提加薪" },
  { "id": "handle_blame", "title": "被甩锅了怎么办" },
  { "id": "reject_overtime", "title": "拒绝无效加班" },
  { "id": "resign_gracefully", "title": "优雅地提离职" },
  { "id": "handle_gossip", "title": "应对职场八卦" },
  { "id": "negotiate_deadline", "title": "和产品经理砍需求" },
  { "id": "team_conflict", "title": "处理团队冲突" }
]
```

**Prompt 模板**：

```
你是一个职场角色扮演AI。用户的天命角色是「{role.name}」，
角色特点：{role.verdict}

当前场景：{scenario}
用户面临的问题：{userInput}

请你：
1. 扮演对方的角色，模拟与用户对话
2. 根据用户的天命角色特点，给出高情商的回复建议
3. 回复要有趣且实用，可以适当引用古代典故
4. 保持对话的趣味性，古今结合

请以对话形式回复。
```

**API 配置**（在 `config.js` 中）：
```javascript
module.exports = {
  aiApiUrl: 'https://your-ai-api-endpoint.com/chat',
  aiApiKey: ''  // 用户自行配置，或使用免费额度
}
```

> 备选方案：如不想依赖外部 AI API，可改为预设模板回复模式。根据 `角色 + 场景` 组合，从预置的回答库中匹配返回，实现零网络依赖。

---

## 九、UI设计规范

### 9.1 设计风格

- **主风格**：古风 + 现代扁平融合
- **主色调**：深蓝背景 `#16213e` + 金色强调 `#e2b968`
- **辅助色**：`#1a1a2e`（背景）、`#0f3460`（卡片）、`#e94560`（警示）
- **字体**：系统默认，标题使用衬线体风格（`serif`）
- **圆角**：卡片 `16rpx`，按钮 `32rpx`

### 9.2 首页布局

```
┌─────────────────────────┐
│     职场天命 · Logo      │  <- 古风水墨标题
├─────────────────────────┤
│                         │
│   ┌─────────────────┐   │
│   │  天命角色插画    │   │  <- 角色主视觉（未测评显示引导图）
│   │                 │   │
│   └─────────────────┘   │
│                         │
│   测测你的职场天命角色   │  <- 核心CTA按钮
│   [ 开始天命测评 ]       │
│                         │
├─────────────────────────┤
│   ┌───────┐ ┌───────┐  │
│   │每日黄历│ │天命签文│  │  <- 快捷入口
│   └───────┘ └───────┘  │
│   ┌───────┐ ┌───────┐  │
│   │老板气象│ │AI对线  │  │
│   └───────┘ └───────┘  │
└─────────────────────────┘
```

### 9.3 测评结果页布局

```
┌─────────────────────────┐
│                         │
│   ┌─────────────────┐   │
│   │  角色融合插画    │   │  <- 全屏角色插画
│   │                 │   │
│   └─────────────────┘   │
│                         │
│    天命·PPT诸葛          │  <- 角色名（金色大字）
│    运筹帷幄之中...       │  <- 角色判词
│                         │
│   ┌─────────────────┐   │
│   │   能力雷达图      │   │  <- canvas 绘制
│   └─────────────────┘   │
│                         │
│   职场生存指南           │
│   • 建议1               │
│   • 建议2               │
│   • 建议3               │
│                         │
│   [ 分享给好友 ]         │  <- 生成分享海报
│   [ 重新测评 ]           │
└─────────────────────────┘
```

---

## 十、分享与传播设计

### 10.1 分享海报

**生成方式**：Canvas 绘制，包含以下元素：
- 角色插画（居中，使用本地图片）
- 角色名称（金色大字）
- 角色判词（节选）
- 小程序码（右下角）
- 标语："测测你的职场天命角色"

### 10.2 分享卡片配置

```javascript
// 页面 onShareAppMessage
onShareAppMessage() {
  return {
    title: `我的职场天命是「${this.data.role.name}」，快来测测你的！`,
    path: '/pages/index/index?from=share',
    imageUrl: this.data.role.shareImage
  }
}
```

---

## 十一、本地资源文件结构

```
images/
├── tab/                      # TabBar图标
│   ├── destiny.png
│   ├── destiny-active.png
│   ├── toolbox.png
│   └── toolbox-active.png
├── roles/                    # 角色资源（本地图片）
│   ├── ppt_zhuge.png        # 角色插画
│   ├── ppt_zhuge_icon.png   # 角色图标
│   ├── ppt_zhuge_share.png  # 分享图
│   ├── liubamen.png
│   ├── liubamen_icon.png
│   ├── liubamen_share.png
│   ├── xiaoyao_xian.png
│   ├── xiaoyao_xian_icon.png
│   ├── xiaoyao_xian_share.png
│   ├── yanguan_xia.png
│   ├── yanguan_xia_icon.png
│   ├── yanguan_xia_share.png
│   ├── shangyang_pai.png
│   ├── shangyang_pai_icon.png
│   └── shangyang_pai_share.png
├── almanac/                  # 黄历资源
│   └── icons/               # 宜忌图标
├── fortune/                  # 签文资源
│   └── backgrounds/         # 签文背景图
└── share/                    # 分享素材
    └── templates/           # 海报模板

data/
├── roles.js                  # 15个角色完整定义
├── questions.js              # 28道测评题目
├── fortunes.js               # 签文库（30-50条）
├── almanac.js                # 黄历宜忌池 + 冲煞模板
├── bossWeather.js            # 老板心情生成算法
└── scenarios.js              # AI对线场景 + 预设话题

utils/
├── assessment.js             # 测评计算逻辑
├── almanac.js                # 黄历生成逻辑
├── bossWeather.js            # 老板心情生成逻辑
├── fortune.js                # 签文抽取逻辑
├── aiApi.js                  # AI API 调用
├── storage.js                # Storage 读写封装
└── random.js                 # 确定性随机数（日期种子）

config.js                     # 全局配置（AI API地址等）
```

---

## 十二、开发优先级与里程碑

### P0 - 核心功能（必须完成）

1. 天命角色测评（答题 → 前端评分 → 结果展示）
2. 测评结果分享海报
3. 15个角色的完整数据（题目、角色设定、本地插画）
4. `data/` 目录下的数据模块文件

### P1 - 日活工具（第二阶段）

5. 每日黄历·职场版（纯前端算法）
6. 天命签文（本地数据 + Storage 每日限抽）
7. 老板心情气象台（纯前端算法 + 本地保存老板信息）

### P2 - 内容展示（第三阶段）

8. 古今职场对对碰（预设话题 + 预设角色回答，只读展示）
9. 角色详情页完善

### P3 - AI增值（第四阶段，可选）

10. AI模拟对线（需要外部 AI API 支持）
11. 备选：预设模板回复模式（零网络依赖）

---

## 十三、与云开发版本的主要差异

| 功能 | 云开发版本 | 纯前端版本 |
|------|-----------|-----------|
| 用户登录 | 微信登录，获取 openid | 无需登录，匿名使用 |
| 数据存储 | 云数据库 | 本地 Storage |
| 测评逻辑 | 云函数计算 | 前端 JS 计算 |
| 题目数据 | 云数据库查询 | 内嵌 JS 模块 |
| 角色数据 | 云数据库查询 | 内嵌 JS 模块 |
| 图片资源 | 云存储 | 本地 images/ 目录 |
| 签文抽取 | 云函数 + 云数据库 | 前端算法 + 本地数据 |
| 黄历生成 | 云函数 | 前端算法 |
| 老板心情 | 云函数 | 前端算法 |
| 社区功能 | 完整（故事、话题、排行榜） | 移除（依赖后端） |
| 天命榜 | 实时聚合查询 | 移除（依赖后端） |
| 职场故事 | 用户发布 + 审核 | 移除（依赖后端） |
| AI功能 | 云函数调用 API | 前端直接调用 API |
| 内容安全 | 云函数调用微信安全API | 移除（无用户生成内容） |
| 分享海报 | Canvas（相同） | Canvas（相同） |
| 数据持久性 | 服务端永久存储 | 本地 Storage（清除缓存即丢失） |
| 服务端成本 | 云开发资源费用 | 零服务端成本 |

---

## 十四、关键注意事项

1. **包体积**：所有图片资源内嵌，需注意小程序 2MB 包大小限制。角色插画建议使用压缩后的图片或考虑使用分包加载。
2. **数据持久性**：用户清除小程序缓存后，测评结果和抽签记录会丢失。可考虑引导用户截图保存。
3. **包体积优化**：如果图片资源过大，可使用分包加载（`subPackages`），将工具箱和AI页面放入分包。
4. **分享裂变**：结果页必须突出分享引导，这是小程序增长的核心。
5. **每日限制**：签文每日限抽一次，通过本地 Storage 按日期判断。
6. **AI API**：如需使用 AI 功能，需在 `config.js` 中配置 API 地址和密钥。建议同时提供预设模板回复作为降级方案。
7. **错误处理**：AI 请求需设置超时和错误提示，网络不可用时降级为预设回复。
8. **重新测评**：用户可随时重新测评，覆盖 Storage 中的旧结果。
