const arena = document.querySelector("#arena");
const canvas = document.querySelector("#fxCanvas");
const ctx = canvas.getContext("2d");

const ui = {
  score: document.querySelector("#score"),
  combo: document.querySelector("#combo"),
  wpm: document.querySelector("#wpm"),
  accuracy: document.querySelector("#accuracy"),
  lives: document.querySelector("#lives"),
  chargeText: document.querySelector("#chargeText"),
  chargeBar: document.querySelector("#chargeBar"),
  chargeReady: document.querySelector("#chargeReady"),
  chargeReadyHint: document.querySelector("#chargeReadyHint"),
  missionText: document.querySelector("#missionText"),
  missionBar: document.querySelector("#missionBar"),
  typedGhost: document.querySelector("#typedGhost"),
  typedText: document.querySelector("#typedText"),
  toast: document.querySelector("#toast"),
  eventHud: document.querySelector("#eventHud"),
  eventName: document.querySelector("#eventName"),
  eventTimer: document.querySelector("#eventTimer"),
  frenzyHud: document.querySelector("#frenzyHud"),
  frenzyTimer: document.querySelector("#frenzyTimer"),
  feed: document.querySelector("#feed"),
  core: document.querySelector("#core"),
  arenaWrap: document.querySelector(".arena-wrap"),
  startBtn: document.querySelector("#startBtn"),
  pauseBtn: document.querySelector("#pauseBtn"),
  restartBtn: document.querySelector("#restartBtn"),
  result: document.querySelector("#result"),
  finalScore: document.querySelector("#finalScore"),
  bestCombo: document.querySelector("#bestCombo"),
  finalWpm: document.querySelector("#finalWpm"),
  finalAccuracy: document.querySelector("#finalAccuracy"),
  bossHud: document.querySelector("#bossHud"),
  bossName: document.querySelector("#bossName"),
  bossBar: document.querySelector("#bossBar"),
  bossMechanic: document.querySelector("#bossMechanic"),
  upgrade: document.querySelector("#upgrade"),
  upgradeOptions: document.querySelector("#upgradeOptions"),
  zhStyle: document.querySelector("#zhStyle"),
  languageGate: document.querySelector("#languageGate"),
  pinyinKeyboard: document.querySelector("#pinyinKeyboard"),
  mobileInput: document.querySelector("#mobileInput"),
  keyboardKeys: [...document.querySelectorAll("[data-key]")],
  entryLanguageButtons: [...document.querySelectorAll("[data-entry-lang]")],
  entryInputButtons: [...document.querySelectorAll("[data-entry-input]")],
  inputButtons: [...document.querySelectorAll("[data-input-method]")],
  gateConfirm: document.querySelector("#gateConfirm"),
  pulseKey: document.querySelector('[data-key=" "]'),
  difficultyRange: document.querySelector("#difficultyRange"),
  difficultyValue: document.querySelector("#difficultyValue"),
  langButtons: [...document.querySelectorAll(".lang-btn")],
  zhStyleButtons: [...document.querySelectorAll(".zh-style-btn")],
  chapterName: document.querySelector("#chapterName"),
  chapterButtons: [...document.querySelectorAll(".chapter-node")],
};

const dictionaries = {
  en: {
    easy: [
      "spark", "flash", "orbit", "pixel", "laser", "brave", "quick", "focus",
      "drift", "light", "guard", "shift", "storm", "blast", "hover", "level",
      "wave", "moon", "nova", "dash", "power", "speed", "sword", "magic",
      "cloud", "flame", "frost", "sound", "dream", "stone", "metal", "night",
      "green", "arrow", "skill", "jump", "quest", "bonus", "block", "strike",
    ],
    medium: [
      "cipher", "vector", "signal", "rocket", "matrix", "cosmic", "charge",
      "portal", "fusion", "keyboard", "rhythm", "victory", "control", "galaxy",
      "thunder", "crystal", "warrior", "monster", "phantom", "gravity", "mission",
      "reactor", "network", "voltage", "eclipse", "nebula", "turbo", "beacon",
      "diamond", "hunter", "temple", "energy", "comet", "shadow", "future",
    ],
    hard: [
      "hyperdrive", "checkpoint", "nightfall", "overclock", "starlight",
      "prototype", "blackout", "afterimage", "resonance", "firewall",
      "thunderbolt", "interceptor", "constellation", "cybernetic", "shockwave",
      "breakthrough", "transmission", "acceleration", "battlestation", "unstoppable",
      "quantumfield", "masterpiece", "counterattack", "electromagnetic",
    ],
    powers: [
      { key: "freeze", input: "freeze", display: "freeze" },
      { key: "shield", input: "shield", display: "shield" },
      { key: "burst", input: "burst", display: "burst" },
      { key: "repair", input: "repair", display: "repair" },
    ],
  },
  zh: {
    easy: [
      { input: "xing", display: "星" },
      { input: "feng", display: "风" },
      { input: "guang", display: "光" },
      { input: "yun", display: "云" },
      { input: "huo", display: "火" },
      { input: "shui", display: "水" },
      { input: "shan", display: "山" },
      { input: "lin", display: "林" },
      { input: "kuai", display: "快" },
      { input: "yong", display: "勇" },
      { input: "shou", display: "守" },
      { input: "ji", display: "击" },
      { input: "tian", display: "天" },
      { input: "di", display: "地" },
      { input: "lei", display: "雷" },
      { input: "dian", display: "电" },
      { input: "yu", display: "雨" },
      { input: "xue", display: "雪" },
      { input: "hai", display: "海" },
      { input: "yue", display: "月" },
      { input: "ri", display: "日" },
      { input: "jian", display: "剑" },
      { input: "long", display: "龙" },
      { input: "meng", display: "梦" },
      { input: "xin", display: "心" },
      { input: "fei", display: "飞" },
      { input: "pao", display: "跑" },
      { input: "zhan", display: "战" },
      { input: "ying", display: "影" },
      { input: "hong", display: "红" },
      { input: "lan", display: "蓝" },
      { input: "jin", display: "金" },
    ],
    medium: [
      { input: "xingguang", display: "星光" },
      { input: "fengbao", display: "风暴" },
      { input: "huojian", display: "火箭" },
      { input: "mima", display: "密码" },
      { input: "juzhen", display: "矩阵" },
      { input: "jieneng", display: "节能" },
      { input: "shandian", display: "闪电" },
      { input: "weilan", display: "蔚蓝" },
      { input: "shengli", display: "胜利" },
      { input: "jizhong", display: "集中" },
      { input: "beijing", display: "北京" },
      { input: "shanghai", display: "上海" },
      { input: "chengdu", display: "成都" },
      { input: "huoguo", display: "火锅" },
      { input: "jiaozi", display: "饺子" },
      { input: "nanjing", display: "南京" },
      { input: "wuhan", display: "武汉" },
      { input: "hangzhou", display: "杭州" },
      { input: "xian", display: "西安" },
      { input: "chongqing", display: "重庆" },
      { input: "shenzhen", display: "深圳" },
      { input: "changsha", display: "长沙" },
      { input: "qingdao", display: "青岛" },
      { input: "kaoya", display: "烤鸭" },
      { input: "miantiao", display: "面条" },
      { input: "baozi", display: "包子" },
      { input: "doufu", display: "豆腐" },
      { input: "chaofan", display: "炒饭" },
      { input: "naicha", display: "奶茶" },
      { input: "qiaokeli", display: "巧克力" },
      { input: "taiyang", display: "太阳" },
      { input: "yueliang", display: "月亮" },
      { input: "caohai", display: "草海" },
      { input: "shijie", display: "世界" },
      { input: "weilai", display: "未来" },
      { input: "mengxiang", display: "梦想" },
      { input: "qiji", display: "奇迹" },
      { input: "maoxian", display: "冒险" },
      { input: "tiaozhan", display: "挑战" },
      { input: "yuzhou", display: "宇宙" },
    ],
    hard: [
      { input: "chaoguangsu", display: "超光速" },
      { input: "heikedun", display: "黑客盾" },
      { input: "xingjicheng", display: "星际城" },
      { input: "fanghuoqiang", display: "防火墙" },
      { input: "liuguangying", display: "流光影" },
      { input: "kongjianmen", display: "空间门" },
      { input: "yixinyiyi", display: "一心一意" },
      { input: "wanbiguizhao", display: "完璧归赵" },
      { input: "huahaoyueyuan", display: "花好月圆" },
      { input: "qianlizhixing", display: "千里之行" },
      { input: "yongwangzhiqian", display: "勇往直前" },
      { input: "quanshenguanzhu", display: "全神贯注" },
      { input: "baizhanbaisheng", display: "百战百胜" },
      { input: "fengchidianche", display: "风驰电掣" },
      { input: "shandianchujie", display: "闪电出击" },
      { input: "xingchendahai", display: "星辰大海" },
      { input: "tianmaxingkong", display: "天马行空" },
      { input: "wusuobuneng", display: "无所不能" },
      { input: "yimingjingren", display: "一鸣惊人" },
      { input: "shizaibide", display: "势在必得" },
      { input: "pochengzhen", display: "破城阵" },
      { input: "chaoyuejixian", display: "超越极限" },
      { input: "jianyingshanguang", display: "剑影闪光" },
      { input: "leitingwanjun", display: "雷霆万钧" },
    ],
    powers: [
      { key: "freeze", input: "dongjie", display: "冻结" },
      { key: "shield", input: "hudun", display: "护盾" },
      { key: "burst", input: "baofa", display: "爆发" },
      { key: "repair", input: "xiufu", display: "修复" },
    ],
  },
};

