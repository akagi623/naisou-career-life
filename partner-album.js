/**
 * パートナー固有パッシブ＆思い出アルバム（SVGレシピ合成・全50枚）
 */
(function (global) {
  "use strict";

const PARTNER_CANDIDATES = {
    worker_girl: {
      gender: "female",
      name: "現場女子・ミサキ",
      skillName: "⚡夫婦で現場タッグ",
      skillDesc: "仕事マスの報酬が常に1.5倍！",
      skillType: "work_bonus"
    },
    heroine_ol: {
      gender: "female",
      name: "丸の内OL・アヤカ",
      skillName: "📈 資産運用の達人",
      skillDesc: "給料日ボーナスが＋20万円増額！",
      skillType: "payday_bonus"
    },
    heroine_nurse: {
      gender: "female",
      name: "白衣のナース・ナナ",
      skillName: "💚 献身ケア回復",
      skillDesc: "毎ターン終了時に体力が＋12自動回復！",
      skillType: "stamina_regen"
    },
    heroine_cute: {
      gender: "female",
      name: "カフェ店員・ユイ",
      skillName: "☕ 癒しの笑顔",
      skillDesc: "毎ターン終了時に体力が＋12自動回復！",
      skillType: "stamina_regen"
    },
    heroine_gyaru: {
      gender: "female",
      name: "現場好きギャル・レナ",
      skillName: "⚡夫婦で現場タッグ",
      skillDesc: "仕事マスの報酬が常に1.5倍！",
      skillType: "work_bonus"
    },
    heroine_cool: {
      gender: "female",
      name: "クールな設計士・サヤ",
      skillName: "📐 完璧な設計図面",
      skillDesc: "技術上昇量が常に＋6ボーナス！",
      skillType: "tech_bonus"
    },
    heroine_sporty: {
      gender: "female",
      name: "スポーツ好き・ミオ",
      skillName: "🛡️ 完全防災プロテクト",
      skillDesc: "ハプニングマスの体力減少を無効化！",
      skillType: "trouble_guard"
    },
    heroine_celebrity: {
      gender: "female",
      name: "芸能関係・ヒカリ",
      skillName: "📈 資産運用の達人",
      skillDesc: "給料日ボーナスが＋20万円増額！",
      skillType: "payday_bonus"
    },
    heroine_nursery: {
      gender: "female",
      name: "保育士・ナナ",
      skillName: "💚 献身ケア回復",
      skillDesc: "毎ターン終了時に体力が＋12自動回復！",
      skillType: "stamina_regen"
    },
    architect_boy: {
      gender: "male",
      name: "一級建築士・ハルト",
      skillName: "📐 完璧な設計図面",
      skillDesc: "技術上昇量が常に＋6ボーナス！",
      skillType: "tech_bonus"
    },
    senior_tobi: {
      gender: "male",
      name: "先輩とび職・レン",
      skillName: "🔥 兄貴の気合いサポート",
      skillDesc: "仕事マスの報酬が常に1.5倍！",
      skillType: "work_bonus"
    },
    rescue_boy: {
      gender: "male",
      name: "レスキュー隊員・ソウタ",
      skillName: "🛡️ 完全防災プロテクト",
      skillDesc: "ハプニングマスの体力減少を無効化！",
      skillType: "trouble_guard"
    },
    cafe_boy: {
      gender: "male",
      name: "カフェオーナー・ユウキ",
      skillName: "☕ 癒やしの特製ラテ",
      skillDesc: "毎ターン終了時に体力が＋12自動回復！",
      skillType: "stamina_regen"
    }
  };

  const FEMALE_PARTNER_POOL = [
    "worker_girl", "heroine_ol", "heroine_nurse", "heroine_cute",
    "heroine_gyaru", "heroine_cool", "heroine_sporty", "heroine_celebrity", "heroine_nursery"
  ];
  const MALE_PARTNER_POOL = [
    "architect_boy", "senior_tobi", "rescue_boy", "cafe_boy"
  ];


  const SNAP_BACKGROUNDS = {
    site_sunset: `
      <defs>
        <linearGradient id="sunsetGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FB923C"/><stop offset="55%" stop-color="#FDBA74"/><stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sunsetGrad)"/>
      <circle cx="320" cy="70" r="34" fill="#FEF08A" opacity="0.9"/>
      <path d="M0 210 L60 90 L110 210 Z" fill="#1E293B" opacity="0.55"/>
      <path d="M90 210 L150 70 L210 210 Z" fill="#334155" opacity="0.5"/>
      <rect x="240" y="120" width="28" height="90" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>
      <polygon points="180,95 360,70 360,88 180,112" fill="#FACC15" stroke="#0F172A" stroke-width="3"/>
      <path d="M0 210 H400 V300 H0 Z" fill="#166534" opacity="0.85"/>
    `,
    site_day: `
      <rect width="400" height="300" fill="#7DD3FC"/>
      <circle cx="340" cy="55" r="30" fill="#FDE047"/>
      <rect x="30" y="120" width="55" height="100" fill="#93C5FD" opacity="0.8"/>
      <rect x="95" y="95" width="70" height="125" fill="#60A5FA" opacity="0.75"/>
      <rect x="300" y="110" width="60" height="110" fill="#93C5FD" opacity="0.8"/>
      <rect x="150" y="130" width="110" height="90" fill="#E2E8F0" stroke="#475569" stroke-width="3"/>
      <rect x="250" y="40" width="14" height="180" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/>
      <polygon points="200,50 340,30 340,46 200,64" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/>
      <path d="M0 220 H400 V300 H0 Z" fill="#4ADE80"/>
    `,
    site_storm: `
      <rect width="400" height="300" fill="#334155"/>
      <path d="M40 40 Q120 20 180 50 Q240 10 320 45" fill="none" stroke="#94A3B8" stroke-width="18" opacity="0.5"/>
      <path d="M0 210 L70 100 L130 210 Z" fill="#0F172A" opacity="0.7"/>
      <rect x="200" y="120" width="120" height="20" fill="#F8FAFC" opacity="0.35" transform="rotate(-8 260 130)"/>
      <path d="M0 210 H400 V300 H0 Z" fill="#14532D"/>
    `,
    hospital: `
      <rect width="400" height="300" fill="#F1F5F9"/>
      <rect x="0" y="0" width="400" height="48" fill="#E2E8F0"/>
      <text x="28" y="32" font-size="18" font-weight="900" fill="#0F172A">病室</text>
      <rect x="40" y="90" width="170" height="110" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <rect x="70" y="120" width="110" height="50" rx="6" fill="#DBEAFE"/>
      <rect x="250" y="100" width="100" height="130" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
      <rect x="0" y="250" width="400" height="50" fill="#E2E8F0"/>
    `,
    chapel: `
      <rect width="400" height="300" fill="#FFF7ED"/>
      <path d="M140 40 L200 8 L260 40 L260 210 L140 210 Z" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="4"/>
      <rect x="185" y="150" width="30" height="60" fill="#FCE7F3" stroke="#F472B6" stroke-width="3"/>
      <circle cx="200" cy="70" r="10" fill="#F472B6"/>
      <path d="M0 210 H400 V300 H0 Z" fill="#FBCFE8"/>
    `,
    cafe: `
      <rect width="400" height="300" fill="#FEF3C7"/>
      <rect x="0" y="200" width="400" height="100" fill="#B45309"/>
      <rect x="40" y="120" width="140" height="80" rx="8" fill="#FFFBEB" stroke="#92400E" stroke-width="3"/>
      <rect x="220" y="110" width="140" height="90" rx="8" fill="#FFFBEB" stroke="#92400E" stroke-width="3"/>
      <circle cx="200" cy="70" r="36" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
    `,
    park: `
      <rect width="400" height="300" fill="#7DD3FC"/>
      <circle cx="70" cy="60" r="28" fill="#FDE047"/>
      <polygon points="60,210 100,100 140,210" fill="#15803D"/>
      <polygon points="250,210 300,80 350,210" fill="#16A34A"/>
      <path d="M0 210 H400 V300 H0 Z" fill="#22C55E"/>
    `,
    home: `
      <rect width="400" height="300" fill="#E0F2FE"/>
      <rect x="120" y="110" width="160" height="110" fill="#FEF3C7" stroke="#0F172A" stroke-width="4"/>
      <polygon points="105,115 200,45 295,115" fill="#F43F5E" stroke="#0F172A" stroke-width="4"/>
      <rect x="175" y="150" width="50" height="70" fill="#92400E" stroke="#0F172A" stroke-width="3"/>
      <path d="M0 220 H400 V300 H0 Z" fill="#4ADE80"/>
    `,
    office: `
      <rect width="400" height="300" fill="#F8FAFC"/>
      <rect x="40" y="80" width="320" height="160" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>
      <rect x="70" y="110" width="120" height="80" fill="#DBEAFE"/>
      <rect x="220" y="120" width="110" height="16" fill="#CBD5E1"/>
      <rect x="220" y="150" width="90" height="16" fill="#E2E8F0"/>
      <path d="M0 240 H400 V300 H0 Z" fill="#E2E8F0"/>
    `,
    onsen: `
      <rect width="400" height="300" fill="#FEF3C7"/>
      <ellipse cx="200" cy="200" rx="140" ry="50" fill="#7DD3FC" opacity="0.7"/>
      <path d="M80 180 Q200 140 320 180" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.5"/>
      <rect x="40" y="60" width="80" height="100" fill="#FDBA74" stroke="#9A3412" stroke-width="3"/>
      <path d="M0 230 H400 V300 H0 Z" fill="#D6D3D1"/>
    `
  };

  const SNAP_PROPS = {
    can_coffee: `<g transform="translate(175,210)"><rect x="0" y="0" width="28" height="36" rx="4" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.5"/><rect x="0" y="8" width="28" height="10" fill="#EF4444"/><text x="14" y="30" text-anchor="middle" font-size="8" font-weight="900">COFFEE</text></g>`,
    hospital_fruit: `<g transform="translate(160,200)"><ellipse cx="20" cy="18" rx="22" ry="14" fill="#FDE68A" stroke="#0F172A" stroke-width="2.5"/><circle cx="8" cy="16" r="7" fill="#F97316"/><circle cx="22" cy="12" r="7" fill="#EF4444"/><circle cx="32" cy="18" r="6" fill="#84CC16"/></g>`,
    tool_belt: `<g transform="translate(150,215)"><rect x="0" y="8" width="70" height="14" rx="4" fill="#78350F" stroke="#0F172A" stroke-width="2.5"/><rect x="10" y="0" width="14" height="22" rx="2" fill="#A16207" stroke="#0F172A" stroke-width="2"/><rect x="40" y="2" width="12" height="20" rx="2" fill="#CA8A04" stroke="#0F172A" stroke-width="2"/></g>`,
    cake: `<g transform="translate(175,205)"><rect x="0" y="16" width="40" height="18" rx="3" fill="#FBCFE8" stroke="#0F172A" stroke-width="2.5"/><rect x="4" y="6" width="32" height="14" rx="3" fill="#FFF7ED" stroke="#0F172A" stroke-width="2"/><circle cx="20" cy="4" r="5" fill="#F43F5E"/></g>`,
    cert: `<g transform="translate(155,195)"><rect x="0" y="0" width="70" height="50" rx="4" fill="#FFFBEB" stroke="#0F172A" stroke-width="2.5"/><text x="35" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#0F172A">合格</text></g>`,
    money_bag: `<g transform="translate(170,195)"><path d="M20 8 C8 8,4 20,8 36 L32 36 C36 20,32 8,20 8 Z" fill="#FACC15" stroke="#0F172A" stroke-width="2.5"/><text x="20" y="30" text-anchor="middle" font-size="12" font-weight="900">¥</text></g>`,
    ring: `<g transform="translate(185,200)"><circle cx="15" cy="15" r="12" fill="none" stroke="#FACC15" stroke-width="5"/><circle cx="15" cy="15" r="12" fill="none" stroke="#0F172A" stroke-width="2"/><polygon points="15,2 19,10 11,10" fill="#7DD3FC" stroke="#0F172A" stroke-width="1.5"/></g>`,
    house_model: `<g transform="translate(165,200)"><rect x="8" y="18" width="40" height="28" fill="#FEF3C7" stroke="#0F172A" stroke-width="2.5"/><polygon points="4,20 28,2 52,20" fill="#F43F5E" stroke="#0F172A" stroke-width="2.5"/></g>`,
    car_red: `<g transform="translate(140,210)"><rect x="10" y="10" width="90" height="28" rx="8" fill="#EF4444" stroke="#0F172A" stroke-width="2.5"/><circle cx="28" cy="40" r="9" fill="#0F172A"/><circle cx="82" cy="40" r="9" fill="#0F172A"/><rect x="55" y="14" width="30" height="12" rx="3" fill="#BAE6FD"/></g>`,
    signboard: `<g transform="translate(155,185)"><rect x="24" y="20" width="8" height="50" fill="#92400E" stroke="#0F172A" stroke-width="2"/><rect x="0" y="0" width="56" height="28" rx="4" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.5"/><text x="28" y="18" text-anchor="middle" font-size="9" font-weight="900">OPEN</text></g>`,
    bentou: `<g transform="translate(170,210)"><rect x="0" y="0" width="48" height="32" rx="4" fill="#F97316" stroke="#0F172A" stroke-width="2.5"/><rect x="6" y="6" width="16" height="10" fill="#4ADE80"/><rect x="26" y="6" width="16" height="10" fill="#FDE68A"/></g>`,
    hanabi: `<g transform="translate(300,40)"><circle cx="0" cy="0" r="4" fill="#FDE047"/><g stroke="#F472B6" stroke-width="3" stroke-linecap="round"><line x1="0" y1="0" x2="0" y2="-28"/><line x1="0" y1="0" x2="24" y2="-16"/><line x1="0" y1="0" x2="24" y2="16"/><line x1="0" y1="0" x2="0" y2="28"/><line x1="0" y1="0" x2="-24" y2="16"/><line x1="0" y1="0" x2="-24" y2="-16"/></g></g>`
  };

  const SNAP_RECIPES = [
  {
    id: 1,
    snapId: 'snap_01',
    title: "初めての現場、親方の背中",
    hint: "初めて青マス（仕事）に止まったとき",
    bg: 'site_sunset',
    actors: [{ charId: 'oyakata', x: 70, y: 55, scale: 0.82, flip: false }, { charId: 'player', x: 210, y: 70, scale: 0.78, flip: true }],
    prop: 'can_coffee',
    comment: "夕焼けの鉄骨を見上げながら、親方が奢ってくれた缶コーヒーの味は一生忘れない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 2,
    snapId: 'snap_02',
    title: "初めての基礎コンクリート打設",
    hint: "青マス：基礎コンクリート打設の現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 140, y: 65, scale: 0.85, flip: false }, { charId: 'oyakata', x: 250, y: 55, scale: 0.80, flip: true }],
    prop: 'tool_belt',
    comment: "バイブレーターの振動と生コンの匂い。職人の一日が始まった。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 3,
    snapId: 'snap_03',
    title: "休憩時間の缶コーヒー乾杯",
    hint: "緑マス（休日／休息）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 110, y: 70, scale: 0.80, flip: false }, { charId: 'oyakata', x: 230, y: 60, scale: 0.80, flip: true }],
    prop: 'can_coffee',
    comment: "仮設の日陰で交わした、少し苦い缶コーヒーの味。",
    tag: '日常',
    trigger: { kind: 'rest', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 4,
    snapId: 'snap_04',
    title: "親方から譲り受けた腰道具",
    hint: "仕事で親方に抜擢されたとき",
    bg: 'site_day',
    actors: [{ charId: 'oyakata', x: 90, y: 55, scale: 0.85, flip: false }, { charId: 'player', x: 230, y: 75, scale: 0.80, flip: true }],
    prop: 'tool_belt',
    comment: "重たい腰袋を受け取った瞬間、肩の力が入った。",
    tag: 'キャリア',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 5,
    snapId: 'snap_05',
    title: "夕焼けの鉄骨フレーム",
    hint: "青マス：夕暮れの突貫仕上げ",
    bg: 'site_sunset',
    actors: [{ charId: 'player', x: 160, y: 70, scale: 0.88, flip: false }],
    prop: null,
    comment: "錆色の空に、鉄骨のシルエットが浮かぶ。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 6,
    snapId: 'snap_06',
    title: "街角での運命的な出会い",
    hint: "黄マス：出会いイベント",
    bg: 'park',
    actors: [{ charId: 'player', x: 90, y: 75, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 70, scale: 0.82, flip: true }],
    prop: null,
    comment: "すれ違った視線が、たぶん人生を変えた。",
    tag: '恋愛',
    trigger: { kind: 'encounter', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 7,
    snapId: 'snap_07',
    title: "週末カフェでドキドキランチ",
    hint: "黄マス：デート（パートナーあり）",
    bg: 'cafe',
    actors: [{ charId: 'player', x: 95, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 220, y: 65, scale: 0.82, flip: true }],
    prop: 'cake',
    comment: "窓際の席。会話より先に、笑顔が追いつく。",
    tag: '恋愛',
    trigger: { kind: 'date', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 8,
    snapId: 'snap_08',
    title: "玉掛け技能講習・一発合格！",
    hint: "黄マス：特別教育",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 150, y: 65, scale: 0.85, flip: false }],
    prop: 'cert',
    comment: "合格のハンコより、親方の「よし」が嬉しかった。",
    tag: '資格',
    trigger: { kind: 'edu', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 9,
    snapId: 'snap_09',
    title: "初めてのボーナス袋に大喜び",
    hint: "黄マス：6月／12月の季節賞与",
    bg: 'home',
    actors: [{ charId: 'player', x: 150, y: 70, scale: 0.85, flip: false }],
    prop: 'money_bag',
    comment: "封筒の厚みが、今月の頑張りを証明してくれた。",
    tag: '資金',
    trigger: { kind: 'payday', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 10,
    snapId: 'snap_10',
    title: "台風直撃！徹夜の養生シート作戦",
    hint: "赤マス：現場トラブル",
    bg: 'site_storm',
    actors: [{ charId: 'player', x: 120, y: 70, scale: 0.82, flip: false }, { charId: 'oyakata', x: 250, y: 55, scale: 0.80, flip: true }],
    prop: null,
    comment: "風に煽られながらも、シートは飛ばさなかった。",
    tag: '試練',
    trigger: { kind: 'trouble', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 11,
    snapId: 'snap_11',
    title: "海辺のドライブデート",
    hint: "黄マス：デート（パートナーあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: 'car_red',
    comment: "潮風とラジオ。助手席の声がよく聞こえた。",
    tag: '恋愛',
    trigger: { kind: 'date', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 12,
    snapId: 'snap_12',
    title: "タワークレーンからの絶景",
    hint: "青マス：高所作業の現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 170, y: 50, scale: 0.85, flip: false }],
    prop: null,
    comment: "街が模型みたいだ。高所の怖さと、誇らしさ。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 13,
    snapId: 'snap_13',
    title: "施工管理技士・合格証書",
    hint: "黄マス：施工管理の勉強／試験合格",
    bg: 'home',
    actors: [{ charId: 'player', x: 150, y: 70, scale: 0.85, flip: false }],
    prop: 'cert',
    comment: "机の上の証書が、夜更かしの答え合わせになった。",
    tag: '資格',
    trigger: { kind: 'cm_study', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 14,
    snapId: 'snap_14',
    title: "星空の下でのプロポーズ",
    hint: "黄マス：プロポーズ（未婚）",
    bg: 'chapel',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 220, y: 65, scale: 0.82, flip: true }],
    prop: 'ring',
    comment: "指輪より先に、声が震えた。",
    tag: '恋愛',
    trigger: { kind: 'propose', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 15,
    snapId: 'snap_15',
    title: "チャペルで誓う永遠の愛",
    hint: "プロポーズ成功で結婚したとき",
    bg: 'chapel',
    actors: [{ charId: 'player', x: 95, y: 65, scale: 0.82, flip: false }, { charId: 'partner', x: 215, y: 60, scale: 0.84, flip: true }],
    prop: 'ring',
    comment: "「はい」の一言で、現場も人生も二人体制になった。",
    tag: '家族',
    trigger: { kind: 'propose', needPartner: true, needMarried: true, needChild: false }
  },
  {
    id: 16,
    snapId: 'snap_16',
    title: "マイホーム着工・地鎮祭の日",
    hint: "黄マス：マイホーム（パートナーあり）",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: 'house_model',
    comment: "更地に立てた白い杭が、未来の住所になった。",
    tag: '建築',
    trigger: { kind: 'house', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 17,
    snapId: 'snap_17',
    title: "赤いオープンカー納車！",
    hint: "黄マス：車の購入（パートナーあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 90, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 210, y: 65, scale: 0.82, flip: true }],
    prop: 'car_red',
    comment: "エンジン音が、休日の合図になった。",
    tag: '資産',
    trigger: { kind: 'car', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 18,
    snapId: 'snap_18',
    title: "かわいい子どもの誕生",
    hint: "家族イベントで子どもが生まれたとき",
    bg: 'home',
    actors: [{ charId: 'player', x: 80, y: 70, scale: 0.78, flip: false }, { charId: 'partner', x: 170, y: 60, scale: 0.80, flip: true }, { charId: 'child', x: 280, y: 95, scale: 0.70, flip: false }],
    prop: null,
    comment: "小さな手を握った瞬間、工期より大切なものが見えた。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 19,
    snapId: 'snap_19',
    title: "家族みんなで公園ピクニック",
    hint: "黄マス：家族イベント（子どもあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 70, y: 70, scale: 0.78, flip: false }, { charId: 'partner', x: 170, y: 65, scale: 0.80, flip: true }, { charId: 'child', x: 280, y: 95, scale: 0.70, flip: false }],
    prop: 'bentou',
    comment: "敷物の上の喧騒が、最高の休日だった。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 20,
    snapId: 'snap_20',
    title: "独立開業の看板を掲げる日",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 150, y: 65, scale: 0.88, flip: false }],
    prop: 'signboard',
    comment: "自分の名前が入った看板。責任の重さが誇らしい。",
    tag: 'キャリア',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 21,
    snapId: 'snap_21',
    title: "高層ビル最上階の棟上げ式",
    hint: "青マス：高層棟上げの突貫現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "高層ビル最上階の棟上げ式。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 22,
    snapId: 'snap_22',
    title: "夏祭りの花火大会デート",
    hint: "黄マス：デート（パートナーあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: 'hanabi',
    comment: "夏祭りの花火大会デート。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '恋愛',
    trigger: { kind: 'date', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 23,
    snapId: 'snap_23',
    title: "親方と行く仕事終わりの銭湯",
    hint: "緑マス（休日／休息）",
    bg: 'onsen',
    actors: [{ charId: 'oyakata', x: 80, y: 55, scale: 0.82, flip: false }, { charId: 'player', x: 230, y: 70, scale: 0.80, flip: true }],
    prop: 'can_coffee',
    comment: "親方と行く仕事終わりの銭湯。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'rest', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 24,
    snapId: 'snap_24',
    title: "新築デザイナーズ住宅の完工",
    hint: "黄マス：マイホーム関連",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'house_model',
    comment: "新築デザイナーズ住宅の完工。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'house', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 25,
    snapId: 'snap_25',
    title: "子どもとお揃いヘルメット",
    hint: "黄マス：家族イベント（子どもあり）",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }, { charId: 'child', x: 300, y: 100, scale: 0.65, flip: false }],
    prop: null,
    comment: "子どもとお揃いヘルメット。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 26,
    snapId: 'snap_26',
    title: "結婚記念日のディナー",
    hint: "黄マス：デート（既婚）",
    bg: 'cafe',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: 'cake',
    comment: "結婚記念日のディナー。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '恋愛',
    trigger: { kind: 'date', needPartner: true, needMarried: true, needChild: false }
  },
  {
    id: 27,
    snapId: 'snap_27',
    title: "商店街アーケード改修",
    hint: "青マス：商店街アーケード改修",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "商店街アーケード改修。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 28,
    snapId: 'snap_28',
    title: "息ぴったりの溶接作業",
    hint: "青マス：溶接作業の現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'tool_belt',
    comment: "息ぴったりの溶接作業。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 29,
    snapId: 'snap_29',
    title: "一級建築士との設計会議",
    hint: "黄マス：特別教育",
    bg: 'office',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'cert',
    comment: "一級建築士との設計会議。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'edu', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 30,
    snapId: 'snap_30',
    title: "レスキュー隊と合同防災訓練",
    hint: "赤マス：トラブル／防災系",
    bg: 'site_storm',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "レスキュー隊と合同防災訓練。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'trouble', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 31,
    snapId: 'snap_31',
    title: "休日のDIYウッドデッキ",
    hint: "黄マス：マイホーム関連",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'house_model',
    comment: "休日のDIYウッドデッキ。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'house', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 32,
    snapId: 'snap_32',
    title: "自社ビル着工式",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'signboard',
    comment: "自社ビル着工式。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 33,
    snapId: 'snap_33',
    title: "家族でマイカー旅行",
    hint: "黄マス：家族イベント（子どもあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }, { charId: 'child', x: 300, y: 100, scale: 0.65, flip: false }],
    prop: 'car_red',
    comment: "家族でマイカー旅行。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 34,
    snapId: 'snap_34',
    title: "秋の紅葉キャンプ",
    hint: "緑マス（休日／休息）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "秋の紅葉キャンプ。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'rest', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 35,
    snapId: 'snap_35',
    title: "小学校の遊具修理",
    hint: "青マス：小学校の遊具修理",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'tool_belt',
    comment: "小学校の遊具修理。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 36,
    snapId: 'snap_36',
    title: "冬のイルミネーションデート",
    hint: "黄マス：デート（パートナーあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: null,
    comment: "冬のイルミネーションデート。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '恋愛',
    trigger: { kind: 'date', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 37,
    snapId: 'snap_37',
    title: "新入社員の指導デビュー",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'cert',
    comment: "新入社員の指導デビュー。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 38,
    snapId: 'snap_38',
    title: "病室の差し入れと笑顔",
    hint: "赤マス：体調不良（パートナーあり）",
    bg: 'hospital',
    actors: [{ charId: 'player', x: 70, y: 95, scale: 0.80, flip: false }, { charId: 'partner', x: 210, y: 80, scale: 0.85, flip: true }],
    prop: 'hospital_fruit',
    comment: "無理をして入院した自分を、怒りながらもお見舞いに来てくれて本当に救われた。",
    tag: '試練',
    trigger: { kind: 'illness', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 39,
    snapId: 'snap_39',
    title: "伝統木造の宮大工修行",
    hint: "黄マス：特別教育",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "伝統木造の宮大工修行。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'edu', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 40,
    snapId: 'snap_40',
    title: "テレビ取材を受けた日",
    hint: "青マス：テレビ取材の現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'signboard',
    comment: "カメラの向こうで、普段どおりに手を動かすのが一番だった。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 41,
    snapId: 'snap_41',
    title: "愛妻弁当でフルパワー",
    hint: "緑マス（休日／休息・パートナーあり）",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: 'bentou',
    comment: "愛妻弁当でフルパワー。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'rest', needPartner: true, needMarried: false, needChild: false }
  },
  {
    id: 42,
    snapId: 'snap_42',
    title: "商業施設グランドオープン",
    hint: "青マス：商業施設の突貫現場",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'signboard',
    comment: "商業施設グランドオープン。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 43,
    snapId: 'snap_43',
    title: "子どもの運動会",
    hint: "黄マス：家族イベント（子どもあり）",
    bg: 'park',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }, { charId: 'child', x: 300, y: 100, scale: 0.65, flip: false }],
    prop: null,
    comment: "子どもの運動会。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 44,
    snapId: 'snap_44',
    title: "温泉旅館で家族旅行",
    hint: "黄マス：旅行（既婚・子どもあり）",
    bg: 'onsen',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 220, y: 65, scale: 0.82, flip: true }, { charId: 'child', x: 300, y: 100, scale: 0.65, flip: false }],
    prop: null,
    comment: "温泉旅館で家族旅行。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'travel', needPartner: true, needMarried: true, needChild: true }
  },
  {
    id: 45,
    snapId: 'snap_45',
    title: "業界誌の表紙",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'cert',
    comment: "業界誌の表紙。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 46,
    snapId: 'snap_46',
    title: "仲良し夫婦の日常",
    hint: "黄マス：家族イベント（既婚）",
    bg: 'home',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }, { charId: 'partner', x: 230, y: 65, scale: 0.82, flip: true }],
    prop: null,
    comment: "仲良し夫婦の日常。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '家族',
    trigger: { kind: 'family', needPartner: true, needMarried: true, needChild: false }
  },
  {
    id: 47,
    snapId: 'snap_47',
    title: "次世代へ受け継ぐ魂",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "次世代へ受け継ぐ魂。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 48,
    snapId: 'snap_48',
    title: "ランドマークタワー完成",
    hint: "青マス：ランドマーク案件の突貫",
    bg: 'site_sunset',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: null,
    comment: "ランドマークタワー完成。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '仕事',
    trigger: { kind: 'work', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 49,
    snapId: 'snap_49',
    title: "名建築の竣工",
    hint: "黄マス：マイホーム関連",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'house_model',
    comment: "名建築の竣工。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'house', needPartner: false, needMarried: false, needChild: false }
  },
  {
    id: 50,
    snapId: 'snap_50',
    title: "建設マスターの称号",
    hint: "キャリア分岐（21／25／30歳）",
    bg: 'site_day',
    actors: [{ charId: 'player', x: 100, y: 70, scale: 0.80, flip: false }],
    prop: 'cert',
    comment: "建設マスターの称号。あの日の空気は、アルバムの中でも色褪せない。",
    tag: '日常',
    trigger: { kind: 'career', needPartner: false, needMarried: false, needChild: false }
  }
  ];

  const albumCatalog = SNAP_RECIPES;

  function partnerPoolForGender(gender) {
    return gender === "female" ? MALE_PARTNER_POOL.slice() : FEMALE_PARTNER_POOL.slice();
  }

  function getPartnerMeta(state) {
    if (!state || !state.partnerId) return null;
    return PARTNER_CANDIDATES[state.partnerId] || null;
  }

  function getPartnerSkillType(state) {
    // 内助の功は結婚後に発動
    if (!state || !state.married) return null;
    const meta = getPartnerMeta(state);
    return meta ? meta.skillType : null;
  }

  function recipeNeedsChild(recipe) {
    if (!recipe) return false;
    if (recipe.trigger && recipe.trigger.needChild) return true;
    return (recipe.actors || []).some(a => a && a.charId === "child");
  }

  function hasChildren(state) {
    return !!(state && Array.isArray(state.children) && state.children.length);
  }

  function sanitizeAlbumUnlocks(state) {
    if (!state || !Array.isArray(state.unlockedAlbumIds)) return;
    if (hasChildren(state)) return;
    state.unlockedAlbumIds = state.unlockedAlbumIds.filter(id => {
      if (id === 1) return true;
      return !recipeNeedsChild(getRecipeById(id));
    });
  }

  function ensureAlbumState(state) {
    if (!state) return;
    if (!Array.isArray(state.unlockedAlbumIds)) state.unlockedAlbumIds = [1];
    if (!state.unlockedAlbumIds.includes(1)) state.unlockedAlbumIds.push(1);
    if (state._firstWorkSnap == null) state._firstWorkSnap = false;
    sanitizeAlbumUnlocks(state);
  }

  function hasAlbum(state, id) {
    ensureAlbumState(state);
    return state.unlockedAlbumIds.indexOf(id) >= 0;
  }

  function getRecipeById(id) {
    return SNAP_RECIPES.find(r => r.id === id) || null;
  }

  function resolveCharacterId(charId, state) {
    if (charId === "player") {
      return (state && state.look && state.look.charId) || (state && state.gender === "female" ? "worker_girl" : "worker_hero");
    }
    if (charId === "partner") {
      return (state && state.partnerId) || (state && state.gender === "female" ? "architect_boy" : "heroine_cute");
    }
    if (charId === "oyakata" || charId === "mentor") return "worker_veteran";
    if (charId === "child") {
      if (hasChildren(state)) return state.children[0];
      return null;
    }
    return charId;
  }

  function getCharacterSVG(charId) {
    const lib = global.CHAR_LIBRARY || {};
    const entry = lib[charId];
    if (!entry || !entry.svg) return "";
    let svg = String(entry.svg);
    svg = svg.replace(/\s*piece-bounce/g, "").replace(/class="\s*"/g, "");
    const m = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/i);
    const inner = m ? m[1] : svg;
    return `<svg viewBox="0 0 200 280" width="200" height="280" xmlns="http://www.w3.org/2000/svg" overflow="visible">${inner}</svg>`;
  }

  function composeSnapSVG(snap, state) {
    if (!snap) return "";
    const bgSvg = SNAP_BACKGROUNDS[snap.bg] || SNAP_BACKGROUNDS.site_day;
    const actorsSvg = (snap.actors || []).map(actor => {
      const resolvedId = resolveCharacterId(actor.charId, state);
      if (!resolvedId) return "";
      const charSvg = getCharacterSVG(resolvedId);
      if (!charSvg) return "";
      const scale = actor.scale || 0.8;
      const scaleX = actor.flip ? -scale : scale;
      const translateX = actor.flip ? (actor.x + 200 * scale) : actor.x;
      const translateY = actor.y || 60;
      return `<g transform="translate(${translateX}, ${translateY}) scale(${scaleX}, ${scale})">${charSvg}</g>`;
    }).join("");
    const propSvg = snap.prop ? (SNAP_PROPS[snap.prop] || "") : "";
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;background:#fff;">
      ${bgSvg}
      ${actorsSvg}
      ${propSvg}
    </svg>`;
  }

  function renderPolaroidSvg(state, item) {
    return composeSnapSVG(item, state);
  }

  // 実際のイベントkind → 解放してよいレシピtrigger.kind
  const EVENT_TO_RECIPE_KINDS = {
    work: ["work"],
    rest: ["rest"],
    hobby: ["rest"],
    pet: ["rest"],
    drama: ["rest"],
    care: ["rest", "family"],
    encounter: ["encounter"],
    date: ["date"],
    propose: ["propose"],
    family: ["family"],
    edu: ["edu"],
    cm_study: ["cm_study", "edu"],
    cm_exam: ["cm_study", "edu"],
    house: ["house"],
    car: ["car"],
    trouble: ["trouble"],
    illness: ["illness"],
    money_trouble: ["trouble"],
    travel: ["travel"],
    career: ["career"],
    payday: ["payday"]
  };

  function recipeMatchesTrigger(recipe, ctx, state) {
    const t = recipe.trigger || {};
    const kind = ctx && ctx.kind;
    // 出来事と連動させるため、kind必須・緩いフォールバック禁止
    if (!kind || !t.kind) return false;
    const allowed = EVENT_TO_RECIPE_KINDS[kind] || [kind];
    if (!allowed.includes(t.kind)) return false;
    if (t.needPartner && !(state && state.partnerId)) return false;
    if (t.needMarried && !(state && state.married)) return false;
    if ((t.needChild || recipeNeedsChild(recipe)) && !hasChildren(state)) return false;
    if (recipe.id === 1 && state && state._firstWorkSnap) return false;
    return true;
  }

  function canUnlockRecipe(recipe, state) {
    if (!recipe) return false;
    const t = recipe.trigger || {};
    if (t.needPartner && !(state && state.partnerId)) return false;
    if (t.needMarried && !(state && state.married)) return false;
    if ((t.needChild || recipeNeedsChild(recipe)) && !hasChildren(state)) return false;
    return true;
  }

  function preferRecipe(candidates, pred) {
    const hit = candidates.filter(pred);
    return hit.length ? hit : candidates;
  }

  function unlockSnapForEvent(state, ctx) {
    ensureAlbumState(state);
    const kind = ctx && ctx.kind;
    if (!kind) return null;
    const fx = (ctx && ctx.fx) || {};
    const justAddedChild = !!(state && state._justAddedChild);
    if (state) state._justAddedChild = false;

    // 初回仕事は必ず No.1
    if (kind === "work" && !state._firstWorkSnap) {
      const first = getRecipeById(1);
      if (first && !hasAlbum(state, 1)) {
        state.unlockedAlbumIds.push(1);
        state._firstWorkSnap = true;
        return first;
      }
      state._firstWorkSnap = true;
    }

    // 選択側で指定された写真を最優先（出来事と写真の不一致を防ぐ）
    const forcedIds = [];
    if (fx.albumId) forcedIds.push(Number(fx.albumId));
    if (Array.isArray(fx.albumIds)) fx.albumIds.forEach(id => forcedIds.push(Number(id)));
    if (state && state._pendingAlbumId) {
      forcedIds.unshift(Number(state._pendingAlbumId));
      state._pendingAlbumId = null;
    }

    if (forcedIds.length) {
      const forced = forcedIds
        .map(id => getRecipeById(id))
        .filter(r => r && !hasAlbum(state, r.id) && canUnlockRecipe(r, state));
      if (!forced.length) return null;
      const picked = forced[0];
      state.unlockedAlbumIds.push(picked.id);
      if (picked.id === 1 || kind === "work") state._firstWorkSnap = true;
      return picked;
    }

    // 仕事は albumId 指定があるときだけ解放（上で処理済み）
    if (kind === "work") return null;

    let candidates = SNAP_RECIPES.filter(r => !hasAlbum(state, r.id) && recipeMatchesTrigger(r, ctx || {}, state));
    if (!justAddedChild) {
      candidates = candidates.filter(r => !recipeNeedsChild(r) || hasChildren(state));
    }

    // マイルストーンは出来事と1:1で優先
    if (justAddedChild) {
      const birth = SNAP_RECIPES.find(r => r.id === 18 && !hasAlbum(state, r.id) && canUnlockRecipe(r, state));
      if (birth) candidates = [birth];
    } else if (fx.marry) {
      candidates = preferRecipe(candidates, r => r.id === 15);
    } else if (fx.takeCm1 || fx.takeCm2) {
      candidates = preferRecipe(candidates, r => r.id === 13);
    } else if (fx.specialEduId) {
      candidates = preferRecipe(candidates, r => r.trigger && r.trigger.kind === "edu");
    } else if (fx.buyCar || fx.carProgress) {
      candidates = preferRecipe(candidates, r => r.id === 17 || (r.trigger && r.trigger.kind === "car"));
    } else if (fx.houseProgress || fx.addLoan) {
      candidates = preferRecipe(candidates, r => r.trigger && r.trigger.kind === "house");
    } else if (kind === "career") {
      candidates = preferRecipe(candidates, r => r.trigger && r.trigger.kind === "career");
    } else if (kind === "encounter") {
      candidates = preferRecipe(candidates, r => r.id === 6);
    } else if (kind === "propose" && !fx.marry) {
      candidates = preferRecipe(candidates, r => r.id === 14);
    } else if (kind === "payday") {
      candidates = preferRecipe(candidates, r => r.id === 9);
    }

    // 該当イベントに紐づく写真がなければ解放しない（無関係フォールバック禁止）
    if (!candidates.length) return null;
    const picked = candidates[Math.floor(Math.random() * Math.min(3, candidates.length))];
    state.unlockedAlbumIds.push(picked.id);
    if (kind === "work" || picked.id === 1) state._firstWorkSnap = true;
    return picked;
  }

  function unlockRandomAlbumPhoto(state, preferredTag) {
    // 互換API：タグだけでは解放しない
    return null;
  }

  function albumTagForEventKind(kind) {
    if (kind === "work") return "仕事";
    if (kind === "encounter" || kind === "date" || kind === "propose") return "恋愛";
    if (kind === "family") return "家族";
    if (kind === "edu" || kind === "cm_study" || kind === "cm_exam") return "資格";
    if (kind === "illness" || kind === "trouble" || kind === "money_trouble") return "試練";
    if (kind === "house") return "建築";
    if (kind === "car") return "資産";
    if (kind === "career") return "キャリア";
    if (kind === "payday") return "資金";
    if (kind === "rest" || kind === "hobby" || kind === "travel" || kind === "pet" || kind === "drama" || kind === "care") return "日常";
    return null;
  }

  function calcWorkReward(state, baseMoney) {
    return getPartnerSkillType(state) === "work_bonus" ? Math.floor(baseMoney * 1.5) : baseMoney;
  }
  function calcPaydayBonus(state, baseBonus) {
    return baseBonus + (getPartnerSkillType(state) === "payday_bonus" ? 20 : 0);
  }
  function calcTroubleStaminaLoss(state, baseLoss) {
    return getPartnerSkillType(state) === "trouble_guard" ? 0 : baseLoss;
  }
  function calcTechGain(state, baseTech) {
    return baseTech + (getPartnerSkillType(state) === "tech_bonus" ? 6 : 0);
  }
  function applyTurnEndPassives(state) {
    if (!state) return null;
    if (getPartnerSkillType(state) === "stamina_regen") {
      const before = state.hp;
      state.hp = Math.min(state.maxHp || 100, state.hp + 12);
      return { type: "stamina_regen", gained: state.hp - before };
    }
    return null;
  }
  function applyPartnerPassivesToFx(state, fx, ctx) {
    if (!fx) return fx;
    const skill = getPartnerSkillType(state);
    if (!skill) return fx;
    const out = Object.assign({}, fx);
    const fromWork = ctx && ctx.fromWork;
    const fromTrouble = ctx && ctx.fromTrouble;
    if (skill === "work_bonus" && fromWork && typeof out.cash === "number" && out.cash > 0) out.cash = calcWorkReward(state, out.cash);
    if (skill === "tech_bonus" && typeof out.craftExp === "number" && out.craftExp > 0) out.craftExp = calcTechGain(state, out.craftExp);
    if (skill === "trouble_guard" && fromTrouble && typeof out.hp === "number" && out.hp < 0) out.hp = calcTroubleStaminaLoss(state, out.hp);
    return out;
  }

  function unlockedCount(state) {
    ensureAlbumState(state);
    return state.unlockedAlbumIds.length;
  }

  global.PartnerAlbum = {
    PARTNER_CANDIDATES,
    FEMALE_PARTNER_POOL,
    MALE_PARTNER_POOL,
    SNAP_BACKGROUNDS,
    SNAP_PROPS,
    SNAP_RECIPES,
    albumCatalog,
    partnerPoolForGender,
    getPartnerMeta,
    getPartnerSkillType,
    ensureAlbumState,
    hasAlbum,
    getRecipeById,
    resolveCharacterId,
    getCharacterSVG,
    composeSnapSVG,
    unlockSnapForEvent,
    unlockRandomAlbumPhoto,
    albumTagForEventKind,
    calcWorkReward,
    calcPaydayBonus,
    calcTroubleStaminaLoss,
    calcTechGain,
    applyTurnEndPassives,
    applyPartnerPassivesToFx,
    renderPolaroidSvg,
    unlockedCount
  };
})(typeof window !== "undefined" ? window : globalThis);
