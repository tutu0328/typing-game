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
  missionText: document.querySelector("#missionText"),
  missionBar: document.querySelector("#missionBar"),
  typedGhost: document.querySelector("#typedGhost"),
  typedText: document.querySelector("#typedText"),
  toast: document.querySelector("#toast"),
  feed: document.querySelector("#feed"),
  core: document.querySelector("#core"),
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
  upgrade: document.querySelector("#upgrade"),
  upgradeOptions: document.querySelector("#upgradeOptions"),
  zhStyle: document.querySelector("#zhStyle"),
  difficultyRange: document.querySelector("#difficultyRange"),
  difficultyValue: document.querySelector("#difficultyValue"),
  langButtons: [...document.querySelectorAll(".lang-btn")],
  zhStyleButtons: [...document.querySelectorAll(".zh-style-btn")],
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
    scoreMultiplier: 1.45,
    wordLevelBoost: 1,
    label: "超难",
  },
};

const difficultyOrder = ["beginner", "easy", "normal", "hard", "extreme"];

const state = {
  language: "zh",
  zhStyle: "hint",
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
  lives: modeConfig.beginner.lives,
  startedAt: 0,
  lastFrame: 0,
  lastSpawn: 0,
  freezeUntil: 0,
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
  missionGoal: 12,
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

function normalizeEntry(entry) {
  return typeof entry === "string"
    ? { input: entry, display: entry, key: entry }
    : entry;
}

function getWordPool(level) {
  const bank = dictionaries[state.language];
  if (level > 3) return bank.hard;
  if (level > 1) return bank.medium;
  return bank.easy;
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
  const dashEligible = !isPower && !isBoss;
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
  const x = isBoss
    ? width / 2
    : Math.max(58, Math.min(width - 58, laneWidth * (lane + 0.5) + jitter));
  const baseSpeed = isBoss
    ? config.bossSpeed * (1 + state.bossWave * 0.08)
    : config.speed + level * 5 + Math.random() * 12 + entry.input.length * 0.9;
  const speed = baseSpeed * state.speedMultiplier;

  el.className = `word trait-${trait}${isPower ? " is-power" : ""}${isBoss ? " is-boss" : ""}${canDash ? " is-dasher" : ""}`;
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
    y: 30,
    speed,
    isPower,
    isBoss,
    trait,
    hidePinyin,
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
  word.el.classList.toggle("is-danger", word.y > getArenaSize().height - 210);
  word.el.classList.toggle("is-dash-warning", word.dashState === "warning");
  word.el.classList.toggle("is-dashing", performance.now() < word.dashEffectUntil);
  const traitLabels = { gold: "双倍", ice: "冻结", split: "分裂", volatile: "危险" };
  word.el.querySelector(".trait-badge").textContent = [
    word.hidePinyin ? "默写" : "",
    traitLabels[word.trait] || "",
  ]
    .filter(Boolean)
    .join("·");
  word.el.querySelector(".word-label").textContent =
    word.display && word.display !== word.text ? word.display : "";
  word.el.title = word.display && word.display !== word.text ? `${word.display} ${word.text}` : word.text;
  const showPinyin = !word.hidePinyin;
  word.el.querySelector(".word-type").classList.toggle("is-hidden", !showPinyin);
  word.el.querySelector(".done").textContent = showPinyin ? word.text.slice(0, word.typed) : "";
  word.el.querySelector(".left").textContent = showPinyin ? word.text.slice(word.typed) : "";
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
  ui.core.classList.add("is-hit");
  window.setTimeout(() => ui.core.classList.remove("is-hit"), 180);
  spawnBurst(x, y, "#ff4d6d", 30);
  shakeArena(amount > 1);
  showFloat(`-${amount}`, x, y, "danger");
  setToast(`${message} 核心 ${state.lives}`);

  if (state.lives <= 0) endGame();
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
  const base = 80 + word.text.length * 12;
  const comboBonus = Math.min(220, state.combo * 8);
  const traitMultiplier = word.trait === "gold" ? 2 : 1;
  const challengeMultiplier = word.hidePinyin ? 1.5 : 1;
  const earned = Math.round(
    (base + comboBonus) *
      modeConfig[state.mode].scoreMultiplier *
      state.scoreMultiplier *
      traitMultiplier *
      challengeMultiplier,
  );
  state.score += earned;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  state.hits += 1;
  state.charge = Math.min(100, state.charge + (11 + word.text.length) * state.chargeMultiplier);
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

  const wasBoss = word.isBoss;
  removeWord(word, true);

  if (wasBoss) {
    state.bossActive = false;
    state.bossId = null;
    state.bossWave += 1;
    state.nextBossAt += 12;
    state.score += 1500;
    ui.bossHud.hidden = true;
    spawnBurst(getArenaSize().width / 2, 140, "#f7c948", 70);
    shakeArena(true);
    setToast("Boss 击破 +1500");
    addFeed("Boss 已击破，防线获得大量能量。");
    return;
  }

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
    ui.bossHud.hidden = true;
  }
  if (word.trait === "split" && !word.isBoss) {
    createWord({ trait: "normal" });
    createWord({ trait: "normal" });
    addFeed("分裂词突破后增殖了。");
  }
  damageCore("漏词", word.x, getArenaSize().height - 88, word.trait === "volatile" ? 2 : 1);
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
  state.chars += 1;
  let target = state.words.find((word) => word.id === state.targetId);

  if (target && target.text[target.typed] !== char) {
    state.wrong += 1;
    target.mistakes += 1;
    flashWrong(target);
    resetWordProgress(target);
    damageCore("打错", target.x, target.y, target.trait === "volatile" ? 2 : 1);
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
    damageCore("打错", width / 2, height - 88);
    return;
  }

  if (target.text[target.typed] === char) {
    target.typed += 1;
    state.typed = target.text.slice(0, target.typed);
    if (target.typed >= target.text.length) completeWord(target);
  }
}