const bossDictionaries = {
  zh: [
    { input: "xingjifangxian", display: "星际防线", name: "星际防线" },
    { input: "jianpanshouhuzhe", display: "键盘守护者", name: "键盘守护者" },
    { input: "chaoguangsujueduizhen", display: "超光速决斗阵", name: "超光速决斗阵" },
    { input: "leitingxingjikongjian", display: "雷霆星际空间", name: "雷霆星际空间" },
    { input: "wuxianhuolifengbao", display: "无限火力风暴", name: "无限火力风暴" },
    { input: "chaoyuejixiandawang", display: "超越极限大王", name: "超越极限大王" },
  ],
  en: [
    { input: "keyboardguardian", display: "KEYBOARD GUARDIAN", name: "KEYBOARD GUARDIAN" },
    { input: "hyperdrivefortress", display: "HYPERDRIVE FORTRESS", name: "HYPERDRIVE FORTRESS" },
    { input: "thunderstormcommander", display: "THUNDERSTORM COMMANDER", name: "THUNDERSTORM COMMANDER" },
    { input: "quantumstrikeengine", display: "QUANTUM STRIKE ENGINE", name: "QUANTUM STRIKE ENGINE" },
  ],
};

const chapters = {
  nature: {
    label: "自然之境",
    zh: [
      { input: "qingfeng", display: "清风" }, { input: "shanhai", display: "山海" },
      { input: "senlin", display: "森林" }, { input: "xingkong", display: "星空" },
      { input: "luori", display: "落日" }, { input: "xueyuan", display: "雪原" },
      { input: "caoyuan", display: "草原" }, { input: "pubu", display: "瀑布" },
      { input: "haiyang", display: "海洋" }, { input: "chenwu", display: "晨雾" },
      { input: "leiyu", display: "雷雨" }, { input: "shangu", display: "山谷" },
    ],
    en: ["forest", "river", "sunrise", "meadow", "thunder", "waterfall", "ocean", "valley", "breeze", "snowfield", "starlight", "wildflower"],
    boss: {
      zh: { input: "wanwuzhuling", display: "万物主灵", name: "万物主灵" },
      en: { input: "wildwoodguardian", display: "WILDWOOD GUARDIAN", name: "WILDWOOD GUARDIAN" },
    },
  },
  city: {
    label: "霓虹都市",
    zh: [
      { input: "beijing", display: "北京" }, { input: "shanghai", display: "上海" },
      { input: "chengdu", display: "成都" }, { input: "wuhan", display: "武汉" },
      { input: "hangzhou", display: "杭州" }, { input: "chongqing", display: "重庆" },
      { input: "shenzhen", display: "深圳" }, { input: "changsha", display: "长沙" },
      { input: "qingdao", display: "青岛" }, { input: "nanjing", display: "南京" },
      { input: "dengta", display: "灯塔" }, { input: "ditie", display: "地铁" },
    ],
    en: ["beijing", "shanghai", "subway", "skyline", "traffic", "station", "avenue", "tower", "market", "harbor", "neon", "crossroad"],
    boss: {
      zh: { input: "nihongjuxing", display: "霓虹巨型机", name: "霓虹巨型机" },
      en: { input: "neoncityengine", display: "NEON CITY ENGINE", name: "NEON CITY ENGINE" },
    },
  },
  food: {
    label: "美食星球",
    zh: [
      { input: "huoguo", display: "火锅" }, { input: "jiaozi", display: "饺子" },
      { input: "kaoya", display: "烤鸭" }, { input: "miantiao", display: "面条" },
      { input: "baozi", display: "包子" }, { input: "doufu", display: "豆腐" },
      { input: "chaofan", display: "炒饭" }, { input: "naicha", display: "奶茶" },
      { input: "qiaokeli", display: "巧克力" }, { input: "bingqilin", display: "冰淇淋" },
      { input: "shaokao", display: "烧烤" }, { input: "tangyuan", display: "汤圆" },
    ],
    en: ["noodle", "dumpling", "hotpot", "chocolate", "icecream", "sandwich", "pancake", "cookie", "barbecue", "pudding", "cheesecake", "lemonade"],
    boss: {
      zh: { input: "taotieshenwang", display: "饕餮神王", name: "饕餮神王" },
      en: { input: "banquetoverlord", display: "BANQUET OVERLORD", name: "BANQUET OVERLORD" },
    },
  },
  idiom: {
    label: "成语秘境",
    zh: [
      { input: "yixinyiyi", display: "一心一意" }, { input: "huahaoyueyuan", display: "花好月圆" },
      { input: "yongwangzhiqian", display: "勇往直前" }, { input: "quanshenguanzhu", display: "全神贯注" },
      { input: "baizhanbaisheng", display: "百战百胜" }, { input: "fengchidianche", display: "风驰电掣" },
      { input: "tianmaxingkong", display: "天马行空" }, { input: "yimingjingren", display: "一鸣惊人" },
      { input: "shizaibide", display: "势在必得" }, { input: "wanbiguizhao", display: "完璧归赵" },
      { input: "qianlizhixing", display: "千里之行" }, { input: "xingchendahai", display: "星辰大海" },
    ],
    en: ["breakthrough", "masterpiece", "determination", "concentration", "unstoppable", "imagination", "perseverance", "adventure", "victorious", "lightningfast", "braveheart", "milestone"],
    boss: {
      zh: { input: "wanzicijun", display: "万字词君", name: "万字词君" },
      en: { input: "lexiconemperor", display: "LEXICON EMPEROR", name: "LEXICON EMPEROR" },
    },
  },
  cosmic: {
    label: "星际终章",
    zh: [
      { input: "chaoguangsu", display: "超光速" }, { input: "heikedun", display: "黑客盾" },
      { input: "xingjicheng", display: "星际城" }, { input: "fanghuoqiang", display: "防火墙" },
      { input: "kongjianmen", display: "空间门" }, { input: "liangziji", display: "量子机" },
      { input: "yinhe", display: "银河" }, { input: "xingyun", display: "星云" },
      { input: "chuansong", display: "传送" }, { input: "heixuanwo", display: "黑旋涡" },
      { input: "xingjian", display: "星舰" }, { input: "yueqian", display: "跃迁" },
    ],
    en: ["hyperdrive", "starship", "quantum", "blackhole", "teleport", "cybernetic", "constellation", "supernova", "spacesuit", "asteroid", "moonbase", "wormhole"],
    boss: {
      zh: { input: "yinhezhongjizhe", display: "银河终结者", name: "银河终结者" },
      en: { input: "galaxyterminator", display: "GALAXY TERMINATOR", name: "GALAXY TERMINATOR" },
    },
  },
};

