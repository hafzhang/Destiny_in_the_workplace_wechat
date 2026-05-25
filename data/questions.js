module.exports = {
  questions: [
    // 维度一：沟通风格 communication (Q1-Q7)
    {
      id: 1, dimension: 'communication',
      text: '会议上突然被老板点名发言，你的第一反应是？',
      options: [
        { text: '打开提前准备好的PPT，从容展示你的完整方案', scores: { ppt_zhuge: 3 }, tag: '战略展示' },
        { text: '直接说结论，然后列出三个执行要点', scores: { liubamen: 3 }, tag: '高效执行' },
        { text: '先肯定别人的观点，再委婉地提出补充意见', scores: { zhongyong_dao: 3 }, tag: '圆滑调和' },
        { text: '从多个角度深度分析，给出犀利见解', scores: { guiguzi_mou: 3 }, tag: '深度洞察' },
        { text: '用一个生动的比喻或故事来阐述你的观点', scores: { taibai_xian: 3 }, tag: '创意表达' }
      ]
    },
    {
      id: 2, dimension: 'communication',
      text: '你需要说服同事配合你的工作，你会怎么沟通？',
      options: [
        { text: '写一封结构清晰、论据充分的邮件', scores: { ppt_zhuge: 3 }, tag: '书面论证' },
        { text: '直接找对方当面沟通，明确任务和截止时间', scores: { liubamen: 3 }, tag: '直来直去' },
        { text: '请对方吃个饭，在轻松的氛围中谈合作', scores: { suqin_heishou: 3 }, tag: '社交达人' },
        { text: '找到双方的利益共同点，让合作变成双赢', scores: { guiguzi_mou: 2 }, tag: '利益分析' },
        { text: '先摸清对方的顾虑和需求，见招拆招', scores: { heshen_shu: 3 }, tag: '揣摩心理' }
      ]
    },
    {
      id: 3, dimension: 'communication',
      text: '群里有人发了一个明显有问题的方案，你会？',
      options: [
        { text: '整理一份完整的分析报告，条理清晰地反驳', scores: { ppt_zhuge: 2, yanguan_xia: 1 }, tag: '理性反驳' },
        { text: '直接说"这个方案有问题"，然后说出你的看法', scores: { yanguan_xia: 3 }, tag: '直言不讳' },
        { text: '私聊提建议，不在群里公开说', scores: { zhongyong_dao: 3 }, tag: '私下沟通' },
        { text: '指出方案中的技术硬伤，给出专业修改建议', scores: { luban_jiang: 3 }, tag: '专业指出' },
        { text: '先看看是谁发的，再决定怎么说', scores: { heshen_shu: 2, jinyi_wei: 1 }, tag: '审时度势' }
      ]
    },
    {
      id: 4, dimension: 'communication',
      text: '你在团队中的沟通角色通常是？',
      options: [
        { text: '战略规划者——负责梳理方向和框架', scores: { ppt_zhuge: 3 }, tag: '战略规划' },
        { text: '任务推进者——负责确认分工和进度', scores: { liubamen: 3 }, tag: '任务推进' },
        { text: '人脉连接者——负责协调各方资源和关系', scores: { suqin_heishou: 3 }, tag: '人脉连接' },
        { text: '问题发现者——负责指出风险和漏洞', scores: { yanguan_xia: 3 }, tag: '问题发现' },
        { text: '领头羊——负责带团队冲锋', scores: { hanxin_jiang: 3 }, tag: '带领团队' },
        { text: '信息中枢——公司里的事没有我不知道的', scores: { jinyi_wei: 3 }, tag: '信息中枢' }
      ]
    },
    {
      id: 5, dimension: 'communication',
      text: '跨部门沟通遇到阻力，你的策略是？',
      options: [
        { text: '准备好数据和方案，找对方领导沟通', scores: { ppt_zhuge: 2, shangyang_pai: 1 }, tag: '数据说话' },
        { text: '穷追不舍，持续跟进直到解决', scores: { liubamen: 3 }, tag: '持续跟进' },
        { text: '找到对方部门里认识的熟人，通过关系疏通', scores: { suqin_heishou: 3 }, tag: '关系疏通' },
        { text: '深入分析阻力背后的根本原因，对症下药', scores: { guiguzi_mou: 3 }, tag: '根因分析' },
        { text: '先搞清楚对方的真实诉求，投其所好', scores: { heshen_shu: 3 }, tag: '投其所好' }
      ]
    },
    {
      id: 6, dimension: 'communication',
      text: '领导交代的任务你没完全听懂，你会？',
      options: [
        { text: '整理出自己的理解，发邮件跟领导确认', scores: { ppt_zhuge: 3 }, tag: '书面确认' },
        { text: '先按理解做，不懂的地方边做边问', scores: { liubamen: 3 }, tag: '边做边问' },
        { text: '去问问旁边的老同事，之前类似任务怎么做的', scores: { laoniu_chen: 3 }, tag: '请教前辈' },
        { text: '观察领导最近的关注点和说话风格，揣摩真实意图', scores: { heshen_shu: 3 }, tag: '揣摩意图' },
        { text: '四处打听一下，看看别的部门有没有类似信息', scores: { jinyi_wei: 3 }, tag: '搜集信息' }
      ]
    },
    {
      id: 7, dimension: 'communication',
      text: '开会时你觉得自己的好想法被打断了，你会？',
      options: [
        { text: '找个合适的时机重新组织语言再说一次', scores: { ppt_zhuge: 2, hanxin_jiang: 1 }, tag: '择机重提' },
        { text: '直接说"让我说完"，把想法完整表达', scores: { yanguan_xia: 3 }, tag: '坚持表达' },
        { text: '算了，记下来下次再说', scores: { laoniu_chen: 3 }, tag: '默默记下' },
        { text: '会后单独找关键人物聊，效果更好', scores: { heshen_shu: 3 }, tag: '会后沟通' },
        { text: '换个更天马行空的方式重新吸引大家注意', scores: { taibai_xian: 3 }, tag: '重新吸引' }
      ]
    },

    // 维度二：执行方式 execution (Q8-Q14)
    {
      id: 8, dimension: 'execution',
      text: '接到一个新项目，你第一步做什么？',
      options: [
        { text: '做一份详细的项目规划PPT和甘特图', scores: { ppt_zhuge: 3 }, tag: '详细规划' },
        { text: '直接开干，边做边调整', scores: { liubamen: 3 }, tag: '立刻行动' },
        { text: '先梳理现有类似项目的经验，看看能借鉴什么', scores: { mengzi_ji: 3 }, tag: '借鉴经验' },
        { text: '先审视现有流程，看看能不能优化再执行', scores: { shangyang_pai: 3 }, tag: '优化流程' },
        { text: '先深入了解需求的技术细节，确保方案可行', scores: { luban_jiang: 3 }, tag: '技术钻研' },
        { text: '先把团队成员召集起来，分配好各自的任务', scores: { hanxin_jiang: 3 }, tag: '团队分工' }
      ]
    },
    {
      id: 9, dimension: 'execution',
      text: '面对一个复杂的技术难题，你倾向怎么解决？',
      options: [
        { text: '系统分析，制定详细的攻关计划', scores: { ppt_zhuge: 2, guiguzi_mou: 1 }, tag: '系统分析' },
        { text: '死磕到底，加班也要攻克', scores: { liubamen: 3 }, tag: '死磕到底' },
        { text: '看看有没有现成的工具或方案能直接用', scores: { xiaoyao_xian: 2, mengzi_ji: 1 }, tag: '寻找捷径' },
        { text: '自己动手造一个完美的解决方案', scores: { luban_jiang: 3 }, tag: '自造方案' },
        { text: '找到最合适的人来攻克，我不一定要亲自动手', scores: { hanxin_jiang: 3 }, tag: '知人善用' }
      ]
    },
    {
      id: 10, dimension: 'execution',
      text: '项目进行到一半，发现方向可能不对，你会？',
      options: [
        { text: '立即汇报，带上新的方向方案', scores: { ppt_zhuge: 2, yanguan_xia: 1 }, tag: '主动汇报' },
        { text: '加快执行速度，先做出来再说', scores: { liubamen: 2 }, tag: '加速执行' },
        { text: '召集团队讨论，让各方都表达意见后统一调整', scores: { zhongyong_dao: 3, hanxin_jiang: 1 }, tag: '团队讨论' },
        { text: '复盘现有流程，找出导致偏离的原因', scores: { shangyang_pai: 3 }, tag: '复盘分析' },
        { text: '查阅相关案例和资料，看看其他团队怎么处理类似情况', scores: { mengzi_ji: 2 }, tag: '查阅资料' }
      ]
    },
    {
      id: 11, dimension: 'execution',
      text: '你的工位桌面是什么样的？',
      options: [
        { text: '整洁有序，文件按项目分类归档', scores: { ppt_zhuge: 2, shangyang_pai: 1 }, tag: '井然有序' },
        { text: '堆满资料但自己能找到——那叫战时状态', scores: { liubamen: 3 }, tag: '战时状态' },
        { text: '有各种零食和茶具，温馨舒适', scores: { xiaoyao_xian: 2, suqin_heishou: 1 }, tag: '温馨舒适' },
        { text: '摆满了各种技术书籍和手办模型', scores: { luban_jiang: 2, mengzi_ji: 2 }, tag: '技术书籍' },
        { text: '到处是便签、灵感涂鸦和创意小物', scores: { taibai_xian: 3 }, tag: '灵感创意' }
      ]
    },
    {
      id: 12, dimension: 'execution',
      text: '你完成工作的方式更接近？',
      options: [
        { text: '规划清晰，按部就班推进', scores: { ppt_zhuge: 2, shangyang_pai: 1 }, tag: '按部就班' },
        { text: '全力冲刺，提前完成', scores: { liubamen: 3 }, tag: '全力冲刺' },
        { text: '找到最高效的方式，用最少时间完成', scores: { xiaoyao_xian: 3 }, tag: '高效完成' },
        { text: '反复打磨，直到自己满意为止', scores: { luban_jiang: 3 }, tag: '反复打磨' },
        { text: '默默做完了就行了，不用张扬', scores: { laoniu_chen: 3 }, tag: '默默完成' }
      ]
    },
    {
      id: 13, dimension: 'execution',
      text: '团队要做一个从没做过的创新项目，你会？',
      options: [
        { text: '先制定详细的创新路线图和里程碑', scores: { ppt_zhuge: 2, hanxin_jiang: 1 }, tag: '创新路线' },
        { text: '不管了先开干，在实践中摸索', scores: { liubamen: 3 }, tag: '实践摸索' },
        { text: '头脑风暴，想出十个天马行空的点子再筛选', scores: { taibai_xian: 3 }, tag: '头脑风暴' },
        { text: '安排最合适的人去做最合适的部分', scores: { hanxin_jiang: 3 }, tag: '知人善任' },
        { text: '默默接下最苦最累的部分，保证项目能落地', scores: { laoniu_chen: 3 }, tag: '默默承担' }
      ]
    },
    {
      id: 14, dimension: 'execution',
      text: '领导让你负责带一个新人，你会怎么带？',
      options: [
        { text: '制定一份详细的新人培养计划和里程碑', scores: { ppt_zhuge: 2, shangyang_pai: 1 }, tag: '培养计划' },
        { text: '直接丢任务给TA，在实践中成长最快', scores: { liubamen: 3 }, tag: '实战培养' },
        { text: '先了解新人的特点和擅长领域，因材施教', scores: { hanxin_jiang: 3 }, tag: '因材施教' },
        { text: '把自己积累的经验资料都整理给TA', scores: { mengzi_ji: 3, laoniu_chen: 2 }, tag: '经验传授' },
        { text: '先带TA认识团队里所有关键人物', scores: { suqin_heishou: 3 }, tag: '人脉引荐' }
      ]
    },

    // 维度三：价值追求 value (Q15-Q21)
    {
      id: 15, dimension: 'value',
      text: '以下哪种工作状态最让你有成就感？',
      options: [
        { text: '做出了一份让老板拍案叫绝的战略方案', scores: { ppt_zhuge: 3 }, tag: '战略方案' },
        { text: '顺利完成了一个所有人都觉得不可能的任务', scores: { liubamen: 3 }, tag: '攻克难关' },
        { text: '做出了一个技术上无可挑剔的作品', scores: { luban_jiang: 3 }, tag: '技术精品' },
        { text: '成功化解了一场团队危机', scores: { zhongyong_dao: 3 }, tag: '化解危机' },
        { text: '带领团队打赢了一场漂亮的战役', scores: { hanxin_jiang: 3 }, tag: '团队胜利' },
        { text: '想出了一个让所有人惊艳的创意方案', scores: { taibai_xian: 3 }, tag: '惊艳创意' }
      ]
    },
    {
      id: 16, dimension: 'value',
      text: '如果可以自由选择，你希望你的工作？',
      options: [
        { text: '能影响公司方向和战略', scores: { ppt_zhuge: 3 }, tag: '影响战略' },
        { text: '有挑战性的目标，达成后有明确回报', scores: { liubamen: 3 }, tag: '挑战回报' },
        { text: '能接触不同领域的人和事，拓展人脉', scores: { suqin_heishou: 3 }, tag: '拓展人脉' },
        { text: '能不断学习新知识，保持成长', scores: { mengzi_ji: 3 }, tag: '持续学习' },
        { text: '能带团队，有决策权和影响力', scores: { hanxin_jiang: 3 }, tag: '带领团队' }
      ]
    },
    {
      id: 17, dimension: 'value',
      text: '你怎么看待996？',
      options: [
        { text: '如果是做战略规划，偶尔可以接受', scores: { ppt_zhuge: 1 }, tag: '有条件接受' },
        { text: '只要KPI达标，什么方式都行', scores: { liubamen: 2 }, tag: '结果导向' },
        { text: '坚决反对，这是对效率的最大讽刺', scores: { xiaoyao_xian: 3 }, tag: '坚决反对' },
        { text: '关键看投入产出比，如果是为了打磨精品可以接受', scores: { luban_jiang: 2 }, tag: '看性价比' },
        { text: '如果是为自己负责的项目，付出多少都值得', scores: { laoniu_chen: 3 }, tag: '默默奉献' },
        { text: '重点不是工作时间，而是领导怎么看你', scores: { heshen_shu: 2 }, tag: '领导看法' }
      ]
    },
    {
      id: 18, dimension: 'value',
      text: '年终评优，你最想获得什么称号？',
      options: [
        { text: '最佳战略贡献奖', scores: { ppt_zhuge: 3 }, tag: '战略贡献' },
        { text: '最强执行力奖', scores: { liubamen: 3 }, tag: '最强执行' },
        { text: '最佳技术匠心奖', scores: { luban_jiang: 3 }, tag: '技术匠心' },
        { text: '最具洞察力奖', scores: { guiguzi_mou: 3 }, tag: '洞察力' },
        { text: '最佳团队领袖奖', scores: { hanxin_jiang: 3 }, tag: '团队领袖' },
        { text: '最具创意奖', scores: { taibai_xian: 3 }, tag: '最佳创意' },
        { text: '最默默奉献奖', scores: { laoniu_chen: 3 }, tag: '默默奉献' },
        { text: '最灵通消息奖', scores: { jinyi_wei: 3 }, tag: '灵通消息' },
        { text: '最高情商奖', scores: { heshen_shu: 3 }, tag: '最高情商' }
      ]
    },
    {
      id: 19, dimension: 'value',
      text: '你理想中的团队是怎样的？',
      options: [
        { text: '有清晰的战略方向，大家劲往一处使', scores: { ppt_zhuge: 2 }, tag: '战略清晰' },
        { text: '执行力爆表，说干就干', scores: { liubamen: 3 }, tag: '高效执行' },
        { text: '人际关系融洽，互帮互助', scores: { suqin_heishou: 3 }, tag: '融洽互助' },
        { text: '和而不同，求同存异', scores: { zhongyong_dao: 3 }, tag: '和而不同' },
        { text: '每个人都有明确的定位，各司其职', scores: { hanxin_jiang: 3 }, tag: '各司其职' }
      ]
    },
    {
      id: 20, dimension: 'value',
      text: '升职和加薪只能选一个，你会？',
      options: [
        { text: '升职，更高的职位意味着更大的影响力', scores: { ppt_zhuge: 2, hanxin_jiang: 2 }, tag: '追求影响力' },
        { text: '加薪，实打实的回报最重要', scores: { liubamen: 3 }, tag: '实打实回报' },
        { text: '升职，能管理更多人、获取更多信息', scores: { jinyi_wei: 3 }, tag: '信息获取' },
        { text: '升职，权力大了才能推动更大的改革', scores: { shangyang_pai: 3 }, tag: '推动改革' },
        { text: '加薪就好，升职意味着更多压力和是非', scores: { xiaoyao_xian: 2, laoniu_chen: 1 }, tag: '避免压力' },
        { text: '都不急，先把本事学到手再说', scores: { mengzi_ji: 3 }, tag: '先学本事' }
      ]
    },
    {
      id: 21, dimension: 'value',
      text: '以下哪种情况最让你受不了？',
      options: [
        { text: '方向不清晰，团队像无头苍蝇', scores: { ppt_zhuge: 3 }, tag: '方向不明' },
        { text: '规则朝令夕改，刚做好的东西又要推翻', scores: { shangyang_pai: 3 }, tag: '朝令夕改' },
        { text: '团队内部勾心斗角，互相拆台', scores: { zhongyong_dao: 3 }, tag: '勾心斗角' },
        { text: '做了很多事但功劳被别人抢走', scores: { laoniu_chen: 3 }, tag: '功劳被抢' },
        { text: '好创意被埋没，只能做无聊的重复劳动', scores: { taibai_xian: 3 }, tag: '创意被埋' }
      ]
    },

    // 维度四：危机处理 crisis (Q22-Q28)
    {
      id: 22, dimension: 'crisis',
      text: '项目即将延期，你第一反应是？',
      options: [
        { text: '立即整理一份补救方案PPT，带上ABC三个选项', scores: { ppt_zhuge: 3 }, tag: '补救方案' },
        { text: '加班搞定，自己扛下来', scores: { liubamen: 3 }, tag: '自己扛' },
        { text: '评估一下延期的影响，也许没那么严重', scores: { xiaoyao_xian: 3 }, tag: '淡定评估' },
        { text: '分析延期的根本原因，确保不再犯', scores: { shangyang_pai: 2, guiguzi_mou: 2 }, tag: '根因分析' },
        { text: '协调各方资源，看看能不能借力解决', scores: { suqin_heishou: 3 }, tag: '借力解决' },
        { text: '重新调配团队，把最合适的人放到最关键的位置', scores: { hanxin_jiang: 3 }, tag: '重新调配' }
      ]
    },
    {
      id: 23, dimension: 'crisis',
      text: '同事甩锅给你，你怎么办？',
      options: [
        { text: '用邮件和聊天记录，整理一份完整的时间线', scores: { ppt_zhuge: 2, yanguan_xia: 2 }, tag: '证据链' },
        { text: '直接怼回去，据理力争', scores: { liubamen: 2, yanguan_xia: 1 }, tag: '据理力争' },
        { text: '大事化小，小事化了', scores: { xiaoyao_xian: 3 }, tag: '大事化小' },
        { text: '建议完善责任划分制度，从根本上杜绝甩锅', scores: { shangyang_pai: 3 }, tag: '制度解决' },
        { text: '先忍了，但记住这件事，关键时刻用得上', scores: { jinyi_wei: 3 }, tag: '记住这件事' }
      ]
    },
    {
      id: 24, dimension: 'crisis',
      text: '公司突然宣布重大调整（裁员/重组），你？',
      options: [
        { text: '快速分析形势，制定应对策略', scores: { ppt_zhuge: 3 }, tag: '快速应对' },
        { text: '先确保手头工作不受影响', scores: { liubamen: 2, laoniu_chen: 2 }, tag: '稳住工作' },
        { text: '淡定，兵来将挡水来土掩', scores: { xiaoyao_xian: 3 }, tag: '淡定从容' },
        { text: '第一时间联系各路朋友，了解内幕消息', scores: { suqin_heishou: 3, jinyi_wei: 2 }, tag: '搜集情报' },
        { text: '立即评估团队哪些人要留、哪些事要做', scores: { hanxin_jiang: 3 }, tag: '评估团队' }
      ]
    },
    {
      id: 25, dimension: 'crisis',
      text: '老板在会上提出了一个你明知不可行的方案，你？',
      options: [
        { text: '会后单独找老板，带着数据和替代方案', scores: { ppt_zhuge: 3 }, tag: '会后沟通' },
        { text: '先执行，边做边调整', scores: { liubamen: 2 }, tag: '先执行' },
        { text: '点头称是，但按自己的方式来', scores: { xiaoyao_xian: 3 }, tag: '阳奉阴违' },
        { text: '当场委婉地指出问题', scores: { yanguan_xia: 3 }, tag: '当场指出' },
        { text: '提出一个折中方案，兼顾老板意图和可行性', scores: { zhongyong_dao: 3 }, tag: '折中方案' },
        { text: '先顺着老板的意思说，再巧妙引导到可行方向', scores: { heshen_shu: 3 }, tag: '巧妙引导' }
      ]
    },
    {
      id: 26, dimension: 'crisis',
      text: '你的项目被砍了，你怎么面对？',
      options: [
        { text: '总结复盘，准备下一个项目的提案', scores: { ppt_zhuge: 3 }, tag: '总结复盘' },
        { text: '很沮丧但迅速投入下一个任务', scores: { liubamen: 2 }, tag: '迅速投入' },
        { text: '正好，可以休息一下', scores: { xiaoyao_xian: 3 }, tag: '正好休息' },
        { text: '利用空闲时间学习新技术，提升自己', scores: { mengzi_ji: 3 }, tag: '学习提升' },
        { text: '深入分析被砍的深层原因，看透背后的逻辑', scores: { guiguzi_mou: 3 }, tag: '深度分析' }
      ]
    },
    {
      id: 27, dimension: 'crisis',
      text: '团队里有两个人起了严重冲突，你会？',
      options: [
        { text: '分析冲突的根源，给出系统性的解决方案', scores: { guiguzi_mou: 3 }, tag: '根因分析' },
        { text: '直接把他们叫到一起，当面把话说清楚', scores: { liubamen: 3 }, tag: '当面说清' },
        { text: '先分别跟两人聊，了解各自的想法再调解', scores: { zhongyong_dao: 3 }, tag: '分别调解' },
        { text: '根据两人的特点重新调整分工，从根本上减少摩擦', scores: { hanxin_jiang: 3 }, tag: '调整分工' },
        { text: '了解一下来龙去脉，掌握一手信息', scores: { jinyi_wei: 3 }, tag: '掌握信息' }
      ]
    },
    {
      id: 28, dimension: 'crisis',
      text: '你发现公司有个制度明显不合理，你会？',
      options: [
        { text: '收集数据和案例，写一份详细的改革提案', scores: { shangyang_pai: 3 }, tag: '改革提案' },
        { text: '直接在会议上提出来', scores: { yanguan_xia: 3 }, tag: '直接提出' },
        { text: '先摸清这个制度是谁定的、为什么定的，再行动', scores: { heshen_shu: 3 }, tag: '摸清背景' },
        { text: '不管了，默默遵守，慢慢熬', scores: { laoniu_chen: 3 }, tag: '默默遵守' },
        { text: '想一个创新的替代方案，让大家自然地过渡到新方式', scores: { taibai_xian: 2, shangyang_pai: 1 }, tag: '创新替代' }
      ]
    }
  ],

  // 打乱同维度内题目顺序（保留 id 和维度分组）
  shuffleWithinDimension: function() {
    var dims = ['communication', 'execution', 'value', 'crisis']
    var result = []
    for (var i = 0; i < dims.length; i++) {
      var dimQuestions = this.questions.filter(function(q) { return q.dimension === dims[i] })
      // Fisher-Yates shuffle
      for (var j = dimQuestions.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1))
        var temp = dimQuestions[j]
        dimQuestions[j] = dimQuestions[k]
        dimQuestions[k] = temp
      }
      result = result.concat(dimQuestions)
    }
    return result
  }
}