function spawnBoss() {
  state.words.slice().forEach((word) => removeWord(word, false));
  state.typed = "";
  state.targetId = null;
  state.bossActive = true;
  const entry = pick(bossDictionaries[state.language]);
  const boss = createWord({ entry, isBoss: true });
  boss.y = 112;
  state.bossId = boss.id;
  ui.bossName.textContent = entry.name;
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
  state.charge = 0;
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

function updateStats() {
  const minutes = Math.max(1 / 60, (performance.now() - state.startedAt) / 60000);
  const wpm = Math.round(state.chars / 5 / minutes);
  const accuracy =
    state.chars === 0
      ? 100
      : Math.max(0, Math.round(((state.chars - state.wrong) / state.chars) * 100));
  const mission = Math.min(100, (state.bestCombo / state.missionGoal) * 100);

  ui.score.textContent = state.score;
  ui.combo.textContent = state.combo;
  ui.wpm.textContent = wpm;
  ui.accuracy.textContent = `${accuracy}%`;
  ui.lives.textContent = state.lives;
  ui.chargeText.textContent = `${Math.round(state.charge)}%`;
  ui.chargeBar.style.width = `${state.charge}%`;
  ui.missionBar.style.width = `${mission}%`;
  ui.typedText.textContent = state.typed;

  const target = state.words.find((word) => word.id === state.targetId);
  ui.typedGhost.textContent = target && !target.hidePinyin ? target.text.slice(state.typed.length) : "";
  if (target?.isBoss) {
    ui.bossBar.style.width = `${Math.round((target.typed / target.text.length) * 100)}%`;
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
    const spawnEvery = Math.max(820, config.spawn - Math.floor(elapsed / 22000) * 60);
    if (!state.bossActive && state.words.length < config.maxWords && now - state.lastSpawn > spawnEvery) {
      createWord();
      state.lastSpawn = now;
    }

    const frozen = now < state.freezeUntil;
    const speedFactor = frozen ? 0.18 : 1;
    const { height } = getArenaSize();

    state.words.slice().forEach((word) => {
      updateDash(word, now, frozen);
      word.y += word.speed * speedFactor * delta;
      updateWordElement(word);
      if (word.y > height - 92) missWord(word);
    });

    if (state.bestCombo >= state.missionGoal) {
      state.missionGoal += 8;
      state.score += 500;
      ui.missionText.textContent = `连击 ${state.missionGoal} 次`;
      addFeed("目标刷新，奖励已入账。");
    }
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
    lives: modeConfig[state.mode].lives,
    startedAt: performance.now(),
    lastFrame: performance.now(),
    lastSpawn: performance.now(),
    freezeUntil: 0,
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
    missionGoal: 12,
    ended: false,
  });
  ui.result.hidden = true;
  ui.upgrade.hidden = true;
  ui.bossHud.hidden = true;
  ui.startBtn.textContent = "重开";
  ui.missionText.textContent = "连击 12 次";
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

function retargetWordLanguage(word) {
  const entry = word.isBoss
    ? pick(bossDictionaries[state.language])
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
  if (state.language === language) return;
  state.language = language;
  state.typed = "";
  state.targetId = null;
  ui.langButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === language);
  });
  ui.zhStyle.hidden = language !== "zh";
  state.words.forEach(retargetWordLanguage);
  setToast(language === "zh" ? "中文模式" : "English mode");
  addFeed(language === "zh" ? "已切换中文词库，输入拼音命中目标。" : "Switched to English words.");
  updateStats();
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

ui.startBtn.addEventListener("click", resetGame);
ui.restartBtn.addEventListener("click", resetGame);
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
ui.zhStyleButtons.forEach((button) => {
  button.addEventListener("click", () => setZhStyle(button.dataset.zhStyle));
});

window.addEventListener("keydown", handleTyping);
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
updateStats();
setToast("准备");