const chapterOrder = Object.keys(chapters);
const eliteTypes = ["stealth", "haste", "armored", "clone"];
const eliteLabels = { stealth: "隐身", haste: "号令", armored: "装甲", clone: "复制" };
const emergencyEvents = {
  blackout: { label: "黑屏模式", duration: 8000 },
  rift: { label: "时间裂缝", duration: 9000 },
  gold: { label: "金币雨", duration: 8500 },
  overload: { label: "核心过载", duration: 7500 },
};

const bossMechanics = {
  nature: { label: "树皮护甲：需要连续击破两层" },
  city: { label: "信号封锁：部分按键会暂时失效" },
  food: { label: "盛宴召唤：不断呼叫食物小怪" },
  idiom: { label: "迷雾古卷：拼音提示会周期消失" },
  cosmic: { label: "空间跃迁：会突然逼近核心" },
};

const wordTraits = [
  { key: "gold", chance: 0.12 },
  { key: "ice", chance: 0.09 },
  { key: "split", chance: 0.08 },
  { key: "volatile", chance: 0.07 },
];

const upgradePool = [
  { key: "slow", title: "缓速力场", detail: "词块速度降低 12%" },
  { key: "score", title: "高能增幅", detail: "所有得分提高 20%" },
  { key: "repair", title: "核心修复", detail: "回复 2 点核心" },
  { key: "shield", title: "备用护盾", detail: "立即获得 1 层护盾" },
  { key: "charge", title: "能量回收", detail: "能量获取提高 35%" },
  { key: "mercy", title: "容错协议", detail: "抵消下一次打错伤害" },
];

const modeConfig = {
  beginner: {
    spawn: 3200,
    speed: 18,
    bossSpeed: 18,
    lives: 12,
    maxWords: 2,
    upgradeAt: 6,
    bossAt: 16,
    dashChance: 0.14,
    dashDistance: 72,
    dashWarning: 650,
    dashStartMin: 0.38,
    dashStartRange: 0.18,
    eliteChance: 0.04,
    scoreMultiplier: 0.75,
    wordLevelBoost: -2,
    label: "菜鸡专属",
  },
  easy: {
    spawn: 2300,
    speed: 28,
    bossSpeed: 28,
    lives: 8,
    maxWords: 3,
    dashChance: 0.28,
    dashDistance: 100,
    dashWarning: 520,
    dashStartMin: 0.32,
    dashStartRange: 0.2,
    eliteChance: 0.07,
    scoreMultiplier: 0.9,
    wordLevelBoost: -1,
    label: "简单",
  },
  normal: {
    spawn: 1850,
    speed: 42,
    bossSpeed: 38,
    lives: 6,
    maxWords: 4,
    dashChance: 0.36,
    dashPity: 3,
    dashDistance: 135,
    dashWarning: 420,
    dashStartMin: 0.28,
    dashStartRange: 0.2,
    eliteChance: 0.11,
    scoreMultiplier: 1,
    wordLevelBoost: -1,
    label: "一般",
  },
  hard: {
    spawn: 1450,
    speed: 58,
    bossSpeed: 50,
    lives: 5,
    maxWords: 5,
    dashChance: 0.48,
    dashPity: 2,
    dashDistance: 175,
    dashWarning: 330,
    dashStartMin: 0.23,
    dashStartRange: 0.2,
    eliteChance: 0.15,
    scoreMultiplier: 1.2,
    wordLevelBoost: 0,
    label: "困难",
  },
  extreme: {
    spawn: 1080,
    speed: 74,
    bossSpeed: 64,
    lives: 4,
    maxWords: 6,
    dashChance: 0.62,
    dashPity: 2,
    dashDistance: 220,
    dashWarning: 250,
    dashStartMin: 0.18,
    dashStartRange: 0.2,
    eliteChance: 0.2,
    scoreMultiplier: 1.45,
    wordLevelBoost: 1,
    label: "超难",
  },
};

const difficultyOrder = ["beginner", "easy", "normal", "hard", "extreme"];

const state = {
  language: "zh",
  inputMethod: "physical",
  zhStyle: "hint",
  chapter: "nature",
  mode: "beginner",
  running: false,
  paused: false,
  words: [],
  particles: [],
  typed: "",
  targetId: null,
  score: 0,
  combo: 0,
  bestCombo: 0,
  hits: 0,
  misses: 0,
  chars: 0,
  wrong: 0,
  charge: 0,
  chargeReadyNotified: false,
  lives: modeConfig.beginner.lives,
  startedAt: 0,
  lastFrame: 0,
  lastSpawn: 0,
  freezeUntil: 0,
  invincibleUntil: 0,
  shield: 0,
  mercy: 0,
  speedMultiplier: 1,
  scoreMultiplier: 1,
  chargeMultiplier: 1,
  nextUpgradeAt: 6,
  nextBossAt: 16,
  bossActive: false,
  bossId: null,
  bossWave: 0,
  upgradeOpen: false,
  perfectWords: 0,
  recentWords: [],
  dashDryStreak: 0,
  eventKey: null,
  eventUntil: 0,
  nextEventAt: 0,
  nextSupplyAt: 5,
  lastSupplyAt: 0,
  frenzyUntil: 0,
  nextFrenzyAt: 50,
  bossNextAction: 0,
  blockedKeys: [],
  blockedUntil: 0,
  ended: false,
};

