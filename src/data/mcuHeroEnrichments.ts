import { ActorProfile, ComicDifference, HeroGroup } from '../types/mcu';

export interface HeroGroupMeta {
  id: HeroGroup;
  label: string;
  shortLabel: string;
  description: string;
}

export const HERO_GROUP_META: HeroGroupMeta[] = [
  {
    id: 'avengers',
    label: '复仇者核心阵营',
    shortLabel: '复仇者核心',
    description: '初代六巨头、振金传承与地球主力复仇者',
  },
  {
    id: 'mystic-next',
    label: '量子、秘法与新生代',
    shortLabel: '秘法与新生代',
    description: '卡玛泰姬秘法大师、量子探索者与新生代接棒英雄',
  },
  {
    id: 'cosmic',
    label: '银河与星际英雄',
    shortLabel: '银河与星际',
    description: '银河护卫队成员与巡航深空的宇宙守护者',
  },
  {
    id: 'street-thunderbolts',
    label: '街头、超自然与雷霆特攻队',
    shortLabel: '街头与雷霆',
    description: '纽约暗夜义警、神秘学化身与新复仇者反英雄小队',
  },
  {
    id: 'multiverse-f4',
    label: '多元宇宙、神奇四侠与宿敌',
    shortLabel: '多元与宿敌',
    description: '时间神明、变种人传奇、第一家庭与终极反派',
  },
];

export interface OriginalHeroEnrichment {
  group: HeroGroup;
  abilityProfileTitle: string;
  comicDifferences: ComicDifference[];
  actor: ActorProfile;
}

