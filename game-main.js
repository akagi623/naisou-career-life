// ==================== スマホ縦UIフィット ====================
function isMobilePlaySurface() {
  const ua = navigator.userAgent || "";
  const touchUa = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  const coarse = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const narrow = Math.min(window.innerWidth || 0, window.innerHeight || 0) <= 520;
  return touchUa || coarse || narrow;
}

function isLandscapeNow() {
  if (window.matchMedia) {
    return window.matchMedia("(orientation: landscape)").matches;
  }
  return (window.innerWidth || 0) > (window.innerHeight || 0);
}

function fitAppToViewport() {
  const root = document.documentElement;
  const app = document.getElementById("app");
  const body = document.body;
  const vv = window.visualViewport;
  const w = Math.max(280, Math.floor((vv && vv.width) || window.innerWidth || root.clientWidth));
  const h = Math.max(160, Math.floor((vv && vv.height) || window.innerHeight || root.clientHeight));
  const left = Math.floor((vv && vv.offsetLeft) || 0);
  const top = Math.floor((vv && vv.offsetTop) || 0);
  root.style.setProperty("--vvw", `${w}px`);
  root.style.setProperty("--vvh", `${h}px`);
  if (!app || !body) return;

  if (isMobilePlaySurface()) {
    // スマホ：縦レイアウト前提で visualViewport 全面使用
    body.classList.add("mobile-ui");
    body.classList.toggle("mobile-landscape-warn", isLandscapeNow());
    app.style.position = "fixed";
    app.style.left = `${left}px`;
    app.style.top = `${top}px`;
    app.style.width = `${w}px`;
    app.style.height = `${h}px`;
    app.style.maxWidth = "none";
    app.style.maxHeight = "none";
    app.style.margin = "0";
    app.style.transform = "none";
  } else {
    body.classList.remove("mobile-ui");
    body.classList.remove("mobile-landscape-warn");
    app.style.position = "";
    app.style.left = "";
    app.style.top = "";
    app.style.width = "";
    app.style.height = "";
    app.style.maxWidth = "";
    app.style.maxHeight = "";
    app.style.margin = "";
    app.style.transform = "";
  }
}
fitAppToViewport();
window.addEventListener("resize", fitAppToViewport);
window.addEventListener("orientationchange", () => {
  setTimeout(fitAppToViewport, 50);
  setTimeout(fitAppToViewport, 250);
  setTimeout(fitAppToViewport, 600);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitAppToViewport);
  window.visualViewport.addEventListener("scroll", fitAppToViewport);
}
document.addEventListener("DOMContentLoaded", fitAppToViewport);

// ==================== BGM / SE / タップエフェクト ====================
// iOS等ではHTMLのvolume操作が効かないため、UIは置かず端末音量に任せる
const BGM_PLAY_VOL = 0.35;
const SE_PLAY_VOL = 0.42;

function startBgm() {
  const bgm = document.getElementById("bgm");
  if (!bgm) return;
  try { bgm.volume = BGM_PLAY_VOL; } catch (_) {}
  const playPromise = bgm.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function stopBgm() {
  const bgm = document.getElementById("bgm");
  if (!bgm) return;
  bgm.pause();
  bgm.currentTime = 0;
}

function playSelectSe() {
  const base = document.getElementById("se-select");
  if (!base) return;
  const se = base.cloneNode(true);
  try { se.volume = SE_PLAY_VOL; } catch (_) {}
  se.play().catch(() => {});
  se.addEventListener("ended", () => se.remove());
  setTimeout(() => se.remove(), 2000);
}

function spawnSparks(clientX, clientY) {
  const layer = document.getElementById("spark-layer");
  if (!layer) return;
  const colors = ["#ffd23f", "#fff6c8", "#ff8a3d", "#ffe56a", "#ffffff"];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 26 + Math.random() * 42;
    el.className = "spark" + (i % 3 === 0 ? " spark-long" : "");
    el.style.left = `${clientX}px`;
    el.style.top = `${clientY}px`;
    el.style.background = colors[i % colors.length];
    el.style.boxShadow = `0 0 6px ${colors[i % colors.length]}`;
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    el.style.setProperty("--rot", `${Math.floor(Math.random() * 180)}deg`);
    layer.appendChild(el);
    setTimeout(() => el.remove(), 520);
  }
}

function playSelectFeedback(evt) {
  playSelectSe();
  if (!evt) return;
  const x = evt.clientX;
  const y = evt.clientY;
  if (typeof x === "number" && typeof y === "number") {
    spawnSparks(x, y);
  }
}

function isSelectTarget(el) {
  if (!el || !el.closest) return null;
  return el.closest(".choice-btn, .action-card, #modal-choices .btn, #intro-company-box .choice-btn");
}

document.addEventListener("pointerdown", (evt) => {
  if (evt.button != null && evt.button !== 0) return;
  const target = isSelectTarget(evt.target);
  if (!target) return;
  playSelectFeedback(evt);
}, { passive: true });

// ==================== 1. 生い立ち性格診断データ（全10問・普遍的日常） ====================
const QUIZ_DATA = [
  {
    era: "幼少期",
    q: "自由な遊び時間、一番夢中になりやすかったのは？",
    choices: [
      { text: "ブロックや粘土など、自分の手で何かを納得いくまで作る遊び", stat: { craft: 2 } },
      { text: "友達や近所の子と一緒に走り回ったり喋ったりする遊び", stat: { charm: 2 } },
      { text: "遊びのルールを決めたり、攻略法を考えたりすること", stat: { plan: 2 } },
      { text: "高い場所に登ったり、新しい遊びに真っ先に飛び込むこと", stat: { bold: 2 } }
    ]
  },
  {
    era: "小学校低学年",
    q: "学校で新しいこと（漢字練習や鍵盤ハーモニカなど）を教わった時は？",
    choices: [
      { text: "上手にできるまで、同じ練習を何度も何度も繰り返した", stat: { craft: 2 } },
      { text: "得意な友達や先生に「どうやってやるの？」とすぐ聞いて真似た", stat: { charm: 2 } },
      { text: "どうやったら一番早く合格できるかコツや順番を工夫した", stat: { plan: 2 } },
      { text: "細かいことは気にせず、とりあえず勢いで本番に挑んだ", stat: { bold: 2 } }
    ]
  },
  {
    era: "小学校高学年",
    q: "クラスの係や当番決め。どうやって決まることが多かった？",
    choices: [
      { text: "みんなが嫌がる面倒な役割に「俺やるよ！」と手を挙げがち", stat: { bold: 2, charm: 1 } },
      { text: "仲の良い友達と一緒になれるように空気を読んで合わせた", stat: { charm: 2 } },
      { text: "一番効率よくサッと終わらせられそうな役割を選んだ", stat: { plan: 2 } },
      { text: "目立たないけれどコツコツ作業する係を淡々とこなした", stat: { craft: 2 } }
    ]
  },
  {
    era: "小学校高学年",
    q: "夏休みの宿題や課題はどう進めていた？",
    choices: [
      { text: "最初に計画を立てて、毎日少しずつコツコツ進めた", stat: { craft: 1, plan: 1 } },
      { text: "ギリギリまで遊んで、最後に驚異の集中力と気合いで終わらせた", stat: { bold: 2 } },
      { text: "親や友達に聞きながらワイワイ楽しそうに終わらせた", stat: { charm: 2 } },
      { text: "得意な課題だけ徹底的にこだわって仕上げた", stat: { craft: 2 } }
    ]
  },
  {
    era: "中学校時代",
    q: "放課後や休日の過ごし方で、一番近かったスタイルは？",
    choices: [
      { text: "好きな趣味や練習など、自分の世界に没頭して腕を磨く時間", stat: { craft: 2 } },
      { text: "友達と集まって喋ったり遊んだりして盛り上がる時間", stat: { charm: 2 } },
      { text: "予定を詰め込みすぎず、次の日に備えてマイペースに整える時間", stat: { plan: 2 } },
      { text: "新しい場所へ出かけたり、思いつきで行動する時間", stat: { bold: 2 } }
    ]
  },
  {
    era: "中学校時代",
    q: "体育祭や文化祭など、クラス全員で動く行事で揉めた時は？",
    choices: [
      { text: "「まあまあ！」と間に入って場の空気を和ませた", stat: { charm: 2 } },
      { text: "「こう分担すれば間に合う」と冷静に段取りを整理した", stat: { plan: 2 } },
      { text: "口を出すより、自分の担当作業を倍速でこなして背中で見せた", stat: { craft: 2 } },
      { text: "「やってみないと分からない！」と強引に前に進めた", stat: { bold: 2 } }
    ]
  },
  {
    era: "中学校時代",
    q: "お年玉や少しまとまったお小遣いを手に入れた時は？",
    choices: [
      { text: "友達と遊びに行ったり奢ったりしてパーッと使った", stat: { charm: 2 } },
      { text: "自分が好きな趣味の道具やこだわりアイテムを買った", stat: { craft: 2 } },
      { text: "将来のために使わずしっかり貯金箱に入れていた", stat: { plan: 1, bold: 1 } },
      { text: "欲しいものが見つかった瞬間に迷わず全額使った", stat: { bold: 2 } }
    ]
  },
  {
    era: "高校時代",
    q: "新しい環境やクラス替え初日。どうやって馴染んでいった？",
    choices: [
      { text: "近くの席の人や先輩・後輩に自分から気さくに話しかけた", stat: { charm: 2 } },
      { text: "周りの人の雰囲気やルールの流れを静かに観察して把握した", stat: { plan: 2 } },
      { text: "無理に群れず、自分のやるべきことを淡々とこなして信頼を得た", stat: { craft: 2 } },
      { text: "最初から冗談を言ったりして自分のペースに巻き込んだ", stat: { bold: 2 } }
    ]
  },
  {
    era: "高校時代",
    q: "理不尽なことで先生や大人に怒られた時、心の中でどう思った？",
    choices: [
      { text: "「次は絶対に完璧に見返してやる！」と闘志に火がついた", stat: { craft: 1, bold: 1 } },
      { text: "「仕組みが悪いな、次はこう対策しよう」と冷静に分析した", stat: { plan: 2 } },
      { text: "「気まずいな…後でフォローして空気を直そう」と気を使った", stat: { charm: 2 } },
      { text: "「まあそういう時もあるか」とすぐに切り替えて忘れた", stat: { bold: 2 } }
    ]
  },
  {
    era: "高校卒業直前",
    q: "これから社会に出るにあたり、一番胸にある想いは？",
    choices: [
      { text: "誰にも負けない「本物の腕」を身につけて一人前になりたい", stat: { craft: 2 } },
      { text: "仲間や先輩に信頼され、現場を任される男になりたい", stat: { charm: 1, plan: 1 } },
      { text: "いつか独立して自分の会社を持ち、デカい勝負がしたい", stat: { bold: 2 } },
      { text: "無理なく安定して、自分のペースで長く働き続けたい", stat: { plan: 2 } }
    ]
  }
];

// ==================== 2. ゲーム状態管理 ====================
let quizIndex = 0;
let baseTraits = { charm: 0, craft: 0, plan: 0, bold: 0 };
let initialTemplate = null; // 同キャラ再挑戦用スナップショット
let state = null;
let selectedGender = "male";
let selectedCharId = "worker_hero";

