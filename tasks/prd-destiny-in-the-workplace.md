# PRD: 职场天命（Destiny in the Workplace）- 微信小程序

## 1. Introduction/Overview

**职场天命** 是一款纯前端微信小程序，核心玩法为"古今职场性格测评"——用户回答 28 道趣味题目后，匹配 15 个古代-现代融合的职场角色之一（如"天命·PPT诸葛"、"天命·六扇门卷王"等）。此外提供每日黄历·职场版、天命签文、老板心情气象台、AI模拟对线（预设模板）等日活工具。

**核心约束**：
- 纯前端，零服务端依赖，无云函数/云数据库/云存储
- 无用户登录，无需注册，打开即用
- 所有数据内嵌于小程序包或本地 `wx.Storage`
- AI 模块使用预设模板匹配，零网络依赖
- 部署简单，上传即可使用，无服务端成本

**设计风格**：古风 + 现代扁平融合，深蓝背景 `#16213e` + 金色强调 `#e2b968`。

---

## 2. Goals

- 实现完整的 28 题四维测评体系，匹配 15 个角色并展示结果
- 实现 Canvas 能力雷达图绘制
- 实现分享海报 Canvas 生成
- 实现每日黄历·职场版（纯前端日期种子算法）
- 实现天命签文抽取（本地数据 + Storage 每日限抽）
- 实现老板心情气象台（纯前端算法 + 本地保存老板信息）
- 实现 AI 模拟对线（预设模板匹配，零网络依赖）
- 全部功能完整可用，UI 完整实现含动画效果

---

## 3. User Stories

### US-001: 项目初始化与全局配置
**Description:** 作为 AI 代理，我需要先创建项目基础结构和全局配置，为后续开发奠定基础。

**Acceptance Criteria:**
- [ ] `app.js`、`app.json`、`app.wxss` 按规范创建，`app.json` 包含所有页面路由和 TabBar 配置
- [ ] `config.js` 全局配置文件创建完成
- [ ] `sitemap.json` 配置正确
- [ ] TabBar 页面包含：天命（`pages/index/index`）、工具箱（`pages/toolbox/index`）
- [ ] 非 TabBar 页面路由全部注册：assessment、result、result/detail、toolbox/almanac、toolbox/bossWeather、toolbox/fortune、ai/chat
- [ ] 全局样式 `app.wxss` 设置深蓝背景色系

### US-002: 数据层 - 角色数据模块
**Description:** 作为 AI 代理，我需要创建 `data/roles.js`，内嵌 15 个角色的完整定义。

**Acceptance Criteria:**
- [ ] `data/roles.js` 导出包含 15 个角色的数组
- [ ] 每个角色包含：roleId、name、title、verdict、ancientRef、modernRef、abilities（6维）、survivalGuide（4条）、color
- [ ] 15 个角色 ID 为：ppt_zhuge、liubamen、xiaoyao_xian、yanguan_xia、shangyang_pai、suqin_heishou、luban_jiang、guiguzi_mou、zhongyong_dao、mengzi_ji、hanxin_jiang、taibai_xian、laoniu_chen、jinyi_wei、heshen_shu
- [ ] abilities 包含 6 个维度：strategy、execution、communication、creativity、adaptability、stress（0-100）
- [ ] 可通过 `getRoleById(roleId)` 函数查询角色

### US-003: 数据层 - 测评题目模块
**Description:** 作为 AI 代理，我需要创建 `data/questions.js`，内嵌 28 道测评题目。

**Acceptance Criteria:**
- [ ] `data/questions.js` 导出包含 28 道题目的数组
- [ ] 题目按 4 个维度分组：communication（Q1-Q7）、execution（Q8-Q14）、value（Q15-Q21）、crisis（Q22-Q28）
- [ ] 每道题包含：id（1-28）、dimension、text、options（数组）
- [ ] 每个 option 包含：text、scores（对象，键为 roleId，值为加分）、tag
- [ ] scores 值完全按照 developer.md 中的题目设计表
- [ ] 提供 `shuffleWithinDimension()` 函数，可打乱同维度内题目顺序