let wordId = 0;
let openingSpawnTimers = [];
let animationFrameId = 0;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(rect.width * ratio);
  canvas.height = Math.floor(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getArenaSize() {
  const rect = arena.getBoundingClientRect();
  return { width: rect.width, height: rect.height };
}

function getDefenseLine() {
  const { height } = getArenaSize();
  return height - (state.language === "zh" ? 245 : 92);
}

function normalizeEntry(entry) {
  return typeof entry === "string"
    ? { input: entry, display: entry, key: entry }
    : entry;
}

function getWordPool(level) {
  const chapterPool = chapters[state.chapter][state.language];
  const bank = dictionaries[state.language];
  if (level > 3) return [...chapterPool, ...bank.hard];
  if (level > 1) return [...chapterPool, ...bank.medium];
  return chapterPool;
}

function pickWordEntry(level) {
  const pool = getWordPool(level).map(normalizeEntry);
  const fresh = pool.filter((entry) => !state.recentWords.includes(entry.input));
  const entry = pick(fresh.length ? fresh : pool);
  state.recentWords.push(entry.input);
  if (state.recentWords.length > 10) state.recentWords.shift();
  return entry;
}

function getPowerEntry(key) {
  const powers = dictionaries[state.language].powers;
  return powers.find((entry) => entry.key === key) || powers[0];
}

function pickPowerEntry() {
  return pick(dictionaries[state.language].powers);
}

function pickTrait() {
  if (state.mode === "beginner") {
    const roll = Math.random();
    if (roll < 0.12) return "gold";
    if (roll < 0.22) return "ice";
    return "normal";
  }
  const roll = Math.random();
  let total = 0;
  for (const trait of wordTraits) {
    total += trait.chance;
    if (roll < total) return trait.key;
  }
  return "normal";
}

function createWord(options = {}) {
  const { width, height } = getArenaSize();
  const elapsed = Math.max(0, performance.now() - state.startedAt);
  const config = modeConfig[state.mode];
  const level = Math.max(0, Math.floor(elapsed / 22000) + config.wordLevelBoost);
  const isBoss = Boolean(options.isBoss);
  const isPower = !isBoss && !options.entry && Math.random() < 0.13;
  const entry = options.entry || (isPower ? pickPowerEntry() : pickWordEntry(level));
  const trait = isPower || isBoss ? "normal" : options.trait || pickTrait();
  const hidePinyin =
    state.language === "zh" &&
    state.zhStyle === "challenge" &&
    !isPower &&
    !isBoss &&
    Math.random() < 0.32;
  const dashEligible = !isPower && !isBoss && !options.disableDash;
  const pityDash =
    dashEligible &&
    Number.isInteger(config.dashPity) &&
    state.dashDryStreak >= config.dashPity;
  const canDash =
    dashEligible &&
    (options.forceDash || pityDash || Math.random() < config.dashChance);
  if (dashEligible && Number.isInteger(config.dashPity)) {
    state.dashDryStreak = canDash ? 0 : state.dashDryStreak + 1;
  }
  const el = document.createElement("div");
  const laneCount = width > 640 ? 6 : width > 460 ? 4 : 3;
  const busy = new Set(state.words.filter((word) => word.y < 110).map((word) => word.lane));
  const openLanes = [...Array(laneCount).keys()].filter((lane) => !busy.has(lane));
  const lane = openLanes.length ? pick(openLanes) : Math.floor(Math.random() * laneCount);
  const laneWidth = width / laneCount;
  const jitter = (Math.random() - 0.5) * Math.min(22, laneWidth * 0.22);
  const x = Number.isFinite(options.x)
    ? options.x
    : isBoss
    ? width / 2
    : Math.max(58, Math.min(width - 58, laneWidth * (lane + 0.5) + jitter));
  const baseSpeed = isBoss
    ? config.bossSpeed * (1 + state.bossWave * 0.08)
    : config.speed + level * 5 + Math.random() * 12 + entry.input.length * 0.9;
  const speed = baseSpeed * state.speedMultiplier;
  const eliteType =
    !isPower &&
    !isBoss &&
    !options.disableElite &&
    (options.eliteType || (Math.random() < config.eliteChance ? pick(eliteTypes) : null));

  el.className = `word trait-${trait}${isPower ? " is-power" : ""}${isBoss ? " is-boss" : ""}${canDash ? " is-dasher" : ""}${eliteType ? ` is-elite elite-${eliteType}` : ""}`;
  el.innerHTML = `<span class="trait-badge"></span><span class="word-label"></span><span class="word-type"><span class="done"></span><span class="left"></span></span>`;
  el.title = entry.display && entry.display !== entry.input ? `${entry.display} ${entry.input}` : entry.input;
  arena.appendChild(el);

  const word = {
    id: ++wordId,
    text: entry.input,
    display: entry.display,
    name: entry.name || entry.display,
    powerKey: entry.key,
    typed: 0,
    mistakes: 0,
    level,
    lane,
    x,
    y: Number.isFinite(options.y) ? options.y : 30,
    speed,
    isPower,
    isBoss,
    trait,
    hidePinyin,
    eliteType,
    armor: eliteType === "armored" ? 2 : 1,
    cloneAt: eliteType === "clone" ? performance.now() + 2600 + Math.random() * 2200 : 0,
    cloned: false,
    stealthHidden: false,
    canDash,
    dashState: "idle",
    dashAtY: height * (config.dashStartMin + Math.random() * config.dashStartRange),
    dashWarningUntil: 0,
    dashEffectUntil: 0,
    el,
  };
  state.words.push(word);
  updateWordElement(word);
  return word;
}

function updateWordElement(word) {
  word.el.style.transform = `translate(${word.x}px, ${word.y}px) translate(-50%, -50%)`;
  word.el.classList.toggle("is-target", word.id === state.targetId);
  word.el.classList.toggle("is-danger", word.y > getDefenseLine() - 118);
  word.el.classList.toggle("is-dash-warning", word.dashState === "warning");
  word.el.classList.toggle("is-dashing", performance.now() < word.dashEffectUntil);
  const traitLabels = { gold: "双倍", ice: "冻结", split: "分裂", volatile: "危险" };
  word.el.querySelector(".trait-badge").textContent = [
    word.hidePinyin ? "默写" : "",
    word.eliteType ? eliteLabels[word.eliteType] : "",
    word.eliteType === "armored" && word.armor === 1 ? "破甲" : "",
    traitLabels[word.trait] || "",
  ]
    .filter(Boolean)
    .join("·");
  word.el.querySelector(".word-label").textContent =
    word.display && word.display !== word.text ? word.display : "";
  word.el.title = word.display && word.display !== word.text ? `${word.display} ${word.text}` : word.text;
  const showPinyin =
    !word.hidePinyin &&
    !word.stealthHidden &&
    !(state.eventKey === "blackout" && state.language === "zh");
  word.el.querySelector(".word-type").classList.toggle("is-hidden", !showPinyin);
  word.el.querySelector(".done").textContent = showPinyin ? word.text.slice(0, word.typed) : "";
  word.el.querySelector(".left").textContent = showPinyin ? word.text.slice(word.typed) : "";
}

function getEliteSpeedFactor(word) {
  const commanderNearby = state.words.some(
    (other) =>
      other.id !== word.id &&
      other.eliteType === "haste" &&
      Math.abs(other.y - word.y) < 150,
  );
  return commanderNearby ? 1.32 : 1;
}

function updateElite(word, now) {
  if (word.eliteType === "stealth") {
    word.stealthHidden = Math.floor((now + word.id * 170) / 950) % 2 === 1;
  }
  if (
    word.eliteType === "clone" &&
    !word.cloned &&
    now >= word.cloneAt &&
    state.words.length < modeConfig[state.mode].maxWords + 2
  ) {
    word.cloned = true;
    createWord({
      entry: { input: word.text, display: word.display },
      trait: "normal",
      disableElite: true,
      disableDash: true,
      x: Math.max(58, Math.min(getArenaSize().width - 58, word.x + (Math.random() > 0.5 ? 74 : -74))),
      y: Math.max(34, word.y - 48),
    });
    showFloat("复制", word.x, word.y - 24, "danger");
    addFeed("复制精英制造了一个分身。");
  }
}

function updateDash(word, now, frozen) {
  if (!word.canDash || word.dashState === "done" || frozen) return;

  if (word.dashState === "idle" && word.y >= word.dashAtY) {
    word.dashState = "warning";
    word.dashWarningUntil = now + modeConfig[state.mode].dashWarning;
    word.el.classList.add("is-dash-warning");
    return;
  }

  if (word.dashState === "warning" && now >= word.dashWarningUntil) {
    word.dashState = "done";
    word.dashEffectUntil = now + 220;
    word.y += modeConfig[state.mode].dashDistance * state.speedMultiplier;
    spawnBurst(word.x, word.y, "#ff4d6d", 12);
    showFloat("突袭", word.x, word.y - 24, "danger");
    shakeArena(false);
  }
}

function setToast(text) {
  ui.toast.textContent = text;
  ui.toast.style.opacity = "1";
  ui.toast.style.transform = "translateX(-50%) translateY(0)";
  window.clearTimeout(setToast.timer);
  setToast.timer = window.setTimeout(() => {
    ui.toast.style.opacity = "0.5";
    ui.toast.style.transform = "translateX(-50%) translateY(-6px)";
  }, 800);
}

function addFeed(text) {
  const item = document.createElement("p");
  item.textContent = text;
  ui.feed.appendChild(item);
  while (ui.feed.children.length > 6) ui.feed.firstElementChild.remove();
}

function spawnBurst(x, y, color = "#69f2c2", count = 22) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 70 + Math.random() * 190;
    state.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.45 + Math.random() * 0.35,
      max: 0.8,
      size: 2 + Math.random() * 4,
      color,
    });
  }
}

function showFloat(text, x, y, tone = "mint") {
  const float = document.createElement("span");
  float.className = `score-float tone-${tone}`;
  float.textContent = text;
  float.style.left = `${x}px`;
  float.style.top = `${y}px`;
  arena.appendChild(float);
  window.setTimeout(() => float.remove(), 900);
}

function shakeArena(strong = false) {
  arena.classList.remove("shake", "shake-strong");
  void arena.offsetWidth;
  arena.classList.add(strong ? "shake-strong" : "shake");
  window.setTimeout(() => arena.classList.remove("shake", "shake-strong"), 280);
}

function flashWrong(word) {
  if (!word?.el?.isConnected) return;
  word.el.classList.add("is-wrong");
  window.setTimeout(() => word.el.classList.remove("is-wrong"), 260);
}

function removeWord(word, burst = true) {
  if (burst) spawnBurst(word.x, word.y, word.isPower ? "#f7c948" : "#69f2c2");
  word.el.remove();
  state.words = state.words.filter((item) => item.id !== word.id);
  if (state.targetId === word.id) state.targetId = null;
}