function startDiagnosis() {
  quizIndex = 0;
  baseTraits = { charm: 0, craft: 0, plan: 0, bold: 0 };
  document.getElementById("intro-start-box").style.display = "none";
  document.getElementById("intro-quiz-box").style.display = "none";
  document.getElementById("intro-company-box").style.display = "none";
  document.getElementById("intro-gender-box").style.display = "block";
}

function selectGender(gender) {
  selectedGender = gender === "female" ? "female" : "male";
  selectedCharId = pickPlayerCharId(selectedGender);
  document.getElementById("intro-gender-box").style.display = "none";
  document.getElementById("intro-quiz-box").style.display = "block";
  renderQuiz();
}

function renderQuiz() {
  const item = QUIZ_DATA[quizIndex];
  document.getElementById("quiz-era").textContent = item.era;
  document.getElementById("quiz-progress").textContent = `${quizIndex + 1} / ${QUIZ_DATA.length}`;
  document.getElementById("quiz-question").textContent = item.q;
  const box = document.getElementById("quiz-choices");
  box.innerHTML = "";
  item.choices.forEach(c => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = c.text;
    btn.onclick = () => {
      for (const k in c.stat) baseTraits[k] += c.stat[k];
      quizIndex++;
      if (quizIndex < QUIZ_DATA.length) {
        renderQuiz();
      } else {
        finishDiagnosis();
      }
    };
    box.appendChild(btn);
  });
}

function finishDiagnosis() {
  document.getElementById("intro-quiz-box").style.display = "none";
  document.getElementById("intro-company-box").style.display = "block";

  const sorted = Object.entries(baseTraits).sort((a, b) => b[1] - a[1]);
  const top = sorted[0][0];
  let typeName = "", typeDesc = "";
  if (top === "charm") {
    typeName = selectedGender === "female" ? "【愛され後輩タイプ】" : "【愛され弟分タイプ】";
    typeDesc = "人懐っこく先輩に可愛がられやすい気質。技術が未熟でも次の作業工程に抜擢されやすく、独立後の発注者コミュニケーションも得意。";
  } else if (top === "craft") {
    typeName = "【孤高の職人肌タイプ】";
    typeDesc = "黙々と手を動かし技術を磨く求道者。作業熟練度の伸びが1.4倍と圧倒的だが、人付き合いや独立後の営業・折衝はやや苦手。";
  } else if (top === "plan") {
    typeName = "【冷静な参謀タイプ】";
    typeDesc = "先読みと段取りが得意な堅実派。トラブル現場での被害回避に優れ、職長・施工管理・財務管理で真価を発揮する。";
  } else {
    typeName = "【野心家のチャレンジャー】";
    typeDesc = "度胸と勝負勘に優れたチャレンジャー。ピンチ現場での逆転ボーナスが大きく、独立・法人化後に爆発力を発揮する。";
  }
  document.getElementById("diag-type-name").textContent = typeName;
  document.getElementById("diag-type-desc").textContent = typeDesc;

  // 就職先選択画面で主人公キャラを表示
  const preview = document.getElementById("intro-hero-preview");
  if (preview && typeof getCharSvgById === "function") {
    const id = selectedCharId || pickPlayerCharId(selectedGender);
    selectedCharId = id;
    let svg = getCharSvgById(id);
    svg = svg.replace(/\s*piece-bounce/g, "").replace(/class="\s*"/g, "");
    preview.innerHTML = svg;
  }
  startBgm();
}

function selectCompany(companyKey) {
  const compMap = {
    hard:  { name: "町場内装工務店", salary: 19, growth: 1.4, hpDrain: 1.35 },
    std:   { name: "中堅専門内装",   salary: 20, growth: 1.0, hpDrain: 1.0 },
    white: { name: "大手HM系施工会社", salary: 21, growth: 0.8, hpDrain: 0.65 }
  };
  const comp = compMap[companyKey];
  const isSocial = baseTraits.charm >= baseTraits.craft;

  initialTemplate = {
    traits: { ...baseTraits },
    companyKey,
    comp,
    gender: selectedGender,
    charId: selectedCharId
  };

  initGameFromTemplate(initialTemplate);
}

function initGameFromTemplate(tpl) {
  const t = tpl.traits;
  const comp = tpl.comp;
  const commGrowthRate = t.charm >= 6 ? 1.35 : (t.craft >= 7 && t.charm <= 3 ? 0.6 : 1.0);
  const gender = tpl.gender || selectedGender || "male";
  const charId = tpl.charId || selectedCharId || pickPlayerCharId(gender);
  selectedGender = gender;
  selectedCharId = charId;

  state = {
    monthTotal: 0, // 0 = 18歳4月
    age: 18,
    month: 4,
    role: "apprentice", // apprentice, craftsman, foreman, cm, solo, ceo
    roleLabel: "見習い（クロス手元）",
    companyName: comp.name,
    growthMult: comp.growth,
    hpDrainMult: comp.hpDrain,
    traits: { ...t },
    // 見た目：主人公は PLAYER_POOL から抽選した charId を固定（ヒロインは使わない）
    gender,
    look: {
      gender,
      charId,
      face: (t.charm * 2 + t.craft) % 6,
      hair: t.bold % 4,
      hairColor: HAIR_COLORS[(t.plan + t.charm) % HAIR_COLORS.length]
    },
    // 家族（盤上常駐はせずステータスで表示）
    partnerId: null,
    partnerName: null,
    married: false,
    marriedAtMonth: null,
    children: [],
    intimacy: 0,
    happiness: 20,
    unlockedAlbumIds: [1],
    loans: [],
    assets: { house: 0, houseProgress: 0, car: 0, carProgress: 0, dog: false, drama: false, hobby: null },
    certs: { special: {}, cmStudy: 0, cm2: false, cm1: false },
    illnessTurns: 0,
    careGiving: false,
    insurance: false,
    yearSnap: null,
    yearStats: null,
    commGrowthRate,

    // 基本バイタル
    cash: 30,
    hp: 100,
    maxHp: 100,
    baseSalary: comp.salary,
    livingCost: 14,
    evalScore: 10, // 昇給査定
    affection: 15 + t.charm * 3, // 内部：親方からの可愛がられ度（抜擢率に作用）
    stress: 0, // 内部：メンタル負荷

    // 細粒度・現場作業スキル（0 = 未習得ロック, 1〜100 = 熟練度）
    skills: {
      temoto: 15,    // 手元作業（養生・片付け・糊付け）初期解放
      putty: 0,      // パテ処理
      flat: 0,       // 平場貼り
      corner: 0,     // 入隅・出隅・開口部
      ceiling: 0,    // 天井貼り・柄合わせ
      multi: 0       // 他工種（ボード・床など多能工）
    },

    // コミュニケーション・管理・経営スキル
    mgmt: {
      comm: 10 + t.charm * 2, // 営業・発注者コミュ力（会社員時代はほぼ伸びない）
      schedule: 0, // 段取り・工程力（職長以降本格化）
      cost: 0,     // 原価管理・積算（施工管理以降本格化）
      finance: 0,  // 財務・CF力（独立後に入金サイト可視化＆短縮）
      org: 0       // 組織・採用育成力（法人経営者の社員上限解放）
    },

    // 独立・経営関連
    receivables: [], // { amount, turnsLeft } 未入金の売掛金リスト
    employees: 0,    // 雇用中の社員数
    taxAdvisor: false,
    careerAdaptPenalty: 0, // キャリアチェンジ直後の「慣れ期間（苦戦ターン数）」

    // ロードマップ（1周12マス循環）
    pos: 0,
    tiles: generateTiles("employee"),
    cards: [],
    logs: ["18歳4月、内装業界へ入社！まずは養生・片付けの手元作業からスタート。"]
  };

  if (typeof LifeSystem !== "undefined") {
    LifeSystem.ensureLifeState(state);
    LifeSystem.resetYearTracking(state, true);
  }
  generateCards();
  switchScreen("screen-main");
  renderAll();
}

// ==================== 3. マップ＆行動カード生成 ====================
function currentTileMode() {
  if (!state) return "employee";
  if (state.role === "ceo") return "ceo";
  if (state.role === "solo") return "solo";
  return "employee";
}

function generateTiles(mode) {
  // 人生ゲーム寄せ：青仕事 / 黄イベント / 緑休息 / 赤ハプニング / 橙は技能解放マス
  if (typeof LifeSystem !== "undefined" && LifeSystem.generateLifeTiles) {
    return LifeSystem.generateLifeTiles(state);
  }
  return [
    { type: "blue", label: "仕事" }, { type: "green", label: "休日" },
    { type: "yellow", label: "イベント" }, { type: "green", label: "休息" },
    { type: "blue", label: "仕事" }, { type: "green", label: "休日" },
    { type: "yellow", label: "イベント" }, { type: "green", label: "休息" },
    { type: "blue", label: "仕事" }, { type: "yellow", label: "イベント" },
    { type: "green", label: "休日" }, { type: "red", label: "ハプニング" }
  ];
}

// 全キャリア共通：盤面を組み替える（現在位置は維持）
function reshuffleBoard(logText) {
  state.tiles = generateTiles(currentTileMode());
  if (logText) addLog(logText);
}

const AREA_THEMES = [
  { id: "morning", name: "朝の住宅地現場" },
  { id: "noon", name: "昼の市街地現場" },
  { id: "sunset", name: "夕方の再開発現場" },
  { id: "dusk", name: "夕暮れの郊外現場" }
];

function applyAreaTheme() {
  const screen = document.getElementById("screen-main");
  if (!state) return AREA_THEMES[0];
  const idx = ((Number(state.areaTheme) || 0) % AREA_THEMES.length + AREA_THEMES.length) % AREA_THEMES.length;
  state.areaTheme = idx;
  const theme = AREA_THEMES[idx];
  if (screen) screen.setAttribute("data-area", theme.id);
  return theme;
}

function advanceAreaTheme() {
  if (!state) return AREA_THEMES[0];
  state.areaTheme = ((Number(state.areaTheme) || 0) + 1) % AREA_THEMES.length;
  return applyAreaTheme();
}

function getAreaSlideMovers() {
  return [
    ...document.querySelectorAll(".play-sky"),
    document.querySelector(".play-board")
  ].filter(Boolean);
}

function clearAreaSlideClasses(el) {
  el.classList.remove("area-slide-out", "area-slide-prep", "area-slide-in");
}

/** ゼルダ風：画面ごと横スライドして次エリアへ。景色とマス配置が入れ替わる */
function runBoardFlipReshuffle(logText, done) {
  if (!state || state.isBoardFlipping) {
    reshuffleBoard(logText);
    advanceAreaTheme();
    if (typeof done === "function") done();
    return;
  }
  state.isBoardFlipping = true;

  const guide = document.getElementById("ui-guide");
  const bubble = document.getElementById("ui-bubble");
  const banner = document.getElementById("area-banner");
  if (guide) guide.textContent = "次の現場エリアへ移動中…";
  if (bubble) bubble.textContent = "地図が横にスライドしていく…！";
  if (banner) {
    banner.textContent = "▶ 次のエリアへ";
    banner.classList.add("show");
  }

  const movers = getAreaSlideMovers();
  movers.forEach(clearAreaSlideClasses);
  // reflow してからアウト開始
  void document.body.offsetWidth;
  movers.forEach(el => el.classList.add("area-slide-out"));

  const outMs = 560;
  setTimeout(() => {
    reshuffleBoard(logText);
    const theme = advanceAreaTheme();
    state.boardFlipIn = false;
    renderBoardTrack();
    if (banner) banner.textContent = theme.name;

    movers.forEach(el => {
      el.classList.remove("area-slide-out");
      el.classList.add("area-slide-prep");
    });
    void document.body.offsetWidth;
    movers.forEach(el => {
      el.classList.remove("area-slide-prep");
      el.classList.add("area-slide-in");
    });

    const inMs = 560;
    setTimeout(() => {
      movers.forEach(clearAreaSlideClasses);
      state.isBoardFlipping = false;
      if (banner) {
        banner.classList.remove("show");
      }
      if (guide) guide.textContent = "サイコロを振って出た目の分だけ進もう！";
      if (bubble) bubble.textContent = `${theme.name}に到着！`;
      if (typeof done === "function") done();
    }, inMs);
  }, outMs);
}