### US-004: 数据层 - 签文库模块
**Description:** 作为 AI 代理，我需要创建 `data/fortunes.js`，内嵌 30-50 条签文。

**Acceptance Criteria:**
- [ ] `data/fortunes.js` 导出包含签文的数组
- [ ] 每条签文包含：id、level（上上签/上签/中签/下签/下下签）、poem、interpretation、advice、ancientWisdom、weight
- [ ] 签位概率分布：上上签 5%、上签 20%、中签 40%、下签 25%、下下签 10%
- [ ] weight 值根据概率分布设定
- [ ] 总签文数不少于 30 条

### US-005: 数据层 - 黄历与老板心情数据模块
**Description:** 作为 AI 代理，我需要创建 `data/almanac.js` 和 `data/bossWeather.js`。

**Acceptance Criteria:**
- [ ] `data/almanac.js` 导出 goodPool（宜事项池）、badPool（忌事项池）、clashTemplates（冲煞模板）
- [ ] goodPool 至少 15 项，badPool 至少 14 项，clashTemplates 至少 3 条模板
- [ ] `data/bossWeather.js` 导出天气类型数组、心情描述模板、建议模板等
- [ ] 天气类型包含：晴空万里、多云转晴、多云、阴天、雷阵雨、狂风暴雨、雾霾、雨后彩虹

### US-006: 数据层 - AI 场景与预设回复模块
**Description:** 作为 AI 代理，我需要创建 `data/scenarios.js`，包含场景预设和预设回复库。

**Acceptance Criteria:**
- [ ] `data/scenarios.js` 导出场景列表，包含 8 个场景：reject_request、ask_raise、handle_blame、reject_overtime、resign_gracefully、handle_gossip、negotiate_deadline、team_conflict
- [ ] 每个场景包含：id、title
- [ ] 导出预设回复库 `presetReplies`，按 `场景ID + roleId` 组合索引
- [ ] 预设回复库覆盖所有 15 角色 x 8 场景 = 120 个组合（至少每个场景有 5-8 个角色的回复，其余可复用模板）
- [ ] 每条预设回复包含：greeting（开场白）、dialogue（对话内容）、advice（建议）、quote（古文引用）

### US-007: 工具层 - 通用工具模块
**Description:** 作为 AI 代理，我需要创建通用工具函数模块。

**Acceptance Criteria:**
- [ ] `utils/random.js` - 确定性伪随机数生成器，以日期字符串为种子，同一天同一种子返回相同结果
- [ ] `utils/storage.js` - Storage 读写封装，提供 get/set/remove 方法，处理异常
- [ ] `random.js` 提供 `hashDate(dateStr)` 和 `seededRandom(seed)` 函数

### US-008: 工具层 - 测评计算逻辑
**Description:** 作为 AI 代理，我需要创建 `utils/assessment.js`，实现前端测评评分算法。

**Acceptance Criteria:**
- [ ] `submitAssessment(answers)` 函数：遍历 28 道题答案，按 option.scores 累加各角色得分
- [ ] 找出最高分角色作为匹配结果
- [ ] 并列最高分时调用 `breakTie()` 按维度得分差异打破平局
- [ ] 结果保存到 `wx.setStorageSync('assessmentResult', result)`
- [ ] 返回结构包含：role、roleName、scores（四维）、roleScores（15角色）、assessedAt
- [ ] `getQuestions()` 函数返回打乱后的题目列表
- [ ] `getRoleById(roleId)` 查询角色详情

### US-009: 工具层 - 黄历生成逻辑
**Description:** 作为 AI 代理，我需要创建 `utils/almanac.js`，实现纯前端黄历生成算法。

**Acceptance Criteria:**
- [ ] `getAlmanac(date)` 以日期为种子，确定性生成当日黄历
- [ ] 从 goodPool 抽取 3-5 项宜事项
- [ ] 从 badPool 抽取 2-4 项忌事项
- [ ] 生成冲煞提示（从 clashTemplates 中按种子选择并填充模板变量）
- [ ] 生成综合运势评级和古人智慧
- [ ] 同一日期始终返回相同结果