function damageCore(message, x, y, amount = 1) {
  state.combo = 0;

  if (performance.now() < state.invincibleUntil) {
    showFloat("保护中", x, y, "blue");
    return;
  }

  if (state.mercy > 0) {
    state.mercy -= 1;
    setToast("容错协议");
    showFloat("免伤", x, y, "blue");
    return;
  }

  if (state.shield > 0) {
    state.shield -= 1;
    setToast("护盾抵消");
    addFeed("护盾挡下了一次失误。");
    return;
  }

  state.lives = Math.max(0, state.lives - amount);
  state.invincibleUntil = performance.now() + 500;
  ui.core.classList.add("is-hit");
  ui.core.classList.add("is-invincible");
  window.setTimeout(() => ui.core.classList.remove("is-hit"), 180);
  window.setTimeout(() => ui.core.classList.remove("is-invincible"), 500);
  spawnBurst(x, y, "#ff4d6d", 30);
  shakeArena(amount > 1);
  showFloat(`-${amount}`, x, y, "danger");
  setToast(`${message} 核心 ${state.lives}`);

  if (state.lives <= 0) endGame();
}

function triggerFrenzy() {
  state.frenzyUntil = performance.now() + 8000;
  state.nextFrenzyAt += 50;
  ui.frenzyHud.hidden = false;
  ui.arenaWrap.classList.add("is-frenzy");
  spawnBurst(getArenaSize().width / 2, getArenaSize().height / 2, "#f06455", 70);
  setToast("狂热模式：双倍得分");
  addFeed("连击点燃狂热模式，8 秒内得分翻倍。");
}

function endFrenzy() {
  state.frenzyUntil = 0;
  ui.frenzyHud.hidden = true;
  ui.arenaWrap.classList.remove("is-frenzy");
}

function awardSupply() {
  const reward = 260 + state.nextSupplyAt * 12;
  state.score += reward;
  state.charge = Math.min(100, state.charge + 25);
  if (state.nextSupplyAt % 15 === 0) state.shield = Math.min(3, state.shield + 1);
  state.lastSupplyAt = state.nextSupplyAt;
  state.nextSupplyAt += 5;
  const { width } = getArenaSize();
  spawnBurst(width / 2, 120, "#e5a900", 42);
  showFloat(`补给 +${reward}`, width / 2, 150, "gold");
  setToast("补给抵达");
  addFeed(`补给抵达：+${reward} 分、+25% 能量。`);
}

function endEmergencyEvent() {
  if (!state.eventKey) return;
  const label = emergencyEvents[state.eventKey].label;
  state.eventKey = null;
  state.eventUntil = 0;
  ui.eventHud.hidden = true;
  ui.arenaWrap.removeAttribute("data-event");
  state.words.forEach(updateWordElement);
  addFeed(`${label}结束，规则恢复正常。`);
}

function startEmergencyEvent() {
  const keys = Object.keys(emergencyEvents).filter(
    (key) => key !== "blackout" || state.language === "zh",
  );
  const key = pick(keys);
  const event = emergencyEvents[key];
  state.eventKey = key;
  state.eventUntil = performance.now() + event.duration;
  state.nextEventAt = state.eventUntil + 18000 + Math.random() * 9000;
  ui.eventName.textContent = event.label;
  ui.eventHud.hidden = false;
  ui.arenaWrap.dataset.event = key;
  state.words.forEach(updateWordElement);
  setToast(event.label);
  addFeed(`紧急事件：${event.label}。`);
}

function getEventSpeedFactor(now) {
  if (state.eventKey !== "rift") return 1;
  return Math.floor(now / 900) % 2 ? 1.55 : 0.58;
}

function getTypingDamage(base = 1) {
  return base + (state.eventKey === "overload" ? 1 : 0);
}

function applyPower(powerKey) {
  if (powerKey === "freeze") {
    state.freezeUntil = performance.now() + 2800;
    setToast("冻结来袭");
  }
  if (powerKey === "shield") {
    state.shield = Math.min(3, state.shield + 1);
    setToast(`护盾 ${state.shield}`);
  }
  if (powerKey === "burst") {
    const center = getArenaSize();
    state.words
      .filter((word) => !word.isBoss)
      .slice(0, 5)
      .forEach((word) => removeWord(word, true));
    spawnBurst(center.width / 2, center.height / 2, "#ff6f61", 42);
    setToast("清屏冲击");
  }
  if (powerKey === "repair") {
    state.lives = Math.min(modeConfig[state.mode].lives, state.lives + 1);
    setToast(`核心 ${state.lives}`);
  }
}

function completeWord(word) {
  if (word.isBoss && word.bossArmor > 1) {
    word.bossArmor -= 1;
    word.typed = 0;
    word.mistakes = 0;
    state.typed = "";
    state.targetId = word.id;
    word.speed *= 0.88;
    spawnBurst(word.x, word.y, "#16a77d", 30);
    showFloat("树皮破裂", word.x, word.y - 34, "mint");
    ui.bossMechanic.textContent = "树皮已破：击破本体";
    updateWordElement(word);
    return;
  }
  if (word.eliteType === "armored" && word.armor > 1) {
    word.armor -= 1;
    word.typed = 0;
    word.mistakes = 0;
    state.typed = "";
    state.targetId = word.id;
    word.speed *= 0.86;
    spawnBurst(word.x, word.y, "#267dcc", 18);
    showFloat("装甲击破", word.x, word.y - 24, "blue");
    updateWordElement(word);
    return;
  }
  const base = 80 + word.text.length * 12;
  const comboBonus = Math.min(220, state.combo * 8);
  const traitMultiplier = word.trait === "gold" ? 2 : 1;
  const challengeMultiplier = word.hidePinyin ? 1.5 : 1;
  const eliteMultiplier = word.eliteType ? 1.8 : 1;
  const eventMultiplier = state.eventKey === "gold" ? 2 : 1;
  const frenzyMultiplier = performance.now() < state.frenzyUntil ? 2 : 1;
  const earned = Math.round(
    (base + comboBonus) *
      modeConfig[state.mode].scoreMultiplier *
      state.scoreMultiplier *
      traitMultiplier *
      challengeMultiplier *
      eliteMultiplier *
      eventMultiplier *
      frenzyMultiplier,
  );
  state.score += earned;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  state.hits += 1;
  const overloadCharge = state.eventKey === "overload" ? 2 : 1;
  const frenzyCharge = performance.now() < state.frenzyUntil ? 1.65 : 1;
  state.charge = Math.min(
    100,
    state.charge +
      (11 + word.text.length) * state.chargeMultiplier * overloadCharge * frenzyCharge,
  );
  state.typed = "";

  showFloat(`+${earned}`, word.x, word.y, word.trait === "gold" ? "gold" : "mint");
  if (word.mistakes === 0) {
    state.perfectWords += 1;
    showFloat("完美", word.x, word.y - 26, "blue");
  }

  if (word.isPower) applyPower(word.powerKey);
  if (word.trait === "ice") {
    state.freezeUntil = Math.max(state.freezeUntil, performance.now() + 2400);
    setToast("冰冻词触发");
  }
  if (state.combo && state.combo % 10 === 0) {
    state.score += 260;
    setToast(`${state.combo} 连击`);
    addFeed(`${state.combo} 连击，防线开始发光。`);
  }
  if (state.combo >= state.nextFrenzyAt) triggerFrenzy();

  const wasBoss = word.isBoss;
  removeWord(word, true);

  if (wasBoss) {
    state.bossActive = false;
    state.bossId = null;
    state.bossWave += 1;
    state.nextBossAt += 12;
    state.score += 1500;
    ui.bossHud.hidden = true;
    state.blockedKeys = [];
    updateBlockedKeys();
    spawnBurst(getArenaSize().width / 2, 140, "#f7c948", 70);
    shakeArena(true);
    setToast("Boss 击破 +1500");
    addFeed("Boss 已击破，防线获得大量能量。");
    advanceChapter();
    return;
  }

  if (state.hits >= state.nextSupplyAt) awardSupply();

  if (state.hits >= state.nextBossAt && !state.bossActive) {
    spawnBoss();
  } else if (state.hits >= state.nextUpgradeAt && !state.upgradeOpen) {
    showUpgrade();
  }
}