function generateCards() {
  // 互換用スタブ（進行はサイコロ）
  if (state) state.cards = [];
}

function renderDiceFace(num) {
  const topG = document.getElementById("diceTopPips");
  if (!topG) return;

  if (num === 1) {
    topG.innerHTML = `
      <ellipse cx="60" cy="36" rx="13" ry="8" fill="#F43F5E" stroke="#1E293B" stroke-width="2"/>
      <path d="M 49 35 C 49 25, 71 25, 71 35 Z" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>
      <line x1="60" y1="27" x2="60" y2="35" stroke="#FEF08A" stroke-width="2.5"/>
    `;
  } else if (num === 2) {
    topG.innerHTML = `
      <ellipse cx="44" cy="36" rx="6" ry="3.8" fill="#1E293B"/>
      <ellipse cx="76" cy="36" rx="6" ry="3.8" fill="#1E293B"/>
    `;
  } else if (num === 3) {
    topG.innerHTML = `
      <ellipse cx="43" cy="36" rx="5.5" ry="3.5" fill="#1E293B"/>
      <ellipse cx="60" cy="36" rx="5.5" ry="3.5" fill="#1E293B"/>
      <ellipse cx="77" cy="36" rx="5.5" ry="3.5" fill="#1E293B"/>
    `;
  } else if (num === 4) {
    topG.innerHTML = `
      <ellipse cx="60" cy="24" rx="5.5" ry="3.4" fill="#1E293B"/>
      <ellipse cx="43" cy="36" rx="5.5" ry="3.4" fill="#1E293B"/>
      <ellipse cx="77" cy="36" rx="5.5" ry="3.4" fill="#1E293B"/>
      <ellipse cx="60" cy="48" rx="5.5" ry="3.4" fill="#1E293B"/>
    `;
  } else if (num === 5) {
    topG.innerHTML = `
      <ellipse cx="60" cy="24" rx="5.2" ry="3.2" fill="#1E293B"/>
      <ellipse cx="43" cy="36" rx="5.2" ry="3.2" fill="#1E293B"/>
      <ellipse cx="60" cy="36" rx="5.2" ry="3.2" fill="#F43F5E"/>
      <ellipse cx="77" cy="36" rx="5.2" ry="3.2" fill="#1E293B"/>
      <ellipse cx="60" cy="48" rx="5.2" ry="3.2" fill="#1E293B"/>
    `;
  } else if (num === 6) {
    topG.innerHTML = `
      <ellipse cx="51" cy="26" rx="5" ry="3" fill="#0284C7"/>
      <ellipse cx="69" cy="26" rx="5" ry="3" fill="#0284C7"/>
      <ellipse cx="43" cy="36" rx="5" ry="3" fill="#0284C7"/>
      <ellipse cx="77" cy="36" rx="5" ry="3" fill="#0284C7"/>
      <ellipse cx="51" cy="46" rx="5" ry="3" fill="#0284C7"/>
      <ellipse cx="69" cy="46" rx="5" ry="3" fill="#0284C7"/>
    `;
  }
}

function setDiceInteractive(enabled) {
  const area = document.getElementById("diceClickArea");
  const btn = document.getElementById("diceRollBtn");
  if (area) {
    area.classList.toggle("is-busy", !enabled);
    area.setAttribute("aria-disabled", enabled ? "false" : "true");
  }
  if (btn) btn.disabled = !enabled;
}

async function rollSvgDice() {
  const diceWrapper = document.getElementById("svgDiceWrapper");
  const shockwave = document.getElementById("diceShockwave");
  const resultBadge = document.getElementById("diceResultBadge");
  if (!diceWrapper || !shockwave || !resultBadge) {
    return Math.floor(Math.random() * 6) + 1;
  }

  resultBadge.style.display = "none";
  resultBadge.classList.remove("result-pop");

  diceWrapper.classList.remove("dice-rolling");
  void diceWrapper.offsetWidth;
  diceWrapper.classList.add("dice-rolling");

  const finalRoll = Math.floor(Math.random() * 6) + 1;
  const shuffleInterval = setInterval(() => {
    renderDiceFace(Math.floor(Math.random() * 6) + 1);
  }, 85);

  await new Promise(resolve => setTimeout(resolve, 780));
  clearInterval(shuffleInterval);

  renderDiceFace(finalRoll);
  shockwave.style.display = "block";
  shockwave.classList.remove("shockwave-active");
  void shockwave.offsetWidth;
  shockwave.classList.add("shockwave-active");

  resultBadge.textContent = String(finalRoll);
  resultBadge.style.display = "flex";
  resultBadge.classList.add("result-pop");

  return finalRoll;
}

async function onDiceClick() {
  if (Date.now() < diceInputLockUntil) return;
  if (!state || state.isBoardFlipping || state.isEventOpen || state.isPieceMoving || state.isDiceRolling) return;
  if (typeof playSelectSe === "function") playSelectSe();
  state.isDiceRolling = true;
  setDiceInteractive(false);
  const guide = document.getElementById("ui-guide");
  if (guide) guide.textContent = "サイコロを振っている…";
  try {
    const steps = await rollSvgDice();
    await new Promise(resolve => setTimeout(resolve, 220));
    playDiceMove(steps);
  } catch (_) {
    state.isDiceRolling = false;
    setDiceInteractive(true);
  }
}

// ==================== 4. ターン進行・判定ロジック ====================
const PIECE_STEP_MS = 340; // CSS transition(0.32s)より少し長く、1マスずつ見せる
const LAND_PAUSE_MS = 700; // 着地後、到着マスを一瞬見せてからモーダル

function setPieceVisualPos(posIndex) {
  const piece = document.getElementById("ui-player-piece");
  if (!piece) return;
  const p = BOARD_LAYOUT[posIndex] || BOARD_LAYOUT[0];
  piece.style.left = `${(p.x / BOARD_W) * 100}%`;
  piece.style.top = `${(p.y / BOARD_H) * 100}%`;

  document.querySelectorAll("#ui-roadmap .board-tile-slot").forEach((el, i) => {
    el.classList.toggle("tile-here", i === posIndex);
  });

  const bubble = document.getElementById("ui-bubble");
  const board = document.querySelector(".play-board");
  if (bubble && board) {
    const bw = board.clientWidth || 1;
    const bh = board.clientHeight || 1;
    const bx = (p.x / BOARD_W) * bw;
    const by = (p.y / BOARD_H) * bh;
    const maxW = Math.min(300, bw - 24);
    bubble.style.maxWidth = `${maxW}px`;
    let left = bx - maxW * 0.35;
    left = Math.max(12, Math.min(left, bw - maxW - 12));
    let top = by - 132;
    if (top < 8) top = Math.min(bh - 56, by + 12);
    bubble.style.left = `${left}px`;
    bubble.style.right = "auto";
    bubble.style.top = `${top}px`;
  }
}

/** コマを1マスずつ進める（ラップなし。fromPos+steps は盤内想定） */
function animatePieceSteps(fromPos, steps, onDone, guideText) {
  const total = Math.max(0, Number(steps) || 0);
  if (total <= 0) {
    if (typeof onDone === "function") onDone(fromPos);
    return;
  }
  let current = fromPos;
  let moved = 0;

  const guide = document.getElementById("ui-guide");
  if (guide) guide.textContent = guideText || `${total}マス進む…！`;

  const stepOnce = () => {
    moved++;
    current = current + 1;
    setPieceVisualPos(current);
    if (typeof triggerPieceStep === "function") triggerPieceStep();
    if (moved >= total) {
      setTimeout(() => {
        if (typeof onDone === "function") onDone(current);
      }, PIECE_STEP_MS);
      return;
    }
    setTimeout(stepOnce, PIECE_STEP_MS);
  };

  setTimeout(stepOnce, 40);
}

function finishPieceLanding(tile, afterEvent) {
  updatePlayerPiecePos();
  const label = (tile && tile.label) ? tile.label : "イベント";
  const guide = document.getElementById("ui-guide");
  const bubble = document.getElementById("ui-bubble");
  if (guide) guide.textContent = `${label}マスに到着！`;
  if (bubble) bubble.textContent = `${label}マスだ！`;

  const here = document.querySelector("#ui-roadmap .board-tile-slot.tile-here .board-tile-face");
  if (here) {
    here.classList.remove("tile-land-pulse");
    void here.offsetWidth;
    here.classList.add("tile-land-pulse");
  }

  setTimeout(() => {
    if (here) here.classList.remove("tile-land-pulse");
    state.isPieceMoving = false;
    if (typeof fitAppToViewport === "function") fitAppToViewport();
    openLifeTileEvent(tile, afterEvent);
  }, LAND_PAUSE_MS);
}