export const ORIGINAL_HERO_ENRICHMENTS: Record<string, OriginalHeroEnrichment> = {
  'iron-man': {
    group: 'avengers',
    abilityProfileTitle: '超高智谋 · 纳米科技适应型',
    comicDifferences: [
      {
        topic: '身份公开与早年秘密身份',
        mcu: '首部电影结尾即主动宣告“我就是钢铁侠”，全程公开身份并与政府博弈。',
        comic: '漫画长期保持“钢铁侠是托尼私人保镖”的秘密身份设定，直至数十年后才公开。',
      },
      {
        topic: '人工智能贾维斯的起源',
        mcu: '贾维斯起初是托尼打造的AI管家，后融合心灵宝石成为幻视核心意识。',
        comic: '漫画中埃德温·贾维斯是复仇者大厦的真实人类老管家，而非人工智能。',
      },
      {
        topic: '奥创的创造者',
        mcu: '由托尼·史塔克与布鲁斯·班纳借心灵宝石算力共同意外催生。',
        comic: '漫画原著中奥创是由初代蚁人汉克·皮姆基于自身脑波制造的。',
      },
    ],
    actor: {
      name: '小罗伯特·唐尼',
      englishName: 'Robert Downey Jr.',
      tenure: '2008 — 2019（并回归漫威第六阶段）',
      notableWorks: [
        { title: '奥本海默', year: '2023', genre: '历史传记 · 奥斯卡最佳男配角' },
        { title: '大侦探福尔摩斯', year: '2009', genre: '悬疑动作' },
        { title: '卓别林', year: '1992', genre: '人物传记' },
        { title: '十二宫', year: '2007', genre: '犯罪悬疑' },
      ],
    },
  },
  'captain-america': {
    group: 'avengers',
    abilityProfileTitle: '战术指挥 · 极限格斗平衡型',
    comicDifferences: [
      {
        topic: '盾牌材质与起源',
        mcu: '由霍华德·史塔克使用纯振金锻造的圆盾，成为美队标志。',
        comic: '漫画中原版圆盾是振金与铁及未知催化剂结合而成的独一无二“原始艾德曼合金”。',
      },
      {
        topic: '与巴基的年龄与关系',
        mcu: '巴基与史蒂夫是同龄青梅竹马，二战中并肩作战情同手足。',
        comic: '早期漫画中巴基是十几岁的少年助手，类似战地少年副官。',
      },
      {
        topic: '终局结局与衰老回归',
        mcu: '穿越回1940年代与佩吉共度一生，以年迈之躯将盾牌交给山姆。',
        comic: '漫画中史蒂夫因体内血清被吸干而迅速衰老，随后才将盾牌托付给山姆。',
      },
    ],
    actor: {
      name: '克里斯·埃文斯',
      englishName: 'Chris Evans',
      tenure: '2011 — 2019（2024年以霹雳火客串）',
      notableWorks: [
        { title: '利刃出鞘', year: '2019', genre: '悬疑推理' },
        { title: '雪国列车', year: '2013', genre: '反乌托邦科幻' },
        { title: '天才少女', year: '2017', genre: '温情剧情' },
        { title: '捍卫雅各布', year: '2020', genre: '律政悬疑剧' },
      ],
    },
  },
  thor: {
    group: 'avengers',
    abilityProfileTitle: '神躯爆发 · 雷霆攻坚型',
    comicDifferences: [
      {
        topic: '人间化身唐纳德·布莱克',
        mcu: '索尔直接以神明真身被放逐至新墨西哥州，无双重凡人身份。',
        comic: '早期漫画中奥丁将索尔封入跛脚医生唐纳德·布莱克的躯壳，敲击手杖方可唤醒雷神。',
      },
      {
        topic: '风暴战斧的归属',
        mcu: '由索尔与矮人王艾崔在尼达维熔炉为对抗灭霸亲手铸造。',
        comic: '漫画中风暴战斧原本是奥丁赐予外星盟友“马面雷神”贝塔·雷·比尔的武器。',
      },
      {
        topic: '海拉的血缘关系',
        mcu: '海拉被改编为奥丁长女、索尔的亲姐姐。',
        comic: '北欧神话与漫画原著中，海拉是洛基的女儿而非奥丁的女儿。',
      },
    ],
    actor: {
      name: '克里斯·海姆斯沃斯',
      englishName: 'Chris Hemsworth',
      tenure: '2011 — 至今',
      notableWorks: [
        { title: '极速风流', year: '2013', genre: '传记赛车' },
        { title: '惊天营救', year: '2020', genre: '硬核动作' },
        { title: '疯狂的麦克斯：狂暴女神', year: '2024', genre: '废土动作' },
        { title: '林中小屋', year: '2012', genre: '奇幻惊悚' },
      ],
    },
  },
  'black-widow': {
    group: 'avengers',
    abilityProfileTitle: '谍战智谋 · 顶尖近战特工型',
    comicDifferences: [
      {
        topic: '体能强化与寿命设定',
        mcu: '作为纯人类顶级特工呈现，未注射减缓衰老的苏联超级士兵变体血清。',
        comic: '漫画中娜塔莎在红房接受过生物强化血清，拥有远超常人的恢复力与极缓衰老速度。',
      },
      {
        topic: '早年阵营与出场身份',
        mcu: '初登场已是神盾局王牌卧底特工，是初代复仇者核心成员。',
        comic: '漫画早期她曾作为苏联间谍与钢铁侠为敌，后受鹰眼影响弃暗投明。',
      },
    ],
    actor: {
      name: '斯嘉丽·约翰逊',
      englishName: 'Scarlett Johansson',
      tenure: '2010 — 2021',
      notableWorks: [
        { title: '婚姻故事', year: '2019', genre: '家庭剧情 · 奥斯卡影后提名' },
        { title: '乔乔的异想世界', year: '2019', genre: '黑色幽默战争' },
        { title: '迷失东京', year: '2003', genre: '文艺剧情' },
        { title: '她', year: '2013', genre: '科幻爱情（配音）' },
      ],
    },
  },
  hulk: {
    group: 'avengers',
    abilityProfileTitle: '伽马巨力 · 高耐力科学型',
    comicDifferences: [
      {
        topic: '诞生诱因',
        mcu: '因尝试复刻二战超级士兵血清并暴露于伽马射线实验失控而变异。',
        comic: '漫画中班纳是在核试验场为救误入禁区的少年里克·琼斯，被伽马炸弹正面击中。',
      },
      {
        topic: '多重人格谱系',
        mcu: '重点刻画野蛮浩克与“聪明浩克”融合形态，节奏更贴合复联主线。',
        comic: '漫画中班纳拥有灰浩克、绿殇、不朽恶魔浩克等极复杂的多重人格。',
      },
    ],
    actor: {
      name: '马克·鲁法洛',
      englishName: 'Mark Ruffalo',
      tenure: '2012 — 至今（2008年由爱德华·诺顿饰演）',
      notableWorks: [
        { title: '聚焦', year: '2015', genre: '新闻调查剧情' },
        { title: '可怜的东西', year: '2023', genre: '奇幻喜剧 · 奥斯卡男配提名' },
        { title: '狐狸猎手', year: '2014', genre: '传记剧情' },
        { title: '黑暗水域', year: '2019', genre: '律政纪实' },
      ],
    },
  },
  'doctor-strange': {
    group: 'mystic-next',
    abilityProfileTitle: '秘法大师 · 高维战略操控型',
    comicDifferences: [
      {
        topic: '阿戈摩托之眼与时间宝石',
        mcu: '将阿戈摩托之眼直接设定为容纳时间宝石的容器，使其深度绑定无限传奇。',
        comic: '漫画中阿戈摩托之眼是维山帝赐予的纯魔法圣物，与时间宝石无关。',
      },
      {
        topic: '至尊法师头衔归属',
        mcu: '因响指消失五年，至尊法师之位按规矩由好友王接任至今。',
        comic: '漫画绝大多数时期史蒂芬·斯特兰奇本人即是无可争议的地球至尊法师。',
      },
    ],
    actor: {
      name: '本尼迪克特·康伯巴奇',
      englishName: 'Benedict Cumberbatch',
      tenure: '2016 — 至今',
      notableWorks: [
        { title: '神探夏洛克', year: '2010', genre: '现代推理英剧' },
        { title: '模仿游戏', year: '2014', genre: '历史传记 · 奥斯卡男主提名' },
        { title: '犬之力', year: '2021', genre: '西部心理剧情' },
        { title: '梅尔罗斯', year: '2018', genre: '剧情迷你剧' },
      ],
    },
  },
  'spider-man': {
    group: 'mystic-next',
    abilityProfileTitle: '超凡敏捷 · 蛛感战术天才型',
    comicDifferences: [
      {
        topic: '与钢铁侠的师徒羁绊',
        mcu: '早年战衣与成长路线深受托尼·史塔克提携，直至《英雄无归》后彻底独立。',
        comic: '漫画原著彼得早年完全独立打拼，直到成年后的《内战》事件才短暂接受托尼的钢铁蜘蛛战衣。',
      },
      {
        topic: '核心社交圈设定',
        mcu: '挚友是内德，女友为米歇尔·琼斯（MJ），未出现哈利·奥斯本与格温·史黛西。',
        comic: '漫画经典铁三角围绕玛丽·简·沃森、格温·史黛西与哈利·奥斯本展开。',
      },
    ],
    actor: {
      name: '汤姆·赫兰德',
      englishName: 'Tom Holland',
      tenure: '2016 — 至今',
      notableWorks: [
        { title: '海啸奇迹', year: '2012', genre: '灾难剧情' },
        { title: '神弃之地', year: '2020', genre: '暗黑悬疑剧情' },
        { title: '神秘海域', year: '2022', genre: '动作冒险' },
        { title: '拥挤的房间', year: '2023', genre: '心理惊悚剧' },
      ],
    },
  },
  'scarlet-witch': {
    group: 'mystic-next',
    abilityProfileTitle: '混沌魔源 · 现实改写爆发型',
    comicDifferences: [
      {
        topic: '身世与变种人身份',
        mcu: '设定为索科维亚普通孤儿，先天蕴藏微弱魔法潜力并由心灵宝石彻底激活。',
        comic: '漫画经典历史中她长期被视为万磁王的女儿与变种人（后经数次设定修正为天生女巫）。',
      },
      {
        topic: '西景镇与《M皇室》',
        mcu: '旺达将新泽西一座小镇改写为情景喜剧幻境，并因《黑暗神书》坠入多元执念。',
        comic: '漫画大事件《M皇室》中旺达一句“不要再有变种人”直接抹去了全球九成以上变种人的超能力。',
      },
    ],
    actor: {
      name: '伊丽莎白·奥尔森',
      englishName: 'Elizabeth Olsen',
      tenure: '2014 — 2022',
      notableWorks: [
        { title: '猎凶风河谷', year: '2017', genre: '悬疑犯罪' },
        { title: '双面玛莎', year: '2011', genre: '心理剧情' },
        { title: '爱与死亡', year: '2023', genre: '真实犯罪剧' },
        { title: '英格丽向西行', year: '2017', genre: '黑色喜剧' },
      ],
    },
  },
  loki: {
    group: 'multiverse-f4',
    abilityProfileTitle: '诡计幻术 · 时间编织神明型',
    comicDifferences: [
      {
        topic: '时间之神与故事之神',
        mcu: '2012变体洛基在剧集终局亲手编织并托举整棵多元宇宙世界树，完成史诗救赎。',
        comic: '漫画中洛基经历了“少年洛基”到“故事之神（God of Stories）”的蜕变，擅长跳脱叙事框线改写命运。',
      },
      {
        topic: '女洛基希尔维',
        mcu: '希尔维是来自另一分支时间线的洛基变体，与时间变异管理局对抗。',
        comic: '漫画中希尔维·勒斯顿是洛基创造的凡人女巫“二代魅惑魔女”，并非洛基本人变体。',
      },
    ],
    actor: {
      name: '汤姆·希德勒斯顿',
      englishName: 'Tom Hiddleston',
      tenure: '2011 — 至今',
      notableWorks: [
        { title: '夜班经理', year: '2016', genre: '谍战惊悚剧 · 金球奖视帝' },
        { title: '唯爱永生', year: '2013', genre: '文艺奇幻' },
        { title: '猩红山峰', year: '2015', genre: '哥特悬疑' },
        { title: '空王冠', year: '2012', genre: '莎士比亚历史剧' },
      ],
    },
  },
  thanos: {
    group: 'multiverse-f4',
    abilityProfileTitle: '泰坦统帅 · 极致力体压制型',
    comicDifferences: [
      {
        topic: '消灭半数生命的动机',
        mcu: '源自体历母星资源枯竭毁灭后的极端“宇宙生态平衡”偏执。',
        comic: '漫画《无限手套》中，灭霸打响指纯粹是为了向实体化的宇宙神明“死亡女神”献礼求爱。',
      },
      {
        topic: '自身超能力设定',
        mcu: '重点展现碾压级的肉体体魄、冷酷战术智谋与乌鲁双刃战技，依赖宝石施展能量攻击。',
        comic: '漫画中灭霸即便无宝石也拥有强大的宇宙能量射线、心灵感应与近乎不死之躯。',
      },
    ],
    actor: {
      name: '乔什·布洛林',
      englishName: 'Josh Brolin',
      tenure: '2014 — 2019（亦在《死侍2》饰电索）',
      notableWorks: [
        { title: '老无所依', year: '2007', genre: '犯罪惊悚' },
        { title: '沙丘', year: '2021', genre: '科幻史诗' },
        { title: '边境杀手', year: '2015', genre: '犯罪动作' },
        { title: '米尔克', year: '2008', genre: '历史传记 · 奥斯卡男配提名' },
      ],
    },
  },
  'black-panther': {
    group: 'avengers',
    abilityProfileTitle: '振金武道 · 皇室领袖全能型',
    comicDifferences: [
      {
        topic: '科研天才定位分配',
        mcu: '将瓦坎达首席科学家头衔侧重赋予妹妹舒莉，突出特查拉的仁君气质与战地身手。',
        comic: '漫画原著中特查拉本人即是漫威地球排名前八的超级科学家与战略大师，战衣与科技多由其亲研。',
      },
      {
        topic: '与暴风女的婚姻',
        mcu: '因版权历史，电影线围绕特查拉与娜吉雅的感情线展开。',
        comic: '漫画中特查拉曾与X战警核心成员“暴风女”奥萝洛举行盛大王室婚礼并结为夫妻。',
      },
    ],
    actor: {
      name: '查德维克·博斯曼',
      englishName: 'Chadwick Boseman',
      tenure: '2016 — 2021（永远的瓦坎达国王）',
      notableWorks: [
        { title: '蓝调天后', year: '2020', genre: '音乐剧情 · 奥斯卡男主提名' },
        { title: '42号传奇', year: '2013', genre: '体育传记' },
        { title: '激乐人心', year: '2014', genre: '人物传记' },
        { title: '马歇尔', year: '2017', genre: '律政传记' },
      ],
    },
  },
  'star-lord': {
    group: 'cosmic',
    abilityProfileTitle: '星际奇兵 · 临场战术机动型',
    comicDifferences: [
      {
        topic: '生父身份',
        mcu: '将星爵生父改编为活体行星天神族“伊戈”，使其曾短暂觉醒天神光能。',
        comic: '漫画中星爵生父是斯巴达克斯星际帝国的国王杰森，奎尔是流落地球的星际王子。',
      },
      {
        topic: '性格与怀旧流行文化',
        mcu: '凭借随身听老歌与幽默不羁的反英雄气质大放异彩，反过来影响了此后漫威漫画的星爵人设。',
        comic: '2014年电影上映前，漫画星爵性格更为严肃冷峻，是典型的星际硬派军事指挥官。',
      },
    ],
    actor: {
      name: '克里斯·帕拉特',
      englishName: 'Chris Pratt',
      tenure: '2014 — 至今',
      notableWorks: [
        { title: '侏罗纪世界', year: '2015', genre: '科幻冒险' },
        { title: '公园与游憩', year: '2009', genre: '经典情景喜剧' },
        { title: '太空旅客', year: '2016', genre: '科幻剧情' },
        { title: '超级马力欧兄弟大电影', year: '2023', genre: '动画冒险（配音）' },
      ],
    },
  },
  'captain-marvel': {
    group: 'cosmic',
    abilityProfileTitle: '双星光子 · 超光速巡航型',
    comicDifferences: [
      {
        topic: '能力起源媒介',
        mcu: '因摧毁迈·威尔研发的宇宙魔方（空间宝石）光速引擎，直接吸收空间宝石光子能量。',
        comic: '漫画中卡罗尔是因克里族“精神磁能机”爆炸，与初代惊奇队长迈·威尔的基因融合而获得超能力。',
      },
      {
        topic: '登场时间线与称号演变',
        mcu: '1995年即作为地球首位宇宙级英雄活跃，启发了尼克·弗瑞命名“复仇者计划”。',
        comic: '漫画中卡罗尔曾长期使用“惊奇女士（Ms. Marvel）”与“双星”称号，2012年才正式接棒惊奇队长。',
      },
    ],
    actor: {
      name: '布丽·拉尔森',
      englishName: 'Brie Larson',
      tenure: '2019 — 至今',
      notableWorks: [
        { title: '房间', year: '2015', genre: '剧情片 · 奥斯卡最佳女主角' },
        { title: '少年收容所', year: '2013', genre: '独立剧情' },
        { title: '化学课', year: '2023', genre: '年代女性剧' },
        { title: '金刚：骷髅岛', year: '2017', genre: '奇幻动作冒险' },
      ],
    },
  },
  hawkeye: {
    group: 'avengers',
    abilityProfileTitle: '神射侦察 · 战术控场专家型',
    comicDifferences: [
      {
        topic: '家庭背景与生活状态',
        mcu: '设定为拥有秘密农场的顾家好丈夫与三孩之父，是复联中最具人间烟火气的精神锚点。',
        comic: '主宇宙（616）漫画中的巴顿多为漂泊不羁的孤狼式城市英雄，该家庭设定灵感取自“终极宇宙”。',
      },
      {
        topic: '马戏团出身与耳疾',
        mcu: '弱化早期马戏团反派经历，强调神盾局王牌特工背景，并在剧集《鹰眼》中还原佩戴助听器设定。',
        comic: '漫画中克林特自幼在马戏团向剑客与捷射习艺，曾因反派利用误入歧途，后以经典紫色面罩造型加入复联。',
      },
    ],
    actor: {
      name: '杰瑞米·雷纳',
      englishName: 'Jeremy Renner',
      tenure: '2011 — 至今',
      notableWorks: [
        { title: '拆弹部队', year: '2008', genre: '战争惊悚 · 奥斯卡男主提名' },
        { title: '降临', year: '2016', genre: '硬核科幻' },
        { title: '城中大盗', year: '2010', genre: '犯罪剧情 · 奥斯卡男配提名' },
        { title: '金斯敦市长', year: '2021', genre: '犯罪剧情剧' },
      ],
    },
  },
};