### US-010: 工具层 - 老板心情生成逻辑
**Description:** 作为 AI 代理，我需要创建 `utils/bossWeather.js`，实现纯前端老板心情算法。

**Acceptance Criteria:**
- [ ] `getBossWeather(bossInfo)` 接收 bossInfo（zodiac、constellation、mbti）
- [ ] 结合当日日期种子 + 老板星座/生肖/MBTI 组合计算心情
- [ ] 返回结构包含：weather、temperature、moodLevel（1-5）、suggestion、avoid、forecast、tips
- [ ] 纯算法生成，无网络请求
- [ ] 同一天同一 bossInfo 返回相同结果

### US-011: 工具层 - 签文抽取逻辑
**Description:** 作为 AI 代理，我需要创建 `utils/fortune.js`，实现签文抽取逻辑。

**Acceptance Criteria:**
- [ ] `drawFortune()` 检查 Storage 中今日是否已抽签（`fortuneRecord`）
- [ ] 已抽签则直接返回已有结果（`alreadyDrawn: true`）
- [ ] 未抽签则按 weight 加权随机抽取一条签文
- [ ] 新抽取的签文记录到 Storage（`{ date, fortune }`）
- [ ] 返回结构：`{ fortune, alreadyDrawn }`

### US-012: 页面 - 首页（天命 Tab）
**Description:** 作为用户，打开小程序后看到首页，可以开始测评或进入工具箱。

**Acceptance Criteria:**
- [ ] 古风水墨标题"职场天命"
- [ ] 已测评：显示天命角色插画、角色名、判词，可查看详情或重新测评
- [ ] 未测评：显示引导图和"测测你的职场天命角色"文案
- [ ] "开始天命测评"CTA 按钮，点击跳转测评页
- [ ] 4 个快捷入口卡片：每日黄历、天命签文、老板气象、AI对线（2x2 网格布局）
- [ ] 快捷入口点击跳转对应页面
- [ ] 从 Storage 读取 `assessmentResult` 判断是否已测评
- [ ] 整体深蓝背景 + 金色强调色，古风视觉风格
- [ ] 支持 `onShareAppMessage` 分享配置

### US-013: 页面 - 测评答题页
**Description:** 作为用户，我需要逐题回答 28 道测评题目。

**Acceptance Criteria:**
- [ ] 从 `utils/assessment.js` 获取打乱后的题目列表
- [ ] 顶部显示进度条（当前题号/28）
- [ ] 每次显示一道题，展示题目文字和选项列表
- [ ] 选择选项后自动跳转下一题（带过渡动画）
- [ ] 支持返回上一题修改答案
- [ ] 最后一题完成后自动提交并跳转结果页
- [ ] 调用 `submitAssessment(answers)` 计算结果
- [ ] 页面不可被分享（无需分享配置）
- [ ] 答题过程有古风主题背景

### US-014: 页面 - 测评结果页
**Description:** 作为用户，完成测评后看到我的天命角色结果。

**Acceptance Criteria:**
- [ ] 全屏展示角色插画区域
- [ ] 角色名称以金色大字显示
- [ ] 角色判词（title + verdict）展示
- [ ] Canvas 绘制能力雷达图（6 维：strategy、execution、communication、creativity、adaptability、stress）
- [ ] 雷达图使用角色主题色绘制
- [ ] 展示 4 条职场生存指南（survivalGuide）
- [ ] "分享给好友"按钮，触发分享卡片
- [ ] "生成分享海报"按钮，Canvas 绘制海报并保存到相册
- [ ] "重新测评"按钮，跳转测评页
- [ ] "查看详情"按钮，跳转角色详情页
- [ ] 分享海报包含：角色插画、角色名、判词节选、小程序码占位、"测测你的职场天命角色"标语
- [ ] `onShareAppMessage` 返回包含角色名的分享标题