function playDiceMove(steps) {
  if (!state) return;
  if (state.isBoardFlipping || state.isEventOpen || state.isPieceMoving) {
    state.isDiceRolling = false;
    setDiceInteractive(true);
    return;
  }
  const moveSteps = Math.max(1, Math.min(6, Number(steps) || 1));
  if (typeof LifeSystem !== "undefined") LifeSystem.ensureLifeState(state);

  const prevPos = state.pos;
  const boardLen = 12;
  const crossesLap = (prevPos + moveSteps) >= boardLen;
  // 端（最終マス）まで進んでからエリア移動し、残りを新エリアで進む
  const firstLeg = crossesLap ? Math.max(0, (boardLen - 1) - prevPos) : moveSteps;
  const secondLeg = crossesLap ? (moveSteps - firstLeg) : 0;
  const finalPos = crossesLap ? (secondLeg % boardLen) : (prevPos + moveSteps);

  state.pos = finalPos;
  state.monthTotal++;
  state.month++;
  let yearTurned = false;
  if (state.month > 12) {
    state.month = 1;
    state.age++;
    yearTurned = true;
  }
  const completedLap = crossesLap;
  state._didAreaSlideThisTurn = false;

  // 軽微な体力消費（詳細はイベント側）※サイコロ化で休息マス選択不可のため控えめに
  const ageFactor = state.age >= 45 ? 1.35 : state.age >= 35 ? 1.15 : 1.0;
  const roleHpFactor = (state.role === "cm") ? 0.55 : (state.role === "ceo" && state.employees >= 2) ? 0.65 : 1.0;
  state.hp -= Math.round(2 * state.hpDrainMult * ageFactor * roleHpFactor);
  if (state.careerAdaptPenalty > 0) state.careerAdaptPenalty--;

  // 毎月自動収支（給料・生活費・ローン）＋独立系の売掛回収
  let economyLines = [];
  let paidOff = [];
  if (typeof LifeSystem !== "undefined") {
    const eco = LifeSystem.applyMonthlyEconomy(state);
    economyLines = eco.lines || [];
    paidOff = eco.paidOff || [];
  } else if (state.role !== "solo" && state.role !== "ceo") {
    state.cash += state.baseSalary - state.livingCost;
  }

  // 独立系：売掛回収＋固定費（LifeSystemは収入0にするのでここで補完）
  if (state.role === "solo" || state.role === "ceo") {
    let collected = 0;
    state.receivables.forEach(r => r.turnsLeft--);
    state.receivables = state.receivables.filter(r => {
      if (r.turnsLeft <= 0) { collected += r.amount; return false; }
      return true;
    });
    if (collected > 0) {
      state.cash += collected;
      if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearCash) LifeSystem.noteYearCash(state, collected);
      economyLines.push(`売掛入金 +${collected}万`);
    }
    // 独立の簡易売上（仕事マス到達時に上乗せされやすいよう小額ベース）
    if (state.illnessTurns <= 0) {
      const base = state.role === "ceo" ? 28 + state.employees * 10 : 22;
      const rev = Math.round(base + (state.skills.flat || 0) * 0.15);
      const siteMonths = state.mgmt.finance >= 65 ? 1 : state.mgmt.finance >= 35 ? 2 : 3;
      state.receivables.push({ amount: rev, turnsLeft: siteMonths });
      economyLines.push(`工事売上（売掛）+${rev}万`);
    }
    const empCost = state.role === "ceo" ? (state.employees * 28) : 0;
    const materialAndFixed = (state.role === "ceo" ? 12 + state.employees * 8 : 6);
    state.cash -= empCost + materialAndFixed;
    if (empCost + materialAndFixed > 0) {
      if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearCash) {
        LifeSystem.noteYearCash(state, -(empCost + materialAndFixed));
      }
      economyLines.push(`事業固定費 -${empCost + materialAndFixed}万`);
    }
  }

  // 査定昇給
  if (state.role !== "solo" && state.role !== "ceo" && state.evalScore >= 45) {
    state.baseSalary += 2;
    state.evalScore = 10;
    economyLines.push(`【昇給】月給が${state.baseSalary}万に`);
  }

  addLog(`【${state.age}歳${state.month}月】サイコロ ${moveSteps} ／ ${economyLines.join(" ／ ") || "月次処理"}`);

  const afterEvent = () => {
    const showPaid = () => {
      if (paidOff && paidOff.length) {
        showLoanCelebrate(paidOff[0], () => continueAfterTile(yearTurned, completedLap));
      } else {
        continueAfterTile(yearTurned, completedLap);
      }
    };
    showPaid();
  };

  const landOnFinal = () => {
    const tile = state.tiles[state.pos];
    finishPieceLanding(tile, afterEvent);
  };

  // コマ移動（周回ありなら端→エリア移動→残り）→ 着地 → モーダル
  state.isDiceRolling = false;
  state.isPieceMoving = true;

  const startSecondLeg = () => {
    state.pos = 0;
    setPieceVisualPos(0);
    if (secondLeg <= 0) {
      state.pos = finalPos;
      landOnFinal();
      return;
    }
    const guide = document.getElementById("ui-guide");
    if (guide) guide.textContent = `新エリアで残り${secondLeg}マス…！`;
    animatePieceSteps(0, secondLeg, () => {
      state.pos = finalPos;
      landOnFinal();
    }, `新エリアで残り${secondLeg}マス…！`);
  };

  const beginMove = () => {
    if (!crossesLap) {
      animatePieceSteps(prevPos, firstLeg, landOnFinal, `${moveSteps}マス進む…！`);
      return;
    }

    const afterFirstLeg = () => {
      const guide = document.getElementById("ui-guide");
      const bubble = document.getElementById("ui-bubble");
      if (guide) guide.textContent = "エリアの端だ…次の現場へ！";
      if (bubble) bubble.textContent = "画面の向こうへ続く…！";
      state._didAreaSlideThisTurn = true;
      // スライド中は新エリアの入口（0）として描画する
      state.pos = 0;
      runBoardFlipReshuffle("【エリア移動】端まで進み、次の現場エリアへスライドした！", () => {
        startSecondLeg();
      });
    };

    if (firstLeg > 0) {
      animatePieceSteps(prevPos, firstLeg, afterFirstLeg, `端まで${firstLeg}マス…！`);
    } else {
      afterFirstLeg();
    }
  };

  beginMove();
}

function continueAfterTile(yearTurned, completedLap) {
  if (checkGameOver()) return;

  const finishTurnUi = () => {
    state._didAreaSlideThisTurn = false;
    if (typeof PartnerAlbum !== "undefined") {
      const passive = PartnerAlbum.applyTurnEndPassives(state);
      if (passive && passive.gained > 0) {
        addLog(`【内助の功】体力+${passive.gained}（パートナーのサポート）`);
      }
    }
    if (checkCareerMilestone()) return;
    renderAll();
    setDiceInteractive(true);
  };

  const afterYearOrShuffle = () => {
    // エリア転換は「盤の端を超える移動中」だけ。新年では画面転換しない。
    const alreadySlid = !!state._didAreaSlideThisTurn;
    if (completedLap && !alreadySlid) {
      runBoardFlipReshuffle("【エリア移動】次の現場エリアへスライドした！", finishTurnUi);
      return;
    }
    finishTurnUi();
  };

  // 年が明けたら、昨年の振り返りリザルトを先に出す
  if (yearTurned && typeof LifeSystem !== "undefined" && LifeSystem.buildYearResult) {
    const result = LifeSystem.buildYearResult(state);
    LifeSystem.resetYearTracking(state, false);
    showYearResultModal(result, afterYearOrShuffle);
    return;
  }
  afterYearOrShuffle();
}

function headerStyleForTile(type) {
  if (type === "blue") return "linear-gradient(90deg,#38bdf8,#2563eb)";
  if (type === "yellow") return "linear-gradient(90deg,#fde047,#f59e0b)";
  if (type === "green") return "linear-gradient(90deg,#6ee7b7,#059669)";
  if (type === "red") return "linear-gradient(90deg,#fb7185,#e11d48)";
  if (type === "purple") return "linear-gradient(90deg,#fdba74,#ea580c)";
  return "linear-gradient(90deg,#fbbf24,#f97316)";
}

function openLifeTileEvent(tile, onDone) {
  state.isEventOpen = true;
  const ev = (typeof LifeSystem !== "undefined")
    ? LifeSystem.pickEventForTile(state, tile)
    : { title: "イベント", body: "特に何も起きなかった。", badge: "イベント", emoji: "📌", visual: "👷", choices: [{ label: "OK", tip: "", fx: {} }] };

  const badge = document.getElementById("modal-type-badge");
  const tag = document.getElementById("modal-tile-tag");
  const emoji = document.getElementById("modal-header-emoji");
  const bar = document.getElementById("modal-header-bar");
  const visual = document.getElementById("modal-visual");
  if (badge) badge.textContent = ev.badge || "イベント";
  if (tag) tag.textContent = tile ? `${tile.label}マス` : "";
  if (emoji) emoji.textContent = ev.emoji || "📌";
  if (bar) bar.style.background = headerStyleForTile(tile && tile.type);

  if (visual) {
    const v = ev.visual;
    const idLike = v && (
      String(v).indexOf("heroine") === 0 ||
      String(v).indexOf("worker_") === 0 ||
      String(v).indexOf("child_") === 0 ||
      String(v).indexOf("architect_") === 0 ||
      String(v).indexOf("senior_") === 0 ||
      String(v).indexOf("rescue_") === 0 ||
      String(v).indexOf("cafe_") === 0
    );
    if (idLike && typeof getCharSvgById === "function") {
      let svg = getCharSvgById(v);
      svg = (svg || "").replace(/\s*piece-bounce/g, "");
      visual.innerHTML = svg || "👤";
      visual.style.fontSize = "0";
    } else {
      visual.textContent = v || "📌";
      visual.style.fontSize = "40px";
    }
  }

  document.getElementById("modal-title").textContent = ev.title;
  document.getElementById("modal-body").textContent = ev.body;
  const box = document.getElementById("modal-choices");
  box.innerHTML = "";
  const marks = ["①", "②", "③", "④"];
  const fxCtx = {
    fromWork: ev.kind === "work" || (tile && (tile.type === "blue" || tile.type === "purple")),
    fromTrouble: ev.kind === "trouble" || ev.kind === "illness" || ev.kind === "money_trouble" || (tile && tile.type === "red")
  };
  (ev.choices || []).forEach((c, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    const tip = c.tip ? `<div style="font-size:11px;color:#64748b;margin-top:2px;">${c.tip}</div>` : "";
    btn.innerHTML = `<span style="display:inline-block;min-width:1.5em;color:#c47400;">${marks[i] || "・"}</span> <b>${c.label}</b>${tip}`;
    btn.onclick = () => {
      document.getElementById("modal-event").classList.remove("active");
      state.isEventOpen = false;
      if (typeof LifeSystem !== "undefined") LifeSystem.applyEffect(state, c.fx || {}, fxCtx);
      if (state._pendingBubble) {
        const b = document.getElementById("ui-bubble");
        if (b) b.textContent = state._pendingBubble;
        state._pendingBubble = null;
      }
      // イベント後にアルバム写真を1枚解放（出来事kindと厳密連動）
      if (typeof PartnerAlbum !== "undefined" && PartnerAlbum.unlockSnapForEvent) {
        const shot = PartnerAlbum.unlockSnapForEvent(state, {
          kind: ev.kind,
          tag: PartnerAlbum.albumTagForEventKind(ev.kind),
          fx: c.fx || {}
        });
        if (shot) showAlbumUnlockToast(shot);
      }
      const finish = () => {
        if (typeof onDone === "function") onDone();
        else {
          generateCards();
          renderAll();
        }
      };
      // 資格・施工管理の合格時はお祝いモーダル
      if (state._pendingCelebrate) {
        const celeb = state._pendingCelebrate;
        state._pendingCelebrate = null;
        showCelebrateModal(celeb.title, celeb.body, finish);
        return;
      }
      finish();
    };
    box.appendChild(btn);
  });
  document.getElementById("modal-event").classList.add("active");
}

let _celebrateDone = null;
function showCelebrateModal(titleText, bodyText, onDone) {
  _celebrateDone = onDone;
  state.isEventOpen = true;
  const title = document.getElementById("celebrate-title");
  const body = document.getElementById("celebrate-body");
  const chars = document.getElementById("celebrate-chars");
  const banner = document.getElementById("celebrate-banner");
  if (title) title.textContent = titleText || "おめでとう！";
  if (body) body.textContent = bodyText || "";
  if (banner) {
    banner.textContent = /完済/.test(titleText || "") ? "🎉 完済おめでとう！" : "🎉 合格おめでとう！";
  }
  if (chars) {
    const mk = (svg) => `<div class="c-wrap">${svg}</div>`;
    let html = mk(typeof playerSvgHtml === "function" ? playerSvgHtml() : "");
    if (state.married && state.partnerId && typeof getCharSvgById === "function") {
      html += mk(getCharSvgById(state.partnerId).replace(/\s*piece-bounce/g, ""));
    }
    chars.innerHTML = html;
  }
  const layer = document.getElementById("celebrate-confetti");
  if (layer) {
    const colors = ["#f43f5e", "#fbbf24", "#38bdf8", "#34d399", "#a78bfa", "#fb923c"];
    layer.innerHTML = "";
    for (let i = 0; i < 36; i++) {
      const d = document.createElement("i");
      d.style.left = `${Math.random() * 100}%`;
      d.style.background = colors[i % colors.length];
      d.style.animationDelay = `${Math.random() * 0.6}s`;
      d.style.animationDuration = `${1.1 + Math.random() * 0.8}s`;
      layer.appendChild(d);
    }
  }
  document.getElementById("modal-celebrate").classList.add("active");
  renderAll();
}