function missWord(word) {
  removeWord(word, false);
  state.misses += 1;
  if (word.isBoss) {
    state.bossActive = false;
    state.bossId = null;
    state.blockedKeys = [];
    updateBlockedKeys();
    ui.bossHud.hidden = true;
  }
  if (word.trait === "split" && !word.isBoss) {
    createWord({ trait: "normal" });
    createWord({ trait: "normal" });
    addFeed("分裂词突破后增殖了。");
  }
  damageCore("漏词", word.x, getDefenseLine(), word.trait === "volatile" ? 2 : 1);
}

function chooseTarget(char) {
  const candidates = state.words
    .filter((word) => word.text[word.typed] === char)
    .sort((a, b) => b.y - a.y);
  return candidates[0] || null;
}

function resetWordProgress(word) {
  word.typed = 0;
  state.typed = "";
  state.targetId = word.id;
  updateWordElement(word);
}

function handleTyping(event) {
  if (!state.running || state.paused || state.ended) return;
  if (event.metaKey || event.ctrlKey || event.altKey) return;

  if (event.key === "Backspace") {
    state.typed = state.typed.slice(0, -1);
    const target = state.words.find((word) => word.id === state.targetId);
    if (target && target.typed > 0) target.typed -= 1;
    event.preventDefault();
    return;
  }

  if (event.key === " " && state.charge >= 100) {
    activateCharge();
    event.preventDefault();
    return;
  }

  if (event.key.length !== 1 || !/^[a-zA-Z]$/.test(event.key)) return;

  const char = event.key.toLowerCase();
  if (state.bossActive && state.blockedKeys.includes(char) && performance.now() < state.blockedUntil) {
    setToast(`按键 ${char.toUpperCase()} 被封锁`);
    showFloat("信号封锁", getArenaSize().width / 2, 150, "danger");
    return;
  }
  state.chars += 1;
  let target = state.words.find((word) => word.id === state.targetId);

  if (target && target.text[target.typed] !== char) {
    state.wrong += 1;
    target.mistakes += 1;
    flashWrong(target);
    resetWordProgress(target);
    damageCore(
      "打错",
      target.x,
      target.y,
      getTypingDamage(target.trait === "volatile" ? 2 : 1),
    );
    return;
  }

  if (!target) {
    target = chooseTarget(char);
    state.targetId = target ? target.id : null;
    state.typed = "";
  }

  if (!target) {
    state.wrong += 1;
    const { width, height } = getArenaSize();
    damageCore("打错", width / 2, height - 88, getTypingDamage());
    return;
  }

  if (target.text[target.typed] === char) {
    target.typed += 1;
    state.typed = target.text.slice(0, target.typed);
    if (target.typed >= target.text.length) completeWord(target);
  }
}

function triggerKey(key) {
  handleTyping({
    key,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    preventDefault() {},
  });
}

function updateBlockedKeys() {
  ui.keyboardKeys.forEach((button) => {
    button.classList.toggle(
      "is-locked",
      state.blockedKeys.includes(button.dataset.key?.toLowerCase()),
    );
  });
}

function updateBossMechanic(boss, now) {
  if (!boss || now < state.bossNextAction) return;
  state.bossNextAction = now + 4200;

  if (state.chapter === "city") {
    const nextChar = boss.text[boss.typed];
    const letters = "abcdefghijklmnopqrstuvwxyz".split("").filter((char) => char !== nextChar);
    state.blockedKeys = [];
    while (state.blockedKeys.length < 4 && letters.length) {
      const index = Math.floor(Math.random() * letters.length);
      state.blockedKeys.push(letters.splice(index, 1)[0]);
    }
    state.blockedUntil = now + 2200;
    updateBlockedKeys();
    ui.bossMechanic.textContent = `信号封锁：${state.blockedKeys.join(" ").toUpperCase()}`;
    setToast("城市信号封锁");
  }

  if (state.chapter === "food" && state.words.length < modeConfig[state.mode].maxWords + 2) {
    const entry = normalizeEntry(pick(chapters.food[state.language]));
    createWord({ entry, trait: "gold", disableElite: true, disableDash: true, y: 34 });
    ui.bossMechanic.textContent = "盛宴召唤：小怪已加入战场";
    setToast("Boss 召唤小怪");
  }

  if (state.chapter === "idiom") {
    boss.stealthHidden = true;
    window.setTimeout(() => {
      if (boss.el?.isConnected) {
        boss.stealthHidden = false;
        updateWordElement(boss);
      }
    }, 1900);
    ui.bossMechanic.textContent = "迷雾古卷：提示暂时隐藏";
    setToast("记住刚才的拼音");
  }

  if (state.chapter === "cosmic") {
    boss.y += 52 + state.bossWave * 8;
    boss.dashEffectUntil = now + 260;
    spawnBurst(boss.x, boss.y, "#9b54a8", 20);
    ui.bossMechanic.textContent = "空间跃迁：Boss 向核心逼近";
    setToast("空间跃迁");
    shakeArena(false);
  }
}

function spawnBoss() {
  endEmergencyEvent();
  state.words.slice().forEach((word) => removeWord(word, false));
  state.typed = "";
  state.targetId = null;
  state.bossActive = true;
  const entry = chapters[state.chapter].boss[state.language] || pick(bossDictionaries[state.language]);
  const boss = createWord({ entry, isBoss: true });
  boss.y = 230;
  boss.bossArmor = state.chapter === "nature" ? 2 : 1;
  state.bossId = boss.id;
  state.bossNextAction = performance.now() + 3000;
  state.blockedKeys = [];
  state.blockedUntil = 0;
  ui.bossName.textContent = entry.name;
  ui.bossMechanic.textContent = bossMechanics[state.chapter].label;
  ui.bossBar.style.width = "0%";
  ui.bossHud.hidden = false;
  updateWordElement(boss);
  setToast("Boss 入侵");
  addFeed(`${entry.name} 已进入防线。`);
  shakeArena(true);
}

function pickUpgrades(count = 3) {
  const available = [...upgradePool];
  const choices = [];
  while (choices.length < count && available.length) {
    const index = Math.floor(Math.random() * available.length);
    choices.push(available.splice(index, 1)[0]);
  }
  return choices;
}

function applyUpgrade(upgrade) {
  if (upgrade.key === "slow") {
    state.speedMultiplier *= 0.88;
    state.words.forEach((word) => {
      word.speed *= 0.88;
    });
  }
  if (upgrade.key === "score") state.scoreMultiplier *= 1.2;
  if (upgrade.key === "repair") state.lives += 2;
  if (upgrade.key === "shield") state.shield += 1;
  if (upgrade.key === "charge") state.chargeMultiplier *= 1.35;
  if (upgrade.key === "mercy") state.mercy += 1;

  state.nextUpgradeAt += 8;
  state.upgradeOpen = false;
  state.paused = false;
  ui.upgrade.hidden = true;
  setToast(upgrade.title);
  addFeed(`升级完成：${upgrade.title}`);
}

function showUpgrade() {
  state.upgradeOpen = true;
  state.paused = true;
  ui.upgradeOptions.replaceChildren();
  pickUpgrades().forEach((upgrade) => {
    const button = document.createElement("button");
    button.className = "upgrade-choice";
    button.type = "button";
    button.innerHTML = `<strong>${upgrade.title}</strong><span>${upgrade.detail}</span>`;
    button.addEventListener("click", () => applyUpgrade(upgrade));
    ui.upgradeOptions.appendChild(button);
  });
  ui.upgrade.hidden = false;
}

function activateCharge() {
  if (!state.running || state.paused || state.ended || state.charge < 100) return;
  state.charge = 0;
  state.chargeReadyNotified = false;
  ui.chargeReady.hidden = true;
  ui.arenaWrap.classList.remove("is-charge-ready");
  const targets = [...state.words]
    .filter((word) => !word.isBoss)
    .sort((a, b) => b.y - a.y)
    .slice(0, 7);
  targets.forEach((word) => {
    state.score += 45;
    removeWord(word, true);
  });
  setToast("全域脉冲");
  addFeed("能量释放，屏幕清出一条路。");
}

