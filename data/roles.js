/**
 * 职场天命 - 角色定义模块
 * 包含全部15种职场天命角色的完整数据
 */

const roles = [
  {
    roleId: 'ppt_zhuge',
    name: '天命·PPT诸葛',
    title: '运筹帷幄之中，决胜会议室之外',
    verdict: '你的PPT就是你的《隆中对》。你擅长用精美的幻灯片规划战略、说服老板，在会议室里运筹帷幄。你不是在写PPT，你是在书写职场三国。',
    ancientRef: '诸葛亮·隆中对',
    modernRef: 'PPT战略师/咨询顾问',
    abilities: {
      strategy: 95,
      execution: 60,
      communication: 90,
      creativity: 80,
      adaptability: 75,
      stress: 70
    },
    survivalGuide: [
      '适时收起PPT，用一句话总结核心观点，老板会刮目相看',
      '警惕过度包装，内容为王才是长久之计',
      '你的战略眼光是团队最宝贵的资产，多做分享',
      "小心陷入'只规划不执行'的陷阱，找一位六扇门卷王搭档"
    ],
    color: '#e2b968'
  },
  {
    roleId: 'liubamen',
    name: '天命·六扇门卷王',
    title: '铁肩担道义，辣手…KPI',
    verdict: '你如同古代六扇门捕快，对任务穷追不舍，使命必达。你是团队里最可靠的执行者，没有你搞不定的DDL，只有还没到的DDL。',
    ancientRef: '六扇门捕快',
    modernRef: '项目执行专家/Scrum Master',
    abilities: {
      strategy: 55,
      execution: 95,
      communication: 65,
      creativity: 50,
      adaptability: 80,
      stress: 90
    },
    survivalGuide: [
      '学会适度放权，不是所有事都需要亲力亲为',
      '偶尔停下来思考方向，效率不等于效果',
      '你的执行力是稀缺资源，但也要注意身体',
      '找一个PPT诸葛帮你规划方向，你就是最强组合'
    ],
    color: '#c0392b'
  },
  {
    roleId: 'xiaoyao_xian',
    name: '天命·逍遥摸鱼仙',
    title: '世人笑我太疯癫，我笑他人看不穿',
    verdict: '你深谙道家无为而治的精髓，总能以最小的消耗维持工作与生活的微妙平衡。你不是在摸鱼，你是在践行《庄子》的哲学。',
    ancientRef: '庄子·逍遥游',
    modernRef: '效率专家/工作生活平衡倡导者',
    abilities: {
      strategy: 70,
      execution: 45,
      communication: 75,
      creativity: 85,
      adaptability: 95,
      stress: 40
    },
    survivalGuide: [
      "无为不是不作为，把省下的精力用在刀刃上",
      '你的松弛感是团队需要的，但关键时刻要能站出来',
      "学会'战略性摸鱼'，让产出和投入不成正比才是真本事",
      '警惕在舒适区待太久，偶尔给自己一个挑战'
    ],
    color: '#27ae60'
  },
  {
    roleId: 'yanguan_xia',
    name: '天命·言官谏言侠',
    title: '文死谏，武死战',
    verdict: '你如同古代言官，不畏强权，敢于在会议上指出项目风险。你是团队的\'诤友\'，虽然有时会让老板头疼，但所有人都知道你说的是对的。',
    ancientRef: '唐代言官/魏征直谏',
    modernRef: 'QA工程师/风险管理/审计',
    abilities: {
      strategy: 75,
      execution: 65,
      communication: 85,
      creativity: 60,
      adaptability: 55,
      stress: 80
    },
    survivalGuide: [
      '注意表达方式，忠言也可以不逆耳',
      '提问题的同时带上解决方案，让你的谏言更有分量',
      '选择合适的时机和场合提建议，效果会翻倍',
      '适当学习一下PPT诸葛的包装技巧，让你的发现更容易被接受'
    ],
    color: '#2980b9'
  },
  {
    roleId: 'shangyang_pai',
    name: '天命·商鞅变法派',
    title: '治世不一道，便国不法古',
    verdict: '你是天生的改革者，热衷于优化流程、推行新政。你是推动团队进化的核心动力，但也要注意变法的方式——毕竟商鞅最后的结局你也知道。',
    ancientRef: '商鞅变法',
    modernRef: '流程优化专家/变革管理',
    abilities: {
      strategy: 85,
      execution: 80,
      communication: 70,
      creativity: 75,
      adaptability: 65,
      stress: 85
    },
    survivalGuide: [
      '变法需循序渐进，一口气改太多容易翻车',
      '先取得关键利益相关者的支持再推动改革',
      '用数据说话，量化改革效果才能服众',
      '关注团队成员的感受，变革中的人情味很重要'
    ],
    color: '#8e44ad'
  },
  {
    roleId: 'suqin_heishou',
    name: '天命·苏秦合纵手',
    title: '合纵连横，天下我有',
    verdict: '你如同战国苏秦，深谙人际关系的艺术。你擅长结交各路人脉，在跨部门协作中如鱼得水。你的通讯录就是你的合纵盟约，一顿饭局能解决别人一周搞不定的事。',
    ancientRef: '苏秦·合纵连横',
    modernRef: '公关经理/跨部门协调人/商务拓展',
    abilities: {
      strategy: 70,
      execution: 60,
      communication: 95,
      creativity: 75,
      adaptability: 90,
      stress: 65
    },
    survivalGuide: [
      '人脉是工具不是目的，别忘了提升自己的硬实力',
      '注意维护关系的深度，而不是广度——十个铁哥们比一百个点赞之交管用',
      '社交耗能很高，记得给自己留独处充电的时间',
      '警惕被人情绑架，学会优雅地说不'
    ],
    color: '#e67e22'
  },
  {
    roleId: 'luban_jiang',
    name: '天命·鲁班匠心',
    title: '匠心独运，精益求精',
    verdict: '你如同传奇工匠鲁班，对技术有着近乎偏执的追求。别人觉得\'能用就行\'的东西，你非要打磨到极致。你的代码/作品就是你的传世之作，每一行都透着匠人精神。',
    ancientRef: '鲁班·百工之祖',
    modernRef: '资深工程师/技术专家/工匠精神',
    abilities: {
      strategy: 50,
      execution: 85,
      communication: 45,
      creativity: 90,
      adaptability: 55,
      stress: 70
    },
    survivalGuide: [
      "完美主义是双刃剑，学会区分'够好'和'完美'的场景",
      "多跟团队沟通你的思路，别让技术成为信息孤岛",
      '适当抬头看路，技术是为业务服务的',
      "找一个PPT诸葛帮你'包装'你的技术成果，价值才能被看到"
    ],
    color: '#795548'
  },
  {
    roleId: 'guiguzi_mou',
    name: '天命·鬼谷子谋',
    title: '深谋远虑，一眼万年',
    verdict: '你如同隐世高人鬼谷子，总是能在纷繁复杂的表象下洞察本质。你不爱出风头，但每次发言都直击要害。你是团队里那个\'默默把所有事情看透\'的人。',
    ancientRef: '鬼谷子·捭阖之术',
    modernRef: '数据分析师/战略顾问/深度思考者',
    abilities: {
      strategy: 90,
      execution: 55,
      communication: 60,
      creativity: 85,
      adaptability: 70,
      stress: 75
    },
    survivalGuide: [
      '想得深也要说得出来，把洞察转化为行动建议',
      '不要过度分析导致决策瘫痪，有时候先开枪后瞄准',
      '你的分析能力是团队的宝藏，但要注意表达方式让人能听懂',
      '找一位六扇门卷王帮你落地执行，你负责想，TA负责做'
    ],
    color: '#34495e'
  },
  {
    roleId: 'zhongyong_dao',
    name: '天命·中庸和事佬',
    title: '和气生财，以和为贵',
    verdict: '你深谙中庸之道，是团队中不可或缺的润滑剂。当各方争执不下时，你总能找到那个让所有人都能接受的方案。你不追求赢，你追求\'大家都还行\'。',
    ancientRef: '儒家·中庸之道',
    modernRef: '项目经理/HR/团队协调者',
    abilities: {
      strategy: 65,
      execution: 70,
      communication: 85,
      creativity: 55,
      adaptability: 90,
      stress: 85
    },
    survivalGuide: [
      '和事佬不等于没立场，关键时刻要有自己的判断',
      '注意不要为了和谐而牺牲原则，有些事不能和稀泥',
      '你的情绪感知能力是天赋，善用它来化解更大的冲突',
      "学会在适当的时候说'这样不行'，边界感也是一种力量"
    ],
    color: '#16a085'
  },
  {
    roleId: 'mengzi_ji',
    name: '天命·孟尝食客',
    title: '鸡鸣狗盗，皆为我用',
    verdict: '你如同孟尝君门下的食客，博闻强识，涉猎广泛。你是团队里的\'百科全书\'，什么都能聊两句，什么领域都懂一点。你的多元视角是创新的最佳土壤。',
    ancientRef: '孟尝君·三千食客',
    modernRef: '全栈人才/知识工作者/跨界达人',
    abilities: {
      strategy: 70,
      execution: 60,
      communication: 80,
      creativity: 95,
      adaptability: 85,
      stress: 60
    },
    survivalGuide: [
      '博学不如专精，找到一个领域深耕下去才能形成壁垒',
      "你的跨界思维是创新源泉，多做'连接不同领域'的事",
      "避免成为'什么都会一点但什么都不精'的万金油",
      '找一个鲁班匠心做搭档，你的创意加上TA的技术，天下无敌'
    ],
    color: '#f39c12'
  },
  {
    roleId: 'hanxin_jiang',
    name: '天命·韩信点兵将',
    title: '韩信点兵，多多益善',
    verdict: '你是天生的统帅，擅长识人用人、排兵布阵。给你一个团队，你能让每个人都在最适合的位置发光。你不是最强的执行者，但你是最强的组织者。',
    ancientRef: '韩信·点兵多多益善',
    modernRef: '团队Leader/项目经理/部门经理',
    abilities: {
      strategy: 85,
      execution: 70,
      communication: 80,
      creativity: 60,
      adaptability: 75,
      stress: 85
    },
    survivalGuide: [
      '带团队不是事必躬亲，学会信任和放权',
      '注意平衡团队中不同性格的人，你的统筹能力需要因人而异',
      '别忘了自己也要持续成长，否则团队会超越你',
      '找一个鬼谷子谋做军师，你的领导力加上TA的洞察力，无往不利'
    ],
    color: '#d4a017'
  },
  {
    roleId: 'taibai_xian',
    name: '天命·太白灵感仙',
    title: '天生我材必有用，灵感千金散尽还复来',
    verdict: '你如同诗仙李白附体，脑洞大开、灵感泉涌。你是团队里的创意担当，别人想不到的点子你张口就来。你的工位永远是最乱的，因为你的思维从来不在框框里。',
    ancientRef: '李白·诗仙天马行空',
    modernRef: '创意总监/设计师/内容策划',
    abilities: {
      strategy: 60,
      execution: 45,
      communication: 80,
      creativity: 98,
      adaptability: 70,
      stress: 55
    },
    survivalGuide: [
      '灵感是廉价的，执行力才是稀缺品，找一个六扇门卷王帮你落地',
      '学会把天马行空的想法转化为可执行的方案',
      '记录你的灵感，好记性不如烂笔头',
      '别忘了deadline的存在，再好的创意迟到就是废纸'
    ],
    color: '#e84393'
  },
  {
    roleId: 'laoniu_chen',
    name: '天命·老牛忠臣',
    title: '俯首甘为孺子牛',
    verdict: '你是职场中最可靠的基石，任劳任怨、默默耕耘。你不争不抢，但所有人都知道——把事情交给你最放心。你可能永远不是最耀眼的那个，但一定是最不可或缺的那个。',
    ancientRef: '鲁迅·俯首甘为孺子牛',
    modernRef: '资深老员工/行政骨干/后勤保障',
    abilities: {
      strategy: 40,
      execution: 80,
      communication: 50,
      creativity: 35,
      adaptability: 60,
      stress: 90
    },
    survivalGuide: [
      '默默付出值得尊敬，但也要学会让成果被看见',
      '适当拒绝不合理的工作量，善良不等于好欺负',
      '你的忠诚和可靠是稀缺品质，但也要保护自己的利益',
      '找一个苏秦合纵手做朋友，TA能帮你争取到应得的资源'
    ],
    color: '#6c5b3e'
  },
  {
    roleId: 'jinyi_wei',
    name: '天命·锦衣情报卫',
    title: '眼观六路，耳听八方',
    verdict: '你如同明朝锦衣卫，消息灵通、嗅觉敏锐。公司里发生什么事你总是第一个知道，谁和谁不对付、哪个部门要招人、老板最近心情如何——你的信息网络堪比情报机构。',
    ancientRef: '明朝锦衣卫·情报网络',
    modernRef: '行政前台/信息枢纽/八卦达人',
    abilities: {
      strategy: 65,
      execution: 55,
      communication: 90,
      creativity: 60,
      adaptability: 95,
      stress: 60
    },
    survivalGuide: [
      '信息是力量，但传播不当会变成祸端，注意信息边界',
      '把情报能力用在正道上——帮助团队规避风险、抓住机会',
      '学会分辨哪些信息该传、哪些不该传',
      '你的信息优势可以和鬼谷子谋的分析能力结合，成为团队的情报分析中心'
    ],
    color: '#2d3436'
  },
  {
    roleId: 'heshen_shu',
    name: '天命·和珅周旋术',
    title: '世事洞明皆学问，人情练达即文章',
    verdict: '你深谙职场权力游戏，是向上管理的大师。你总能精准把握领导的心思，用最恰当的方式汇报、请示、邀功。你的情商高到让同事又佩服又羡慕——虽然偶尔也有点嫉妒。',
    ancientRef: '和珅·世故圆滑/红楼梦对联',
    modernRef: '向上管理高手/职场高情商/老板面前的红人',
    abilities: {
      strategy: 80,
      execution: 60,
      communication: 95,
      creativity: 65,
      adaptability: 90,
      stress: 70
    },
    survivalGuide: [
      '向上管理是门艺术，但别变成阿谀奉承——真才实学才是根基',
      '帮领导解决问题比拍马屁有用一百倍',
      "注意在同事中的口碑，别让'会来事'变成'只会来事'",
      '找一个言官谏言侠做搭档，你的圆滑加TA的直率，团队沟通无死角'
    ],
    color: '#fdcb6e'
  }
];

/**
 * 根据 roleId 获取角色数据
 * @param {string} roleId - 角色唯一标识
 * @returns {Object|null} 角色对象，未找到则返回 null
 */
function getRoleById(roleId) {
  return roles.find(function (role) {
    return role.roleId === roleId;
  }) || null;
}

module.exports = {
  roles: roles,
  getRoleById: getRoleById
};