function showLoanCelebrate(loan, onDone) {
  addLog(`【完済】${loan.name}を完済した！`);
  if (typeof LifeSystem !== "undefined") LifeSystem.addHappy(state, 8);
  showCelebrateModal(
    `${loan.name} 完済！`,
    "長い返済を乗り越えた。紙吹雪と一緒に祝おう！",
    onDone
  );
}

function closeCelebrateModal() {
  document.getElementById("modal-celebrate").classList.remove("active");
  if (state) state.isEventOpen = false;
  const fn = _celebrateDone;
  _celebrateDone = null;
  if (typeof fn === "function") fn();
  else if (state) { generateCards(); renderAll(); }
}

let _yearResultDone = null;
function showYearResultModal(result, onDone) {
  _yearResultDone = onDone;
  state.isEventOpen = true;
  const overlay = document.getElementById("modal-year");
  if (!overlay || !result) {
    if (typeof onDone === "function") onDone();
    return;
  }
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set("year-title", `📅 ${result.yearLabel}の振り返り`);
  set("year-sub", `${result.fromAge}歳 → ${result.toAge}歳／立場：${result.roleLabel}`);
  set("year-income", `+${result.income}万`);
  set("year-expense", `-${result.expense}万`);
  set("year-net", `${result.net >= 0 ? "+" : ""}${result.net}万`);
  set("year-bonus", result.bonus ? `賞与・ボーナス +${result.bonus}万` : "賞与・ボーナス なし");
  set("year-skill", `${result.skillGain >= 0 ? "+" : ""}${result.skillGain}`);
  set("year-hp", `${result.hpDelta >= 0 ? "+" : ""}${result.hpDelta}（最低 ${result.hpMin}）`);
  set("year-happy", `${result.happyDelta >= 0 ? "+" : ""}${result.happyDelta}`);
  set("year-comment", result.comment || "");
  const mile = document.getElementById("year-milestones");
  if (mile) {
    mile.innerHTML = (result.milestones && result.milestones.length)
      ? result.milestones.map(m => `<li>${m}</li>`).join("")
      : "<li>大きな節目はなし</li>";
  }
  const ins = document.getElementById("year-insurance");
  if (ins) ins.textContent = result.insurance ? "保険：加入中" : "保険：未加入";
  overlay.classList.add("active");
  renderAll();
}

function closeYearResultModal() {
  const overlay = document.getElementById("modal-year");
  if (overlay) overlay.classList.remove("active");
  state.isEventOpen = false;
  const fn = _yearResultDone;
  _yearResultDone = null;
  addLog(`【年次リザルト】${document.getElementById("year-title")?.textContent || "一年の振り返り"}を確認`);
  if (typeof fn === "function") fn();
  else if (state) { renderAll(); setDiceInteractive(true); }
}

const CRAFT_SKILL_META = {
  temoto: { name: "手元作業（養生・糊付）", short: "手元作業" },
  putty: { name: "パテ処理（下地調整）", short: "パテ処理" },
  flat: { name: "平場貼り（壁直線施工）", short: "平場貼り" },
  corner: { name: "入隅・出隅・開口部", short: "入隅・出隅" },
  ceiling: { name: "天井貼り・柄合わせ", short: "天井貼り" },
  multi: { name: "他工種（多能工スキル）", short: "多能工" }
};

function activeCraftSkillKey() {
  const s = state.skills;
  if (s.ceiling > 0) return "ceiling";
  if (s.corner > 0) return "corner";
  if (s.flat > 0) return "flat";
  if (s.putty > 0) return "putty";
  return "temoto";
}

function narrateCraftGrowth(key, before, after, gained) {
  if (!gained || gained <= 0) return;
  const meta = CRAFT_SKILL_META[key] || { name: key, short: key };
  const beforeRank = getRank(before).r;
  const afterRank = getRank(after).r;
  let line = `【技能】${meta.name} +${gained}（${before}→${after}）`;
  if (beforeRank !== afterRank) line += `／ランク ${beforeRank}→${afterRank}`;
  addLog(line);

  const note = beforeRank !== afterRank
    ? `${meta.short}が上がった！（${beforeRank}→${afterRank}）`
    : `${meta.short}の腕が上がった（+${gained}）`;
  if (state._pendingBubble) state._pendingBubble += ` ${note}`;
  else state._pendingBubble = note;
}

// 現場作業経験値の加算＆ランダム抜擢ロジック
function gainCraftExp(amount) {
  const mult = state.growthMult * (state.traits.craft >= 6 ? 1.35 : 1.0);
  const val = Math.round(amount * mult);
  if (val <= 0) return null;
  const key = activeCraftSkillKey();
  const s = state.skills;
  const before = Number(s[key]) || 0;
  s[key] = Math.min(100, before + val);
  const after = s[key];
  const gained = after - before;
  narrateCraftGrowth(key, before, after, gained);
  return { key, before, after, gained };
}

function tryPromoteCraftSkill(bonusChance) {
  const s = state.skills;
  // 可愛がられ度（信頼）が高いと、技術が未熟でもランダム抜擢される！
  const chance = (bonusChance ? 0.32 : 0.14) + (state.affection * 0.004);
  if (Math.random() > chance) return;

  if (s.putty === 0 && s.temoto >= 25) {
    s.putty = 12;
    addLog("【抜擢！】親方に「お前、パテ打ちやってみろ」と下地処理を任された！");
    state._pendingBubble = "新しい仕事を任された…！";
    state._pendingAlbumId = 4; // 親方から譲り受けた腰道具
  } else if (s.flat === 0 && s.putty >= 25) {
    s.flat = 12;
    if (state.role === "apprentice") {
      state.role = "craftsman";
      state.roleLabel = "一人前クロス職人";
      state.baseSalary += 3;
    }
    addLog("【抜擢！】ついに壁の「平場貼り」を任され、一人前の職人として認められた！");
    state._pendingBubble = "一人前として認められた…！";
  } else if (s.corner === 0 && s.flat >= 30) {
    s.corner = 12;
    addLog("【抜擢！】難しい「入隅・出隅・窓周り」の仕上げを任されるようになった！");
    state._pendingBubble = "難しい仕上げを任された…！";
  } else if (s.ceiling === 0 && s.corner >= 30) {
    s.ceiling = 12;
    addLog("【免許皆伝！】最高難度の「天井貼り・柄合わせ」を習得した！");
    state._pendingBubble = "天井貼りまでできるようになった…！";
  }
}