function updateChargeReady() {
  const ready = state.running && !state.ended && state.charge >= 100;
  ui.chargeReady.hidden = !ready;
  ui.arenaWrap.classList.toggle("is-charge-ready", ready);
  ui.chargeBar.classList.toggle("is-ready", ready);
  ui.chargeReadyHint.textContent =
    state.inputMethod === "physical" ? "按空格释放清屏" : "点击这里释放清屏";

  if (ready && !state.chargeReadyNotified) {
    state.chargeReadyNotified = true;
    setToast("能量已满，释放清屏");
    addFeed("能量已满：按空格或点击战场按钮释放。");
    const { width, height } = getArenaSize();
    spawnBurst(width / 2, height * 0.72, "#e5a900", 34);
    if (navigator.vibrate) navigator.vibrate([70, 45, 110]);
  }

  if (!ready) state.chargeReadyNotified = false;
}

function updateStats() {
  const minutes = Math.max(1 / 60, (performance.now() - state.startedAt) / 60000);
  const wpm = Math.round(state.chars / 5 / minutes);
  const accuracy =
    state.chars === 0
      ? 100
      : Math.max(0, Math.round(((state.chars - state.wrong) / state.chars) * 100));
  let mission = 0;
  if (state.bossActive) {
    const boss = state.words.find((word) => word.isBoss);
    mission = boss ? (boss.typed / boss.text.length) * 100 : 0;
    ui.missionText.textContent = `击破 ${chapters[state.chapter].boss[state.language].name}`;
  } else {
    const bossRemaining = Math.max(0, state.nextBossAt - state.hits);
    const supplyRemaining = Math.max(0, state.nextSupplyAt - state.hits);
    if (bossRemaining <= 3) {
      mission = ((3 - bossRemaining) / 3) * 100;
      ui.missionText.textContent = `再消灭 ${bossRemaining} 个，Boss 降临`;
    } else {
      mission = ((state.hits - state.lastSupplyAt) / 5) * 100;
      ui.missionText.textContent = `再消灭 ${supplyRemaining} 个，获得补给`;
    }
  }

  ui.score.textContent = state.score;
  ui.combo.textContent = state.combo;
  ui.wpm.textContent = wpm;
  ui.accuracy.textContent = `${accuracy}%`;
  ui.lives.textContent = state.lives;
  ui.chargeText.textContent = `${Math.round(state.charge)}%`;
  ui.chargeBar.style.width = `${state.charge}%`;
  ui.pulseKey.disabled = state.charge < 100;
  updateChargeReady();
  ui.missionBar.style.width = `${Math.max(0, Math.min(100, mission))}%`;
  ui.typedText.textContent = state.typed;

  const target = state.words.find((word) => word.id === state.targetId);
  ui.typedGhost.textContent = target && !target.hidePinyin ? target.text.slice(state.typed.length) : "";
  if (target?.isBoss) {
    ui.bossBar.style.width = `${Math.round((target.typed / target.text.length) * 100)}%`;
  }
  if (state.eventKey) {
    ui.eventTimer.textContent = `${Math.max(0, (state.eventUntil - performance.now()) / 1000).toFixed(1)}s`;
  }
  const comboTier = Math.min(4, Math.floor(state.combo / 10));
  ui.arenaWrap.dataset.comboTier = comboTier;
  if (state.frenzyUntil) {
    ui.frenzyTimer.textContent = `${Math.max(0, (state.frenzyUntil - performance.now()) / 1000).toFixed(1)}s`;
  }
}

function renderParticles(delta) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { width, height } = getArenaSize();

  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.strokeStyle = "#69f2c2";
  ctx.lineWidth = 1;
  for (let i = 0; i < 9; i += 1) {
    const y = ((performance.now() / 26 + i * 86) % (height + 120)) - 60;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y + 42);
    ctx.stroke();
  }
  ctx.restore();

  state.particles.forEach((particle) => {
    particle.life -= delta;
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    particle.vx *= 0.985;
    particle.vy *= 0.985;
  });
  state.particles = state.particles.filter((particle) => particle.life > 0);

  state.particles.forEach((particle) => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, particle.life / particle.max);
    ctx.fillStyle = particle.color;
    ctx.shadowColor = particle.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

function tick(now) {
  if (!state.running) return;

  const delta = Math.min(0.04, (now - state.lastFrame) / 1000 || 0);
  state.lastFrame = now;

  if (!state.paused && !state.ended) {
    const elapsed = now - state.startedAt;
    const config = modeConfig[state.mode];
    if (!state.bossActive && !state.eventKey && now >= state.nextEventAt) startEmergencyEvent();
    if (state.eventKey && now >= state.eventUntil) endEmergencyEvent();
    if (state.frenzyUntil && now >= state.frenzyUntil) endFrenzy();
    if (state.blockedKeys.length && now >= state.blockedUntil) {
      state.blockedKeys = [];
      updateBlockedKeys();
      if (state.bossActive && state.chapter === "city") {
        ui.bossMechanic.textContent = bossMechanics.city.label;
      }
    }
    const spawnEvery = Math.max(820, config.spawn - Math.floor(elapsed / 22000) * 60);
    if (!state.bossActive && state.words.length < config.maxWords && now - state.lastSpawn > spawnEvery) {
      createWord();
      state.lastSpawn = now;
    }

    const frozen = now < state.freezeUntil;
    const speedFactor = (frozen ? 0.18 : 1) * getEventSpeedFactor(now);
    const { height } = getArenaSize();

    state.words.slice().forEach((word) => {
      if (word.isBoss) updateBossMechanic(word, now);
      updateElite(word, now);
      updateDash(word, now, frozen);
      word.y += word.speed * speedFactor * getEliteSpeedFactor(word) * delta;
      updateWordElement(word);
      if (word.y > getDefenseLine()) missWord(word);
    });

  }

  renderParticles(delta);
  updateStats();
  animationFrameId = requestAnimationFrame(tick);
}

function resetGame() {
  window.cancelAnimationFrame(animationFrameId);
  openingSpawnTimers.forEach((timer) => window.clearTimeout(timer));
  openingSpawnTimers = [];
  state.words.forEach((word) => word.el.remove());
  Object.assign(state, {
    running: true,
    paused: false,
    words: [],
    particles: [],
    typed: "",
    targetId: null,
    score: 0,
    combo: 0,
    bestCombo: 0,
    hits: 0,
    misses: 0,
    chars: 0,
    wrong: 0,
    charge: 0,
    chargeReadyNotified: false,
    lives: modeConfig[state.mode].lives,
    startedAt: performance.now(),
    lastFrame: performance.now(),
    lastSpawn: performance.now(),
    freezeUntil: 0,
    invincibleUntil: 0,
    shield: 0,
    mercy: 0,
    speedMultiplier: 1,
    scoreMultiplier: 1,
    chargeMultiplier: 1,
    nextUpgradeAt: modeConfig[state.mode].upgradeAt || 8,
    nextBossAt: modeConfig[state.mode].bossAt || 12,
    bossActive: false,
    bossId: null,
    bossWave: 0,
    upgradeOpen: false,
    perfectWords: 0,
    recentWords: [],
    dashDryStreak: 0,
    eventKey: null,
    eventUntil: 0,
    nextEventAt: performance.now() + 12000 + Math.random() * 6000,
    nextSupplyAt: 5,
    lastSupplyAt: 0,
    frenzyUntil: 0,
    nextFrenzyAt: 50,
    bossNextAction: 0,
    blockedKeys: [],
    blockedUntil: 0,
    ended: false,
  });
  ui.result.hidden = true;
  ui.upgrade.hidden = true;
  ui.bossHud.hidden = true;
  ui.eventHud.hidden = true;
  ui.chargeReady.hidden = true;
  ui.arenaWrap.classList.remove("is-charge-ready");
  ui.chargeBar.classList.remove("is-ready");
  ui.frenzyHud.hidden = true;
  ui.arenaWrap.classList.remove("is-frenzy");
  ui.arenaWrap.dataset.comboTier = "0";
  updateBlockedKeys();
  ui.arenaWrap.removeAttribute("data-event");
  ui.startBtn.textContent = "重开";
  ui.missionText.textContent = "再消灭 5 个，获得补给";
  ui.feed.replaceChildren();
  addFeed(`${modeConfig[state.mode].label} 模式启动。`);
  setToast("上线");
  openingSpawnTimers.push(window.setTimeout(createWord, 220));
  animationFrameId = requestAnimationFrame(tick);
}