### US-015: 页面 - 角色详情页
**Description:** 作为用户，我想查看某个角色的完整信息。

**Acceptance Criteria:**
- [ ] 接收页面参数 roleId，从 `data/roles.js` 获取角色详情
- [ ] 展示角色名称、判词标题、判词全文
- [ ] 展示古代典故（ancientRef）和现代对应（modernRef）
- [ ] Canvas 绘制完整能力雷达图（带数值标签）
- [ ] 展示全部职场生存指南
- [ ] 使用角色主题色（color）作为页面强调色
- [ ] 页面导航标题显示角色名

### US-016: 页面 - 工具箱首页（工具箱 Tab）
**Description:** 作为用户，我进入工具箱页面，看到所有可用工具。

**Acceptance Criteria:**
- [ ] 展示 4 个工具入口卡片：每日黄历、天命签文、老板气象、AI对线
- [ ] 每个卡片包含工具图标、名称、简短描述
- [ ] 卡片点击跳转对应功能页面
- [ ] 整体古风 + 深蓝背景风格一致
- [ ] 每日黄历卡片显示今日简要运势提示

### US-017: 页面 - 每日黄历·职场版
**Description:** 作为用户，我查看今日职场黄历，了解宜忌事项。

**Acceptance Criteria:**
- [ ] 调用 `utils/almanac.js` 的 `getAlmanac(today)` 获取黄历数据
- [ ] 显示今日日期（公历 + 农历风格展示）
- [ ] "宜"区域：3-5 项宜事项，绿色标识
- [ ] "忌"区域：2-4 项忌事项，红色标识
- [ ] 冲煞提示区域
- [ ] 综合运势评级（五星或等级展示）
- [ ] 古人智慧名言
- [ ] 每日更新，同一天内容不变（确定性随机）
- [ ] 页面动画：宜忌事项入场动画

### US-018: 页面 - 天命签文
**Description:** 作为用户，我抽取今日签文，获取职场指引。

**Acceptance Criteria:**
- [ ] 签筒动画效果（摇签动画）
- [ ] 点击"抽签"按钮触发抽签
- [ ] 调用 `utils/fortune.js` 的 `drawFortune()`
- [ ] 已抽签时显示之前的结果，提示"今日已抽签"
- [ ] 签文展示：签位（上上/上/中/下/下下）、签诗、解签、建议、古人智慧
- [ ] 签位用不同颜色区分（上上签金色、上签绿色、中签蓝色、下签橙色、下下签红色）
- [ ] 签文背景使用古风签纸样式
- [ ] 支持分享签文给好友

### US-019: 页面 - 老板心情气象台
**Description:** 作为用户，我查看今日老板心情预报。

**Acceptance Criteria:**
- [ ] 首次进入显示老板信息填写表单：星座（12选1）、生肖（12选1）、MBTI（16选1）
- [ ] 填写后保存到 `wx.setStorageSync('bossInfo', ...)`
- [ ] 非首次进入自动填充已有信息，可修改
- [ ] "查看今日预报"按钮，调用 `utils/bossWeather.js` 的 `getBossWeather(bossInfo)`
- [ ] 天气图标 + 天气描述（如"多云转晴"）
- [ ] 温度显示（心情温度）
- [ ] 心情等级（1-5 星或表情）
- [ ] 今日建议（suggestion）
- [ ] 避坑指南（avoid）
- [ ] 分时段预报（forecast）
- [ ] 小贴士（tips）
- [ ] 天气动画效果（如晴天有太阳动画、雨天有雨滴动画）

### US-020: 页面 - AI 模拟对线
**Description:** 作为用户，我选择一个职场场景，获取预设的角色回复建议。

