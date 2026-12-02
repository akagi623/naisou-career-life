/**
 * パートナー固有パッシブ＆思い出アルバム（50枚）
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

  const albumCatalog = [
    { id: 1, title: "見習い初日の安全確認", scene: "site", icon: "👷", tag: "キャリア" },
    { id: 2, title: "初めての基礎コンクリート打設", scene: "site", icon: "🔨", tag: "仕事" },
    { id: 3, title: "休憩時間の缶コーヒー乾杯", scene: "cafe", icon: "☕", tag: "日常" },
    { id: 4, title: "親方から譲り受けた腰道具", scene: "site", icon: "🧰", tag: "キャリア" },
    { id: 5, title: "夕焼けの鉄骨フレーム", scene: "sunset", icon: "🌇", tag: "仕事" },
    { id: 6, title: "街角での運命的な出会い", scene: "park", icon: "💖", tag: "恋愛" },
    { id: 7, title: "週末カフェでドキドキランチ", scene: "cafe", icon: "🍰", tag: "恋愛" },
    { id: 8, title: "玉掛け技能講習・一発合格！", scene: "site", icon: "📘", tag: "資格" },
    { id: 9, title: "初めてのボーナス袋に大喜び", scene: "home", icon: "💴", tag: "資金" },
    { id: 10, title: "台風直撃！徹夜の養生シート作戦", scene: "sunset", icon: "⛈️", tag: "試練" },
    { id: 11, title: "海辺のドライブデート", scene: "park", icon: "🚗", tag: "恋愛" },
    { id: 12, title: "タワークレーン操縦席からの絶景", scene: "site", icon: "🏗️", tag: "仕事" },
    { id: 13, title: "一級施工管理技士・合格証書", scene: "home", icon: "🎓", tag: "資格" },
    { id: 14, title: "星空の下でのプロポーズ", scene: "chapel", icon: "💍", tag: "恋愛" },
    { id: 15, title: "チャペルで誓う永遠の愛", scene: "chapel", icon: "💒", tag: "家族" },
    { id: 16, title: "マイホーム着工・地鎮祭の日", scene: "home", icon: "🏠", tag: "建築" },
    { id: 17, title: "憧れの赤いオープンカー納車！", scene: "park", icon: "🏎️", tag: "資産" },
    { id: 18, title: "かわいい長男誕生の瞬間", scene: "home", icon: "👶", tag: "家族" },
    { id: 19, title: "家族みんなで公園ピクニック", scene: "park", icon: "🧺", tag: "家族" },
    { id: 20, title: "伝説の棟梁・独立開業記念日", scene: "site", icon: "🏆", tag: "キャリア" }
  ];

  const extraAlbumTitles = [
    "高層ビル最上階の棟上げ式", "夏祭りの花火大会デート", "親方と行く仕事終わりの銭湯", "新築デザイナーズ住宅の完工",
    "可愛い長女とのお揃いヘルメット", "結婚記念日のディナー", "商店街アーケード改修プロジェクト", "現場女子と息ぴったりの溶接作業",
    "一級建築士との共同設計会議", "レスキュー隊と合同防災訓練", "休日のDIYウッドデッキ作り", "初めての自社ビル着工式",
    "家族4人でマイカー旅行", "秋の紅葉キャンプ", "地域貢献・小学校の遊具修理", "冬のイルミネーションデート",
    "新入社員の指導デビュー", "伝統木造建築の宮大工修行", "テレビ取材を受けた名物工務店", "愛妻弁当で午後もフルパワー！",
    "大型商業施設のグランドオープン", "子どもの運動会で一等賞！", "温泉旅館でのんびり家族旅行", "業界誌の表紙を飾った日",
    "金婚式まで続く仲良し夫婦", "次世代へ受け継ぐ職人の魂", "街のランドマークタワー完成", "100年残る名建築の竣工",
    "最高峰・建設マスターの称号", "幸せいっぱいの家族集合写真"
  ];

  extraAlbumTitles.forEach((title, i) => {
    const scenes = ["site", "park", "cafe", "home", "sunset", "chapel"];
    const icons = ["🏗️", "💖", "♨️", "🏠", "🎈", "🥂"];
    albumCatalog.push({
      id: 21 + i,
      title,
      scene: scenes[i % scenes.length],
      icon: icons[i % icons.length],
      tag: i % 3 === 0 ? "仕事" : (i % 3 === 1 ? "恋愛" : "家族")
    });
  });

  function partnerPoolForGender(gender) {
    return gender === "female" ? MALE_PARTNER_POOL.slice() : FEMALE_PARTNER_POOL.slice();
  }

  function getPartnerMeta(state) {
    if (!state || !state.partnerId) return null;
    return PARTNER_CANDIDATES[state.partnerId] || null;
  }

  function getPartnerSkillType(state) {
    const meta = getPartnerMeta(state);
    return meta ? meta.skillType : null;
  }

  function ensureAlbumState(state) {
    if (!state) return;
    if (!Array.isArray(state.unlockedAlbumIds)) {
      state.unlockedAlbumIds = [1];
    }
    if (!state.unlockedAlbumIds.includes(1)) state.unlockedAlbumIds.push(1);
  }

  function hasAlbum(state, id) {
    ensureAlbumState(state);
    return state.unlockedAlbumIds.indexOf(id) >= 0;
  }

  function unlockRandomAlbumPhoto(state, preferredTag) {
    ensureAlbumState(state);
    const locked = albumCatalog.filter(a => !hasAlbum(state, a.id));
    if (locked.length === 0) return null;
    const tagged = preferredTag ? locked.filter(a => a.tag === preferredTag) : [];
    const pool = tagged.length > 0 ? tagged : locked;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    state.unlockedAlbumIds.push(picked.id);
    return picked;
  }

  function albumTagForEventKind(kind) {
    if (kind === "work") return "仕事";
    if (kind === "encounter" || kind === "date" || kind === "propose") return "恋愛";
    if (kind === "family") return "家族";
    if (kind === "edu" || kind === "cm_study") return "資格";
    if (kind === "illness" || kind === "trouble" || kind === "money_trouble") return "試練";
    if (kind === "house") return "建築";
    if (kind === "car") return "資産";
    if (kind === "rest" || kind === "hobby" || kind === "travel" || kind === "pet") return "日常";
    return null;
  }

  function calcWorkReward(state, baseMoney) {
    return getPartnerSkillType(state) === "work_bonus"
      ? Math.floor(baseMoney * 1.5)
      : baseMoney;
  }

  function calcPaydayBonus(state, baseBonus) {
    const extra = getPartnerSkillType(state) === "payday_bonus" ? 20 : 0; // 万円単位
    return baseBonus + extra;
  }

  function calcTroubleStaminaLoss(state, baseLoss) {
    return getPartnerSkillType(state) === "trouble_guard" ? 0 : baseLoss;
  }

  function calcTechGain(state, baseTech) {
    const extra = getPartnerSkillType(state) === "tech_bonus" ? 6 : 0;
    return baseTech + extra;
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

  /** 効果オブジェクトにパッシブを適用して返す */
  function applyPartnerPassivesToFx(state, fx, ctx) {
    if (!fx) return fx;
    const skill = getPartnerSkillType(state);
    if (!skill) return fx;
    const out = Object.assign({}, fx);
    const fromWork = ctx && ctx.fromWork;
    const fromTrouble = ctx && ctx.fromTrouble;

    if (skill === "work_bonus" && fromWork && typeof out.cash === "number" && out.cash > 0) {
      out.cash = calcWorkReward(state, out.cash);
    }
    if (skill === "tech_bonus" && typeof out.craftExp === "number" && out.craftExp > 0) {
      out.craftExp = calcTechGain(state, out.craftExp);
    }
    if (skill === "trouble_guard" && fromTrouble && typeof out.hp === "number" && out.hp < 0) {
      out.hp = calcTroubleStaminaLoss(state, out.hp);
    }
    return out;
  }

  function renderPolaroidSvg(state, item) {
    const bgMap = {
      site: `<rect width="120" height="90" fill="#BAE6FD"/><polygon points="0,65 120,65 120,90 0,90" fill="#4ADE80"/><rect x="78" y="20" width="26" height="45" fill="#FACC15"/>`,
      sunset: `<rect width="120" height="90" fill="#FB923C"/><circle cx="92" cy="28" r="14" fill="#FEF08A"/><polygon points="0,65 120,65 120,90 0,90" fill="#1E293B"/>`,
      cafe: `<rect width="120" height="90" fill="#FEF3C7"/><rect x="0" y="62" width="120" height="28" fill="#D97706"/><circle cx="60" cy="38" r="22" fill="#FDE68A"/>`,
      park: `<rect width="120" height="90" fill="#7DD3FC"/><polygon points="0,58 120,58 120,90 0,90" fill="#22C55E"/><polygon points="22,58 34,26 46,58" fill="#15803D"/>`,
      chapel: `<rect width="120" height="90" fill="#FCE7F3"/><polygon points="35,62 60,22 85,62" fill="#FFFFFF" stroke="#F472B6" stroke-width="2"/><rect x="0" y="62" width="120" height="28" fill="#F9A8D4"/>`,
      home: `<rect width="120" height="90" fill="#E0F2FE"/><rect x="34" y="36" width="52" height="34" fill="#FEF3C7"/><polygon points="28,38 60,16 92,38" fill="#F43F5E"/><rect x="0" y="70" width="120" height="20" fill="#4ADE80"/>`
    };
    const heroColor = (state && state.gender === "female") ? "#F472B6" : "#FACC15";
    const pMeta = getPartnerMeta(state);
    const partnerClothColor = (pMeta && pMeta.gender === "male") ? "#0284C7" : "#EC4899";

    return `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;border-radius:8px;overflow:hidden;">
      ${bgMap[item.scene] || bgMap.site}
      <circle cx="46" cy="52" r="11" fill="#FFD5BC" stroke="#1E293B" stroke-width="2"/>
      <path d="M 35 50 C 35 37, 57 37, 57 50 Z" fill="${heroColor}" stroke="#1E293B" stroke-width="2"/>
      <rect x="37" y="63" width="18" height="20" rx="4" fill="#1D4ED8" stroke="#1E293B" stroke-width="2"/>
      <circle cx="74" cy="54" r="10" fill="#FFE8DC" stroke="#1E293B" stroke-width="2"/>
      <rect x="66" y="64" width="16" height="19" rx="4" fill="${partnerClothColor}" stroke="#1E293B" stroke-width="2"/>
      <text x="60" y="24" text-anchor="middle" font-size="16">${item.icon}</text>
    </svg>`;
  }

  function unlockedCount(state) {
    ensureAlbumState(state);
    return state.unlockedAlbumIds.length;
  }

  global.PartnerAlbum = {
    PARTNER_CANDIDATES,
    FEMALE_PARTNER_POOL,
    MALE_PARTNER_POOL,
    albumCatalog,
    partnerPoolForGender,
    getPartnerMeta,
    getPartnerSkillType,
    ensureAlbumState,
    hasAlbum,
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