// ==================== 5. キャリア分岐（4経路＋一人親方/経営者分離） ====================
function checkCareerMilestone() {
  // 21歳（36ヶ月目）：職長化 or 職能深化
  if (state.monthTotal === 36 && (state.role === "apprentice" || state.role === "craftsman")) {
    showEventModal(
      "キャリアの節目（21歳）：現場リーダーへの打診",
      "会社から「そろそろ後輩をまとめて現場を仕切る『職長』をやってみないか？」と声がかかった。どうする？",
      [
        {
          label: "職長になる（段取り・工程管理が解放／月給+4万）",
          action: () => {
            state.role = "foreman";
            state.roleLabel = "職長（現場リーダー）";
            state.baseSalary += 4;
            state.mgmt.schedule = Math.max(15, state.mgmt.schedule + 10);
            state.careerAdaptPenalty = state.mgmt.schedule >= 20 ? 1 : 3;
            addLog("【昇格】職長に就任！最初は段取りに苦戦するが、新たな視点が開けた。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "職長に昇格");
          }
        },
        {
          label: "一匹狼の職人として腕を磨き続ける（技能成長UP）",
          action: () => {
            state.growthMult += 0.2;
            addLog("【選択】管理職にはならず、純粋な職人として技術を極める道を選んだ。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "職人一本で進む選択");
          }
        }
      ],
      { kind: "career" }
    );
    return true;
  }

  // 25歳（84ヶ月目）：施工管理へ職能間移動 or 一人親方として独立 or 現状維持
  if (state.monthTotal === 84) {
    showEventModal(
      "キャリアの大きな岐路（25歳）：次のステージへ",
      "現場経験も積み、周りから一目置かれる存在になった。今後のキャリアをどう描く？",
      [
        {
          label: "【施工管理】へ職能間移動する（体力負荷大幅減・原価管理解放・月給32万）",
          action: () => {
            state.role = "cm";
            state.roleLabel = "施工管理（現場監督）";
            state.baseSalary = 32;
            state.mgmt.cost = Math.max(15, state.mgmt.cost + 10);
            state.careerAdaptPenalty = state.mgmt.cost >= 20 ? 1 : 4;
            addLog("【転向】施工管理へ職能間移動！体力負担が減り、原価・工程管理の道へ。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "施工管理へ転向");
          }
        },
        {
          label: "【一人親方】として独立開業する（固定給なし・売上と資金繰りの勝負へ）",
          action: () => {
            state.role = "solo";
            state.roleLabel = "一人親方（個人事業主）";
            state.companyName = "独立・個人事業";
            state.tiles = generateTiles("solo");
            state.careerAdaptPenalty = (state.mgmt.comm >= 25 && state.mgmt.finance >= 15) ? 1 : 4;
            addLog("【独立】一人親方として開業！見えない入金サイトと営業折衝の荒波が始まる。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "一人親方として独立");
          }
        },
        {
          label: "今の会社で現場の要として働き続ける",
          action: () => {
            state.baseSalary += 2;
            addLog("【継続】今の会社で信頼を積み重ねる道を選んだ。");
          }
        }
      ],
      { kind: "career" }
    );
    return true;
  }

  // 30歳以降（144ヶ月目）：一人親方からの「法人経営者化」または会社員からの再チャレンジ
  if (state.monthTotal === 144) {
    if (state.role === "solo") {
      showEventModal(
        "経営の転機（30歳）：法人化して社員を雇うか？",
        "一人親方として軌道に乗ってきたが、1人でこなせる売上には限界がある。法人化して『経営者』になり、社員を採用する？",
        [
          {
            label: "【法人経営者】になる（社員雇用が解放！固定費も3倍以上に急増）",
            action: () => {
              state.role = "ceo";
              state.roleLabel = "代表取締役（内装工事会社）";
              state.companyName = "株式会社マイ内装";
              state.employees = 1;
              state.mgmt.org = Math.max(15, state.mgmt.org + 10);
              state.tiles = generateTiles("ceo");
              state.careerAdaptPenalty = 3;
              addLog("【法人化】社長に就任！社員1名を採用。固定費と赤マスが激増する本格経営へ！");
              if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "法人化して社長に");
            }
          },
          {
            label: "身軽な【一人親方】のまま自分の腕一本で稼ぎ続ける",
            action: () => {
              addLog("【継続】人を雇うリスクは取らず、一流の一人親方として生きる道を選んだ。");
            }
          }
        ],
        { kind: "career" }
      );
      return true;
    } else if (state.role !== "ceo") {
      const choices30 = [
        {
          label: "【一人親方】として独立する",
          action: () => {
            state.role = "solo";
            state.roleLabel = "一人親方（個人事業主）";
            state.companyName = "独立・個人事業";
            state.tiles = generateTiles("solo");
            state.careerAdaptPenalty = 3;
            addLog("【独立】30歳で一人親方として独立！腕とコミュ力で勝負する！");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "一人親方として独立");
          }
        }
      ];
      // すでに施工管理なら「転向」は出さない
      if (state.role !== "cm") {
        choices30.push({
          label: "【施工管理】へ転向して長く安定して働く",
          action: () => {
            state.role = "cm";
            state.roleLabel = "施工管理（現場監督）";
            state.baseSalary = Math.max(state.baseSalary, 35);
            state.mgmt.cost = Math.max(20, state.mgmt.cost + 10);
            addLog("【転向】施工管理としてキャリアを築く道を選んだ。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "施工管理へ転向");
          }
        });
      } else {
        choices30.push({
          label: "施工管理として専門性を深め、後進育成に力を入れる",
          action: () => {
            state.baseSalary += 3;
            state.mgmt.cost = Math.min(100, (state.mgmt.cost || 0) + 8);
            state.mgmt.org = Math.min(100, (state.mgmt.org || 0) + 8);
            addLog("【深化】施工管理の道をさらに極める選択をした。");
            if (typeof LifeSystem !== "undefined" && LifeSystem.noteYearMilestone) LifeSystem.noteYearMilestone(state, "施工管理の専門性を深化");
          }
        });
      }
      choices30.push({
        label: "今の立場のまま突き進む",
        action: () => { addLog("【継続】今の環境でさらなる高みを目指す。"); }
      });
      showEventModal(
        state.role === "cm"
          ? "30歳のキャリア選択：独立か、監督として深めるか"
          : "30歳のキャリア選択：独立か、組織の柱か",
        "30歳を迎え、体力や今後の収入を考える時期になった。どう動く？",
        choices30,
        { kind: "career" }
      );
      return true;
    }
  }

  return false;
}

// ==================== 6. ゲームオーバー＆クリア判定 ====================
function checkGameOver() {
  if (state.cash < 0) {
    showEndModal(
      "ゲームオーバー：資金ショート（破産・黒字倒産）",
      `手元資金が底をつき（${state.cash}万円）、支払いができなくなりました。${state.role === "ceo" || state.role === "solo" ? "売掛金の入金サイトと毎月の固定費のズレが命取りになりました。" : "生活費と出費の管理に失敗しました。"}`
    );
    return true;
  }
  if (state.hp <= 0) {
    showEndModal(
      "ゲームオーバー：体力限界・ドクターストップ",
      "無理な働き方の蓄積で腰と膝が限界を迎え、現場に立つことができなくなりました。体力の維持や施工管理への転向が重要でした。"
    );
    return true;
  }
  if (state.stress >= 100) {
    showEndModal(
      "ゲームオーバー：メンタル限界・休職",
      "連続するトラブルと重圧に耐えきれず、心身ともに限界を迎えてしまいました。"
    );
    return true;
  }
  // 45歳到達でエンディング（幸福度メイン）
  if (state.age >= 45) {
    if (typeof LifeSystem !== "undefined") LifeSystem.ensureLifeState(state);
    const end = (typeof LifeSystem !== "undefined")
      ? LifeSystem.endingSummary(state)
      : { rank: "-", text: `幸福度：${state.happiness}\n最終立場：${state.roleLabel}\n現預金：${state.cash}万円` };
    showEndModal(
      `45歳エンディング！幸福度ランク ${end.rank}`,
      `18歳からの人生を駆け抜けました！\n\n${end.text}`
    );
    return true;
  }
  return false;
}

function showEndModal(title, desc) {
  showEventModal(title, desc, [
    {
      label: "同じキャラクター（生い立ち・気質）のまま18歳からやり直す",
      action: () => {
        initGameFromTemplate(initialTemplate);
      }
    },
    {
      label: "タイトルに戻って性格診断から作り直す",
      action: () => {
        stopBgm();
        document.getElementById("intro-company-box").style.display = "none";
        document.getElementById("intro-quiz-box").style.display = "none";
        document.getElementById("intro-start-box").style.display = "block";
        switchScreen("screen-intro");
      }
    }
  ]);
}

// ==================== 7. 5大指標算出＆UI描画 ====================
function calcFiveIndices() {
  const s = state.skills;
  const m = state.mgmt;
  // 1. 技能（細粒度スキルの集合体）
  const skillIdx = Math.min(100, Math.round((s.temoto * 0.15 + s.putty * 0.2 + s.flat * 0.25 + s.corner * 0.2 + s.ceiling * 0.2 + s.multi * 0.25)));
  // 2. 役割
  const roleBase = { apprentice: 15, craftsman: 35, foreman: 58, cm: 68, solo: 60, ceo: 82 }[state.role] || 20;
  const roleIdx = Math.min(100, Math.round(roleBase + m.schedule * 0.15 + m.org * 0.2));
  // 3. 処遇
  const cashScore = Math.min(50, Math.max(0, Math.round(state.cash / 15)));
  const incScore = (state.role === "solo" || state.role === "ceo") ? Math.min(50, Math.round(m.finance * 0.4 + m.comm * 0.3)) : Math.min(50, state.baseSalary);
  const treatIdx = Math.min(100, cashScore + incScore);
  // 4. 裁量
  const discBase = { apprentice: 10, craftsman: 25, foreman: 45, cm: 50, solo: 80, ceo: 92 }[state.role] || 15;
  const discIdx = Math.min(100, Math.round(discBase * 0.7 + m.comm * 0.3));
  // 5. 続けやすさ
  const sustIdx = Math.min(100, Math.max(0, Math.round(state.hp * 0.7 + (100 - state.stress) * 0.3)));

  return { skill: skillIdx, role: roleIdx, treat: treatIdx, disc: discIdx, sust: sustIdx };
}

// キャラSVGは chars-library.js（getWorkerSvg / pickCharKey）を使用
const HAIR_COLORS = ["#2a2430", "#4a3428", "#1a1a22", "#6b2e18", "#111018", "#3a2458"];

/** 参考UI踏襲：12マスのカーブ配置（viewBox 1600×520） */
const BOARD_LAYOUT = [
  { x: 110,  y: 420 },
  { x: 230,  y: 445 },
  { x: 360,  y: 430 },
  { x: 480,  y: 375 },
  { x: 590,  y: 300 },
  { x: 720,  y: 255 },
  { x: 860,  y: 270 },
  { x: 990,  y: 330 },
  { x: 1110, y: 390 },
  { x: 1240, y: 410 },
  { x: 1370, y: 350 },
  { x: 1485, y: 260 }
];
const BOARD_W = 1600;
const BOARD_H = 520;

const TILE_ICONS = {
  blue: "🔨",
  red: "⚡",
  yellow: "💛",
  green: "♨️",
  purple: "⭐"
};

function playerSvgHtml() {
  let svg = getWorkerSvg({ role: state.role, ...(state.look || {}) });
  // 親（#ui-player-inner）側で bounce するため SVG からは外す
  return svg.replace(/\s*piece-bounce/g, "").replace(/class="\s*"/g, "");
}

function renderBoardTrack() {
  const track = document.getElementById("board-track-svg");
  const layer = document.getElementById("ui-roadmap");
  if (!track || !layer || !state.tiles) return;

  let pathD = `M ${BOARD_LAYOUT[0].x} ${BOARD_LAYOUT[0].y}`;
  for (let i = 1; i < BOARD_LAYOUT.length; i++) {
    pathD += ` L ${BOARD_LAYOUT[i].x} ${BOARD_LAYOUT[i].y}`;
  }
  track.setAttribute("viewBox", `0 0 ${BOARD_W} ${BOARD_H}`);
  track.innerHTML = `
    <path d="${pathD}" fill="none" stroke="#0f172a" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" opacity="0.25" transform="translate(0, 8)"/>
    <path d="${pathD}" fill="none" stroke="#ffffff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${pathD}" fill="none" stroke="#f59e0b" stroke-width="8" stroke-dasharray="14 12" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  const flipIn = !!state.boardFlipIn;
  state.boardFlipIn = false;

  layer.innerHTML = state.tiles.map((t, i) => {
    const p = BOARD_LAYOUT[i];
    const scale = (0.84 + (p.y / BOARD_H) * 0.24).toFixed(2);
    const here = i === state.pos ? " tile-here" : "";
    const ico = TILE_ICONS[t.type] || "📍";
    const flipCls = flipIn ? " tile-flip-in" : "";
    const delayStyle = flipIn ? `--flip-delay:${i * 48}ms;` : "";
    return `<div class="board-tile-slot${here}" style="left:${(p.x / BOARD_W) * 100}%;top:${(p.y / BOARD_H) * 100}%;transform:translate(-50%,-50%) scale(${scale});">
      <div class="board-tile-face tile-${t.type}${flipCls}" style="${delayStyle}">
        <span class="ico">${ico}</span>
        <span class="lab">${t.label}</span>
      </div>
    </div>`;
  }).join("");

  updatePlayerPiecePos();
}

function updatePlayerPiecePos() {
  const piece = document.getElementById("ui-player-piece");
  if (!piece) return;
  const p = BOARD_LAYOUT[state.pos] || BOARD_LAYOUT[0];
  piece.style.left = `${(p.x / BOARD_W) * 100}%`;
  piece.style.top = `${(p.y / BOARD_H) * 100}%`;

  // 吹き出しは盤面内に収める（コマ上ではなく play-board 直下）
  const bubble = document.getElementById("ui-bubble");
  const board = document.querySelector(".play-board");
  if (bubble && board) {
    const bw = board.clientWidth || 1;
    const bh = board.clientHeight || 1;
    const bx = (p.x / BOARD_W) * bw;
    const by = (p.y / BOARD_H) * bh;
    const maxW = Math.min(300, bw - 24);
    bubble.style.maxWidth = `${maxW}px`;
    let left = bx - maxW * 0.35;
    left = Math.max(12, Math.min(left, bw - maxW - 12));
    let top = by - 132;
    if (top < 8) top = Math.min(bh - 56, by + 12);
    bubble.style.left = `${left}px`;
    bubble.style.right = "auto";
    bubble.style.top = `${top}px`;
  }
}

function renderAll() {
  applyAreaTheme();
  document.getElementById("ui-role").textContent = state.roleLabel;
  document.getElementById("ui-age").textContent = `${state.age}歳 ${state.month}月`;
  document.getElementById("ui-company").textContent = state.companyName;
  document.getElementById("ui-cash").textContent = `${state.cash}万円`;
  document.getElementById("ui-cash").style.color = state.cash < 15 ? "#fcd34d" : "#e2e8f0";

  const cashBig = document.getElementById("ui-cash-big");
  if (cashBig) {
    cashBig.textContent = `¥${(state.cash * 10000).toLocaleString("ja-JP")}`;
  }

  const idxs = calcFiveIndices();
  const techBar = document.getElementById("ui-tech-bar");
  const techText = document.getElementById("ui-tech-text");
  if (techBar) techBar.style.width = `${idxs.skill}%`;
  if (techText) techText.textContent = String(idxs.skill);

  document.getElementById("ui-hp-text").textContent = String(Math.max(0, state.hp));
  if (typeof LifeSystem !== "undefined") LifeSystem.ensureLifeState(state);
  const happyBar = document.getElementById("ui-happy-bar");
  const happyText = document.getElementById("ui-happy-text");
  if (happyBar) happyBar.style.width = `${Math.max(0, Math.min(100, state.happiness || 0))}%`;
  if (happyText) happyText.textContent = String(state.happiness || 0);

  const hpBar = document.getElementById("ui-hp-bar");
  hpBar.style.width = `${Math.max(0, Math.min(100, state.hp))}%`;
  hpBar.style.background = state.hp > 50
    ? "linear-gradient(90deg,#a3e635,#10b981)"
    : state.hp > 25
      ? "linear-gradient(90deg,#fbbf24,#f59e0b)"
      : "linear-gradient(90deg,#fb7185,#ef4444)";

  const turnHint = document.getElementById("ui-turn-hint");
  if (turnHint) turnHint.textContent = String(state.monthTotal + 1);

  // 給与・資金繰り（ドック右のミニ表示）
  const finMini = document.getElementById("ui-fin-mini");
  const fStrip = document.getElementById("ui-finance-strip");
  let finHtml = "";
  if (state.role !== "solo" && state.role !== "ceo") {
    finHtml = `月給 ${state.baseSalary}万｜査定 ${state.evalScore}/45`;
  } else {
    const totalRec = state.receivables.reduce((sum, r) => sum + r.amount, 0);
    const fixedOut = state.livingCost + (state.role === "ceo" ? 12 + state.employees * 36 : 6);
    if (state.mgmt.finance >= 50) {
      const nextIn = state.receivables.filter(r => r.turnsLeft === 1).reduce((a, b) => a + b.amount, 0);
      finHtml = `売掛 ${totalRec}万（翌月 ${nextIn}万）｜固定 -${fixedOut}万`;
    } else {
      finHtml = `売掛 ${totalRec}万｜固定 -${fixedOut}万`;
    }
  }
  if (finMini) finMini.textContent = finHtml;
  if (fStrip) fStrip.innerHTML = finHtml;

  // 顔アイコン・盤上コマ
  const face = document.getElementById("ui-face-icon");
  if (face) {
    face.innerHTML = `${playerSvgHtml()}<span class="rank-badge">${state.roleLabel.split("（")[0]}</span>`;
  }
  const inner = document.getElementById("ui-player-inner");
  if (inner) {
    inner.innerHTML = playerSvgHtml();
    inner.classList.add("piece-bounce");
  }
  updatePlayerPiecePos();

  // パートナー枠（盤上常駐なし：HUDは結婚状態のみ）
  const pSlot = document.getElementById("ui-partner-slot");
  const pName = document.getElementById("ui-partner-name");
  const pSkill = document.getElementById("ui-partner-skill");
  const pMeta = (typeof PartnerAlbum !== "undefined") ? PartnerAlbum.getPartnerMeta(state) : null;
  if (pSlot) {
    if (state.married && state.partnerId) {
      pSlot.classList.add("filled");
      pSlot.innerHTML = getCharSvgById(state.partnerId);
      if (pName) pName.textContent = state.partnerName || "配偶者";
    } else if (state.partnerId) {
      pSlot.classList.remove("filled");
      pSlot.innerHTML = "💘<span>交際中</span>";
      if (pName) pName.textContent = state.partnerName || "交際中";
    } else {
      pSlot.classList.remove("filled");
      pSlot.innerHTML = "💖<span>独身</span>";
      if (pName) pName.textContent = "未婚（独身）";
    }
  }
  if (pSkill) {
    if (pMeta && state.married) {
      pSkill.textContent = `内助の功：${pMeta.skillName}`;
      pSkill.title = pMeta.skillDesc || "";
      pSkill.style.display = "block";
    } else if (pMeta && state.partnerId) {
      pSkill.textContent = `結婚後：${pMeta.skillName}`;
      pSkill.title = `${pMeta.skillDesc || ""}（結婚後に発動）`;
      pSkill.style.display = "block";
    } else {
      pSkill.textContent = "";
      pSkill.title = "";
      pSkill.style.display = "none";
    }
  }
  const albumCount = document.getElementById("ui-album-count");
  if (albumCount && typeof PartnerAlbum !== "undefined") {
    albumCount.textContent = `${PartnerAlbum.unlockedCount(state)}/50`;
  }

  renderBoardTrack();

  const guide = document.getElementById("ui-guide");
  const busy = !!(state.isBoardFlipping || state.isEventOpen || state.isPieceMoving || state.isDiceRolling);
  if (guide && !busy) guide.textContent = "サイコロを振って出た目の分だけ進もう！";
  setDiceInteractive(!busy);

  const logBox = document.getElementById("ui-log");
  if (logBox) logBox.innerHTML = "";
}

function addLog(text) {
  state.logs.unshift(text);
}

// ==================== 8. ステータス詳細画面＆明るい5角形レーダー ====================
function showStatusScreen() {
  switchScreen("screen-status");
  drawRadarChart();
  renderSkillBars();
  renderLifeStatus();
}

function renderLifeStatus() {
  const box = document.getElementById("status-life-box");
  if (!box || !state) return;
  if (typeof LifeSystem !== "undefined") LifeSystem.ensureLifeState(state);
  const loan = typeof LifeSystem !== "undefined" ? LifeSystem.totalLoanRemain(state) : 0;
  const loanPay = typeof LifeSystem !== "undefined" ? LifeSystem.totalLoanPayment(state) : 0;
  const certNames = [];
  Object.keys(state.certs.special || {}).forEach(id => {
    const list = (typeof LifeSystem !== "undefined" && LifeSystem.SPECIAL_EDU) ? LifeSystem.SPECIAL_EDU : [];
    const e = list.find(x => x.id === id);
    if (e) certNames.push(e.name);
  });
  if (state.certs.cm2) certNames.push("2級施工管理技士");
  if (state.certs.cm1) certNames.push("1級施工管理技士");
  const pMeta = (typeof PartnerAlbum !== "undefined") ? PartnerAlbum.getPartnerMeta(state) : null;
  let passiveBlock = "";
  if (state.partnerId && pMeta) {
    if (state.married) {
      passiveBlock = `
        <div style="margin-top:8px;padding:10px 12px;border:2px solid #86efac;background:#f0fdf4;border-radius:12px;">
          <div style="font-size:11px;font-weight:900;color:#166534;">内助の功（発動中）</div>
          <div style="font-size:13px;font-weight:900;margin-top:2px;">${pMeta.skillName}</div>
          <div style="font-size:12px;color:#334155;margin-top:2px;line-height:1.45;">${pMeta.skillDesc}</div>
        </div>`;
    } else {
      passiveBlock = `
        <div style="margin-top:8px;padding:10px 12px;border:2px dashed #fdba74;background:#fff7ed;border-radius:12px;">
          <div style="font-size:11px;font-weight:900;color:#c2410c;">内助の功（結婚後に発動）</div>
          <div style="font-size:13px;font-weight:900;margin-top:2px;">${pMeta.skillName}</div>
          <div style="font-size:12px;color:#334155;margin-top:2px;line-height:1.45;">${pMeta.skillDesc}</div>
        </div>`;
    }
  }
  const partnerBlock = state.partnerId
    ? `<div style="display:flex;gap:10px;align-items:center;margin:8px 0;">
        <div style="width:64px;height:72px;border:2px solid #0f172a;border-radius:12px;overflow:hidden;background:#fff;">${getCharSvgById(state.partnerId).replace(/\s*piece-bounce/g, "")}</div>
        <div>
          <div style="font-size:12px;font-weight:800;">${state.married ? "配偶者" : "交際相手"}</div>
          <div style="font-size:14px;font-weight:900;">${state.partnerName || "—"}</div>
          <div style="font-size:11px;color:#64748b;">親密度 ${state.intimacy}/100</div>
        </div>
      </div>${passiveBlock}`
    : `<div style="font-size:12px;color:#64748b;margin:6px 0;">まだパートナーはいません</div>`;
  const living = state.livingCost + (state.assets.drama ? 1 : 0) + (state.careGiving ? 3 : 0) + (state.assets.dog ? 1 : 0) + (state.insurance ? 1 : 0);
  box.innerHTML = `
    <div style="font-size:13px;font-weight:900;margin-bottom:6px;">人生・暮らしステータス</div>
    <div style="font-size:12px;line-height:1.6;">
      幸福度：<b>${state.happiness}</b> ／ 月給：<b>${state.baseSalary}万</b> ／ 生活費：<b>${living}万</b><br>
      保険：<b>${state.insurance ? "加入中（月+1万／急な出費を補償）" : "未加入"}</b><br>
      住まい：${state.assets.house >= 3 ? "マイホーム" : state.assets.houseProgress ? "検討中" : "未入手"} ／
      車：${state.assets.car >= 2 ? "あり" : state.assets.carProgress ? "検討中" : "なし"} ／
      犬：${state.assets.dog ? "あり" : "なし"}<br>
      ローン残高：<b>${loan}万</b>（月々 ${loanPay}万） ／ 子ども：${state.children.length}人<br>
      資格：${certNames.join("、") || "なし"} ／ 施工管理勉強：${state.certs.cmStudy}
      ${state.illnessTurns > 0 ? `<br><span style="color:#e11d48;font-weight:800;">療養中：あと${state.illnessTurns}ターン収入なし</span>` : ""}
    </div>
    ${partnerBlock}
  `;
}

let diceInputLockUntil = 0;
function lockDiceInput(ms) {
  diceInputLockUntil = Date.now() + (ms || 450);
}

function showMainScreen() {
  // 能力画面の「戻る」タップが、再表示されたサイコロに貫通して誤ロールしないようにする
  lockDiceInput(500);
  const diceWrapper = document.getElementById("svgDiceWrapper");
  if (diceWrapper) diceWrapper.classList.remove("dice-rolling");
  const shockwave = document.getElementById("diceShockwave");
  if (shockwave) {
    shockwave.classList.remove("shockwave-active");
    shockwave.style.display = "none";
  }
  const resultBadge = document.getElementById("diceResultBadge");
  if (resultBadge) resultBadge.classList.remove("result-pop");
  switchScreen("screen-main");
  renderAll();
  setDiceInteractive(false);
  setTimeout(() => {
    if (!state) return;
    const busy = !!(state.isBoardFlipping || state.isEventOpen || state.isPieceMoving || state.isDiceRolling);
    setDiceInteractive(!busy && Date.now() >= diceInputLockUntil);
  }, 520);
}

function switchScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function getRank(val) {
  if (val >= 85) return { r: "S", col: "#db2777" };
  if (val >= 70) return { r: "A", col: "#dc2626" };
  if (val >= 55) return { r: "B", col: "#ea580c" };
  if (val >= 40) return { r: "C", col: "#d97706" };
  if (val >= 25) return { r: "D", col: "#2563eb" };
  if (val >= 10) return { r: "E", col: "#059669" };
  return { r: "F", col: "#64748b" };
}

function renderSkillBars() {
  const s = state.skills;
  const craftItems = [
    { name: "手元作業（養生・糊付）", val: s.temoto, locked: false },
    { name: "パテ処理（下地調整）", val: s.putty, locked: s.putty === 0 },
    { name: "平場貼り（壁直線施工）", val: s.flat, locked: s.flat === 0 },
    { name: "入隅・出隅・開口部", val: s.corner, locked: s.corner === 0 },
    { name: "天井貼り・柄合わせ", val: s.ceiling, locked: s.ceiling === 0 },
    { name: "他工種（多能工スキル）", val: s.multi, locked: s.multi === 0 }
  ];

  const cBox = document.getElementById("status-craft-bars");
  const craftTier = (typeof LifeSystem !== "undefined" && LifeSystem.craftTileTier)
    ? LifeSystem.craftTileTier(state) : 0;
  const craftUnlocks = (typeof LifeSystem !== "undefined" && LifeSystem.craftTileUnlockLabels)
    ? LifeSystem.craftTileUnlockLabels(craftTier) : [];
  const unlockLine = craftUnlocks.length
    ? `<div style="font-size:11px;font-weight:800;color:#9a3412;background:#fff7ed;border:1.5px solid #fdba74;border-radius:10px;padding:8px 10px;margin-bottom:8px;line-height:1.45;">技能解放マス：${craftUnlocks.map(n => `「${n}」`).join(" / ")} が盤面に出現</div>`
    : `<div style="font-size:11px;font-weight:700;color:#64748b;margin-bottom:8px;line-height:1.45;">技能が伸びると「特訓」「指名」「匠」マスが盤面に解放される</div>`;
  cBox.innerHTML = unlockLine + craftItems.map(item => {
    if (item.locked) {
      return `<div class="skill-row locked-row"><span class="skill-name">${item.name}</span><span>🔒 親方の抜擢・特訓待ち</span></div>`;
    }
    const rk = getRank(item.val);
    return `
      <div class="skill-row">
        <span class="skill-name">${item.name}</span>
        <div class="skill-bar-wrap"><div class="skill-bar-fill" style="width:${item.val}%;background:${rk.col};"></div></div>
        <span class="skill-rank" style="color:${rk.col};">${rk.r} (${item.val})</span>
      </div>`;
  }).join("");

  const m = state.mgmt;
  const mgmtItems = [
    { name: "営業・発注者コミュ力", val: m.comm, locked: false },
    { name: "段取り・工程管理力", val: m.schedule, locked: m.schedule === 0 && state.role !== "foreman" && state.role !== "cm" },
    { name: "原価管理・積算力", val: m.cost, locked: m.cost === 0 && state.role !== "cm" && state.role !== "solo" && state.role !== "ceo" },
    { name: "財務・キャッシュフロー力", val: m.finance, locked: m.finance === 0 && state.role !== "solo" && state.role !== "ceo" },
    { name: "組織・採用育成力", val: m.org, locked: state.role !== "ceo" }
  ];

  const mBox = document.getElementById("status-career-bars");
  mBox.innerHTML = mgmtItems.map(item => {
    if (item.locked) {
      return `<div class="skill-row locked-row"><span class="skill-name">${item.name}</span><span>🔒 上位キャリア・先行投資で解放</span></div>`;
    }
    const rk = getRank(item.val);
    return `
      <div class="skill-row">
        <span class="skill-name">${item.name}</span>
        <div class="skill-bar-wrap"><div class="skill-bar-fill" style="width:${item.val}%;background:${rk.col};"></div></div>
        <span class="skill-rank" style="color:${rk.col};">${rk.r} (${item.val})</span>
      </div>`;
  }).join("");

  // 経営者専用の社員雇用コントロール
  const extra = document.getElementById("status-mgmt-extra");
  if (state.role === "ceo") {
    const maxEmp = 1 + Math.floor(state.mgmt.org / 20);
    extra.style.display = "block";
    extra.innerHTML = `
      <div style="font-size:13px;font-weight:800;margin-bottom:4px;">法人経営マネジメント（組織力による雇用上限）</div>
      <div style="font-size:12px;margin-bottom:8px;">現在の社員数：<b>${state.employees}名</b> ／ 雇用上限：<b>${maxEmp}名</b>（組織力を上げると上限UP）</div>
      <button class="btn btn-primary btn-sm" onclick="hireEmployee()">社員を1名採用する（月固定費 +36万 / 売上倍率UP）</button>
    `;
  } else {
    extra.style.display = "none";
  }
}

function hireEmployee() {
  const maxEmp = 1 + Math.floor(state.mgmt.org / 20);
  if (state.employees >= maxEmp) {
    alert("現在の組織・採用育成力ではこれ以上社員を増やせません！");
    return;
  }
  state.employees++;
  addLog(`【採用】新しい職人社員を採用！（現在${state.employees}名体制）`);
  renderSkillBars();
}

function drawRadarChart() {
  const canvas = document.getElementById("radarCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const cx = w / 2, cy = h / 2 + 6, radius = 78;
  const scores = calcFiveIndices();
  const labels = [
    `技能 ${scores.skill}`,
    `役割 ${scores.role}`,
    `処遇 ${scores.treat}`,
    `裁量 ${scores.disc}`,
    `続けやすさ ${scores.sust}`
  ];
  const vals = [scores.skill, scores.role, scores.treat, scores.disc, scores.sust];

  // 背景グリッド（明るい背景に映える濃いグレー線）
  for (let level = 1; level <= 5; level++) {
    const r = (radius / 5) * level;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 5 ? "#64748b" : "#cbd5e1";
    ctx.lineWidth = level === 5 ? 1.5 : 1;
    ctx.stroke();
  }

  // 放射線＆ラベル
  ctx.font = "bold 11px sans-serif";
  ctx.fillStyle = "#1e293b";
  ctx.textAlign = "center";
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();

    const lx = cx + Math.cos(angle) * (radius + 22);
    const ly = cy + Math.sin(angle) * (radius + 16) + 4;
    ctx.fillText(labels[i], lx, ly);
  }

  // データポリゴン
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
    const r = (vals[i] / 100) * radius;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(37, 99, 235, 0.28)";
  ctx.fill();
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

// ==================== 9. モーダル＆セーブ機能 ====================
function showEventModal(title, body, choices, albumCtx) {
  state.isEventOpen = true;
  const badge = document.getElementById("modal-type-badge");
  const emoji = document.getElementById("modal-header-emoji");
  const visual = document.getElementById("modal-visual");
  const tag = document.getElementById("modal-tile-tag");
  if (badge) badge.textContent = "キャリア";
  if (emoji) emoji.textContent = "🧭";
  if (tag) tag.textContent = "分岐";
  if (visual) { visual.textContent = "👷"; visual.style.fontSize = "40px"; }
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").textContent = body;
  const box = document.getElementById("modal-choices");
  box.innerHTML = "";
  const marks = ["①", "②", "③", "④"];
  choices.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `<span style="display:inline-block;min-width:1.5em;color:#c47400;">${marks[i] || "・"}</span> ${c.label}`;
    btn.onclick = () => {
      document.getElementById("modal-event").classList.remove("active");
      state.isEventOpen = false;
      c.action();
      if (albumCtx && typeof PartnerAlbum !== "undefined" && PartnerAlbum.unlockSnapForEvent) {
        const shot = PartnerAlbum.unlockSnapForEvent(state, {
          kind: albumCtx.kind || "career",
          fx: albumCtx.fx || { career: true }
        });
        if (shot) showAlbumUnlockToast(shot);
      }
      if (state) {
        generateCards();
        renderAll();
      }
    };
    box.appendChild(btn);
  });
  document.getElementById("modal-event").classList.add("active");
}

function openSaveModal(mode) {
  document.getElementById("save-modal-title").textContent = mode === "save" ? "進行状況をセーブ" : "セーブデータからロード";
  const box = document.getElementById("save-slots");
  box.innerHTML = "";
  for (let slot = 1; slot <= 3; slot++) {
    const raw = localStorage.getItem(`naisou_save_${slot}`);
    const data = raw ? JSON.parse(raw) : null;
    const div = document.createElement("div");
    div.className = "choice-btn";
    div.innerHTML = data
      ? `<b>スロット ${slot}：</b> ${data.state.age}歳${data.state.month}月 / ${data.state.roleLabel}（資金 ${data.state.cash}万）`
      : `<b>スロット ${slot}：</b> （空きデータ）`;
    div.onclick = () => {
      if (mode === "save") {
        localStorage.setItem(`naisou_save_${slot}`, JSON.stringify({ state, initialTemplate }));
        alert(`スロット ${slot} に保存しました！`);
        closeSaveModal();
      } else {
        if (!data) { alert("データがありません"); return; }
        state = data.state;
        initialTemplate = data.initialTemplate;
        closeSaveModal();
        switchScreen("screen-main");
        renderAll();
        startBgm();
      }
    };
    box.appendChild(div);
  }
  document.getElementById("modal-save").classList.add("active");
}

function closeSaveModal() {
  document.getElementById("modal-save").classList.remove("active");
}

function showAlbumUnlockToast(item) {
  if (!item) return;
  let toast = document.getElementById("album-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "album-toast";
    toast.className = "album-toast";
    const app = document.getElementById("app");
    (app || document.body).appendChild(toast);
  }
  toast.innerHTML = `<div class="album-toast-inner">📷 アルバム解放！<br><b>${item.title}</b></div>`;
  toast.classList.add("show");
  clearTimeout(showAlbumUnlockToast._t);
  showAlbumUnlockToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function openAlbumModal() {
  if (!state || typeof PartnerAlbum === "undefined") return;
  PartnerAlbum.ensureAlbumState(state);
  const overlay = document.getElementById("modal-album");
  const grid = document.getElementById("album-grid");
  const count = document.getElementById("album-count-label");
  if (!overlay || !grid) return;
  if (count) count.textContent = `${PartnerAlbum.unlockedCount(state)} / 50`;
  grid.innerHTML = PartnerAlbum.albumCatalog.map(item => {
    const unlocked = PartnerAlbum.hasAlbum(state, item.id);
    if (!unlocked) {
      return `<div class="polaroid locked"><div class="polaroid-photo">?</div><div class="polaroid-cap">No.${item.id}<br><span style="opacity:.75">${item.hint || "未解放"}</span></div></div>`;
    }
    const svg = PartnerAlbum.composeSnapSVG
      ? PartnerAlbum.composeSnapSVG(item, state)
      : PartnerAlbum.renderPolaroidSvg(state, item);
    return `<div class="polaroid">
      <div class="polaroid-photo">${svg}</div>
      <div class="polaroid-cap"><span class="tag">${item.tag || ""}</span> No.${item.id}<br><b>${item.title}</b><br><span style="font-weight:700;color:#475569;">${item.comment || ""}</span></div>
    </div>`;
  }).join("");
  overlay.classList.add("active");
}

function closeAlbumModal() {
  const overlay = document.getElementById("modal-album");
  if (overlay) overlay.classList.remove("active");
}

function initDiceUi() {
  renderDiceFace(1);
  const area = document.getElementById("diceClickArea");
  if (area && !area.dataset.keyBound) {
    area.dataset.keyBound = "1";
    area.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onDiceClick();
      }
    });
  }
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDiceUi);
} else {
  initDiceUi();
}