**Acceptance Criteria:**
- [ ] 从 `data/scenarios.js` 读取场景列表
- [ ] 展示 8 个场景卡片供选择
- [ ] 从 Storage 读取用户的天命角色（assessmentResult）
- [ ] 未测评时提示先完成测评
- [ ] 选择场景后，展示场景描述和"开始对线"按钮
- [ ] 点击开始后，从 `presetReplies[场景ID][roleId]` 获取预设回复
- [ ] 聊天对话式 UI 展示：对方消息 + 用户角色建议回复
- [ ] 对话包含：greeting（开场白）、多轮 dialogue（对话）、advice（建议）、quote（古文引用）
- [ ] 打字机效果逐字显示
- [ ] 支持"换个场景"重新选择

### US-021: TabBar 图标资源
**Description:** 作为 AI 代理，我需要提供 TabBar 所需的图标资源。

**Acceptance Criteria:**
- [ ] `images/tab/destiny.png` - 天命 Tab 图标（未选中）
- [ ] `images/tab/destiny-active.png` - 天命 Tab 图标（选中，金色）
- [ ] `images/tab/toolbox.png` - 工具箱 Tab 图标（未选中）
- [ ] `images/tab/toolbox-active.png` - 工具箱 Tab 图标（选中，金色）
- [ ] 所有图标为 PNG 格式，尺寸 81x81px

### US-022: 全局样式与主题系统
**Description:** 作为 AI 代理，我需要建立统一的样式主题系统。

**Acceptance Criteria:**
- [ ] `app.wxss` 定义全局 CSS 变量/类：主背景色 `#1a1a2e`、导航栏色 `#16213e`、金色强调 `#e2b968`
- [ ] 卡片样式：背景 `#0f3460`，圆角 `16rpx`
- [ ] 按钮样式：圆角 `32rpx`，金色渐变
- [ ] 标题字体风格：serif 衬线体
- [ ] 警示色：`#e94560`
- [ ] 文字颜色：主文字白色，辅助文字灰色

---

## 4. Functional Requirements

### 全局
- FR-1: 小程序无需登录，无需注册，打开即用
- FR-2: 所有数据存储于本地 `wx.Storage`，清除缓存后数据丢失
- FR-3: 全局主题为深蓝背景 + 金色强调的古风融合风格

### 测评模块
- FR-4: 提供 28 道四维测评题目（communication、execution、value、crisis 各 7 题）
- FR-5: 题目可按维度内打乱顺序
- FR-6: 选择选项后自动跳转下一题，支持返回修改
- FR-7: 前端计算 15 个角色得分，最高分角色为匹配结果
- FR-8: 并列最高分时按维度得分差异打破平局
- FR-9: 结果保存到 `assessmentResult` Storage key
- FR-10: 结果包含：role、roleName、scores、roleScores、assessedAt

### 结果展示
- FR-11: Canvas 绘制六维能力雷达图（strategy、execution、communication、creativity、adaptability、stress）
- FR-12: Canvas 生成分享海报，包含角色信息和小程序推广
- FR-13: 分享卡片标题包含角色名

### 每日黄历
- FR-14: 以日期字符串为种子的确定性伪随机算法生成黄历内容
- FR-15: 同一日期始终返回相同黄历结果
- FR-16: 生成 3-5 项宜事项和 2-4 项忌事项

### 天命签文
- FR-17: 按 weight 加权随机抽取签文
- FR-18: 每日限抽一次，通过 Storage 按日期判断
- FR-19: 已抽签时直接返回已存结果

### 老板心情气象台
- FR-20: 用户填写老板的星座、生肖、MBTI，保存到 Storage
- FR-21: 结合日期种子 + 老板信息组合计算心情
- FR-22: 返回天气、温度、心情等级、建议、避坑指南、分时段预报

### AI 模拟对线
- FR-23: 提供 8 个预设职场场景
- FR-24: 根据用户天命角色从预置回复库匹配回复
- FR-25: 聊天对话式 UI 展示，打字机效果
- FR-26: 零网络依赖，全部数据预置于本地

---

## 5. Non-Goals (Out of Scope)