function endGame() {
  state.ended = true;
  state.running = false;
  state.words.forEach((word) => word.el.remove());
  state.words = [];
  state.upgradeOpen = false;
  ui.upgrade.hidden = true;
  ui.bossHud.hidden = true;
  ui.eventHud.hidden = true;
  ui.chargeReady.hidden = true;
  ui.arenaWrap.classList.remove("is-charge-ready");
  ui.chargeBar.classList.remove("is-ready");
  ui.frenzyHud.hidden = true;
  ui.arenaWrap.classList.remove("is-frenzy");
  ui.arenaWrap.removeAttribute("data-event");
  const minutes = Math.max(1 / 60, (performance.now() - state.startedAt) / 60000);
  const wpm = Math.round(state.chars / 5 / minutes);
  const accuracy =
    state.chars === 0
      ? 100
      : Math.max(0, Math.round(((state.chars - state.wrong) / state.chars) * 100));
  ui.finalScore.textContent = state.score;
  ui.bestCombo.textContent = state.bestCombo;
  ui.finalWpm.textContent = wpm;
  ui.finalAccuracy.textContent = `${accuracy}%`;
  ui.result.hidden = false;
}

function setMode(mode) {
  const changed = state.mode !== mode;
  state.mode = mode;
  const index = difficultyOrder.indexOf(mode);
  ui.difficultyRange.value = index;
  ui.difficultyRange.style.setProperty("--difficulty-progress", `${(index / 4) * 100}%`);
  ui.difficultyValue.textContent = modeConfig[mode].label;
  if (state.running && !state.ended && changed) {
    resetGame();
  } else if (changed) {
    setToast(`${modeConfig[state.mode].label} 难度`);
  }
}

function updateChapterUI() {
  ui.chapterName.textContent = chapters[state.chapter].label;
  ui.chapterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.chapter === state.chapter);
  });
  ui.arenaWrap.dataset.chapter = state.chapter;
}

function setChapter(chapter, restart = true) {
  if (!chapters[chapter] || state.chapter === chapter) return;
  state.chapter = chapter;
  state.recentWords = [];
  updateChapterUI();
  if (state.running && !state.ended && restart) {
    resetGame();
  } else {
    state.words.forEach(retargetWordLanguage);
    setToast(chapters[chapter].label);
  }
  addFeed(`章节切换：${chapters[chapter].label}。`);
}

function advanceChapter() {
  const current = chapterOrder.indexOf(state.chapter);
  const next = chapterOrder[(current + 1) % chapterOrder.length];
  state.chapter = next;
  state.recentWords = [];
  updateChapterUI();
  setToast(`进入 ${chapters[next].label}`);
  addFeed(`Boss 通道开启，下一章：${chapters[next].label}。`);
}

function retargetWordLanguage(word) {
  const entry = word.isBoss
    ? chapters[state.chapter].boss[state.language]
    : word.isPower
      ? getPowerEntry(word.powerKey)
      : pickWordEntry(word.level);
  word.text = entry.input;
  word.display = entry.display;
  word.name = entry.name || entry.display;
  word.powerKey = entry.key;
  word.typed = 0;
  word.hidePinyin =
    state.language === "zh" &&
    state.zhStyle === "challenge" &&
    !word.isPower &&
    !word.isBoss &&
    Math.random() < 0.32;
  if (word.isBoss) {
    ui.bossName.textContent = word.name;
    ui.bossBar.style.width = "0%";
  }
  updateWordElement(word);
}

function setLanguage(language) {
  const changed = state.language !== language;
  state.language = language;
  state.typed = "";
  state.targetId = null;
  ui.langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });
  ui.zhStyle.hidden = language !== "zh";
  applyInputMethod();
  if (changed) {
    state.words.forEach(retargetWordLanguage);
    setToast(language === "zh" ? "中文模式" : "English mode");
    addFeed(language === "zh" ? "已切换中文词库，输入拼音命中目标。" : "Switched to English words.");
  }
  updateStats();
}

function applyInputMethod() {
  const useScreenKeyboard = state.inputMethod === "screen";
  ui.pinyinKeyboard.hidden = !useScreenKeyboard;
  ui.mobileInput.hidden = useScreenKeyboard;
  arena.classList.toggle("has-keyboard", useScreenKeyboard);
  ui.inputButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.inputMethod === state.inputMethod);
  });
  ui.entryInputButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.entryInput === state.inputMethod);
  });
  ui.chargeReadyHint.textContent =
    state.inputMethod === "physical" ? "按空格释放清屏" : "点击这里释放清屏";
}

function setInputMethod(method) {
  state.inputMethod = method;
  applyInputMethod();
  setToast(method === "screen" ? "屏幕键盘" : "实体键盘");
  if (method === "physical" && window.innerWidth <= 980 && state.running) {
    ui.mobileInput.focus();
  }
}

function setZhStyle(style) {
  state.zhStyle = style;
  ui.zhStyleButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.zhStyle === style);
  });
  state.words.forEach((word) => {
    if (!word.isPower && !word.isBoss) {
      word.hidePinyin = style === "challenge" && Math.random() < 0.32;
      updateWordElement(word);
    }
  });
  setToast(style === "challenge" ? "默写挑战" : "拼音提示");
}

function startGame() {
  resetGame();
  if (window.innerWidth <= 980) {
    if (state.inputMethod === "physical") {
      ui.mobileInput.focus();
    } else {
      ui.arenaWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

ui.startBtn.addEventListener("click", startGame);
ui.restartBtn.addEventListener("click", startGame);
ui.chargeReady.addEventListener("click", activateCharge);
ui.pauseBtn.addEventListener("click", () => {
  if (!state.running || state.ended || state.upgradeOpen) return;
  state.paused = !state.paused;
  setToast(state.paused ? "暂停" : "继续");
});
ui.difficultyRange.addEventListener("input", () => {
  const mode = difficultyOrder[Number(ui.difficultyRange.value)];
  ui.difficultyValue.textContent = modeConfig[mode].label;
  ui.difficultyRange.style.setProperty(
    "--difficulty-progress",
    `${(Number(ui.difficultyRange.value) / 4) * 100}%`,
  );
});
ui.difficultyRange.addEventListener("change", () => {
  setMode(difficultyOrder[Number(ui.difficultyRange.value)]);
});
ui.langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
ui.entryLanguageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.entryLang);
    ui.entryLanguageButtons.forEach((entryButton) => {
      entryButton.classList.toggle("is-active", entryButton === button);
    });
  });
});
ui.entryInputButtons.forEach((button) => {
  button.addEventListener("click", () => setInputMethod(button.dataset.entryInput));
});
ui.inputButtons.forEach((button) => {
  button.addEventListener("click", () => setInputMethod(button.dataset.inputMethod));
});
ui.gateConfirm.addEventListener("click", () => {
  ui.languageGate.hidden = true;
  if (window.innerWidth <= 980) {
    window.requestAnimationFrame(() => {
      ui.startBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});
ui.keyboardKeys.forEach((button) => {
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    triggerKey(button.dataset.key);
  });
});
ui.mobileInput.addEventListener("input", () => {
  const letters = ui.mobileInput.value.toLowerCase().match(/[a-z]/g) || [];
  letters.forEach(triggerKey);
  ui.mobileInput.value = "";
});
ui.mobileInput.addEventListener("keydown", (event) => {
  if (event.key === "Backspace") triggerKey("Backspace");
});
ui.zhStyleButtons.forEach((button) => {
  button.addEventListener("click", () => setZhStyle(button.dataset.zhStyle));
});
ui.chapterButtons.forEach((button) => {
  button.addEventListener("click", () => setChapter(button.dataset.chapter));
});

window.addEventListener("keydown", (event) => {
  if (event.target === ui.mobileInput) return;
  handleTyping(event);
});
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
setLanguage("zh");
updateChapterUI();
updateStats();
setToast("准备");