- **不做**：用户登录/注册系统
- **不做**：后端服务器、云函数、云数据库、云存储
- **不做**：社区功能（故事、话题、用户互动）
- **不做**：排行榜/天命榜（依赖后端聚合）
- **不做**：外部 AI API 调用（全部使用预设模板）
- **不做**：用户生成内容（UGC）
- **不做**：内容安全审核（无用户生成内容）
- **不做**：简历分析功能
- **不做**：个人中心/用户 Profile 页面
- **不做**：付费功能/内购

---

## 6. Design Considerations

### 色彩体系
| 用途 | 色值 | 说明 |
|------|------|------|
| 页面背景 | `#1a1a2e` | 深蓝底色 |
| 导航栏背景 | `#16213e` | 深蓝色 |
| 卡片背景 | `#0f3460` | 稍浅深蓝 |
| 金色强调 | `#e2b968` | 按钮、标题高亮 |
| 警示色 | `#e94560` | 错误、忌事项 |
| 主文字 | `#ffffff` | 白色 |
| 辅助文字 | `#8e8e93` | 灰色 |

### 布局规范
- 卡片圆角：`16rpx`
- 按钮圆角：`32rpx`
- 标题字体：serif 衬线体风格
- 页面内容左右边距：`32rpx`

### 动画
- 签筒摇签动画（签文页）
- 天气动画（老板气象台）
- 打字机效果（AI 对线页）
- 答题过渡动画（测评页）
- 宜忌事项入场动画（黄历页）

---

## 7. Technical Considerations

### 技术栈
- 微信小程序原生框架（WXML + WXSS + JS）
- 不使用第三方框架（如 Taro、uni-app）
- Canvas API 用于雷达图和分享海报绘制

### 数据存储
- 静态数据：`data/` 目录下 JS 模块，`module.exports` 导出
- 用户状态：`wx.setStorageSync` / `wx.getStorageSync`
- Storage Keys：`assessmentResult`、`fortuneRecord`、`bossInfo`

### 包体积注意
- 小程序主包限制 2MB
- 角色插画使用压缩图片
- 如超出限制，使用分包加载（`subPackages`）

### Canvas 注意
- 雷达图使用 Canvas 2D API
- 海报生成需处理设备像素比（`dpr`）
- `wx.canvasToTempFilePath` 导出图片
- `wx.saveImageToPhotosAlbum` 保存到相册

---

## 8. Success Metrics

- 用户可在 3 分钟内完成全部 28 道测评题目
- 测评结果页完整展示角色信息 + 雷达图
- 分享海报可成功生成并保存到相册
- 每日黄历每天自动更新，同一天内容不变
- 签文每日限抽一次，次日可重新抽取
- 老板气象台保存老板信息，再次打开自动填充
- AI 对线所有场景均有预设回复可用
- 全部功能零网络依赖，断网可正常使用

---

## 9. Open Questions

- 角色插画图片资源是否已有设计稿？还是使用占位图？
- 小程序码是否已有？分享海报中是否需要预留位置？
- 农历日期转换是否需要？（黄历页面展示）
- 是否需要暗色/亮色主题切换？
- 是否需要分包加载？（取决于图片资源总大小）

---

## 10. Implementation Priority

### P0 - 核心功能（必须完成）
1. US-001: 项目初始化与全局配置
2. US-002: 角色数据模块
3. US-003: 测评题目模块
4. US-007: 通用工具模块
5. US-008: 测评计算逻辑
6. US-021: TabBar 图标资源
7. US-022: 全局样式与主题系统
8. US-012: 首页
9. US-013: 测评答题页
10. US-014: 测评结果页
11. US-015: 角色详情页

### P1 - 日活工具
12. US-005: 黄历与老板心情数据模块
13. US-009: 黄历生成逻辑
14. US-010: 老板心情生成逻辑
15. US-016: 工具箱首页
16. US-017: 每日黄历·职场版
17. US-018: 天命签文
18. US-019: 老板心情气象台

### P2 - AI增值
19. US-004: 签文库模块
20. US-006: AI 场景与预设回复模块
21. US-011: 签文抽取逻辑
22. US-020: AI 模拟对线
