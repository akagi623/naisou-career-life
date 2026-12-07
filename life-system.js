/**
 * 人生ゲーム寄りライフイベント／経済／マス抽選
 * （game-main.js から利用）
 */
(function (global) {
  "use strict";

  const HEROINE_POOL = [
    "heroine_cute", "heroine_gyaru", "heroine_cool", "heroine_sporty",
    "heroine_ol", "heroine_celebrity", "heroine_nursery", "heroine_nurse",
    "worker_girl"
  ];
  const MALE_PARTNER_POOL = [
    "architect_boy", "senior_tobi", "rescue_boy", "cafe_boy"
  ];

  function partnerPool(state) {
    if (global.PartnerAlbum && typeof global.PartnerAlbum.partnerPoolForGender === "function") {
      return global.PartnerAlbum.partnerPoolForGender(state.gender || "male");
    }
    return (state.gender === "female") ? MALE_PARTNER_POOL.slice() : HEROINE_POOL.slice();
  }

  const SPECIAL_EDU = [
    { id: "harness", name: "フルハーネス特別教育", salary: 1 },
    { id: "scaffold", name: "足場の組立て等特別教育", salary: 1 },
    { id: "sling", name: "玉掛け技能講習", salary: 2 },
    { id: "organic", name: "有機溶剤作業主任者", salary: 1 },
    { id: "dust", name: "粉じん作業特別教育", salary: 1 }
  ];

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function monthsMarried(state) {
    if (!state.married || state.marriedAtMonth == null) return 0;
    return state.monthTotal - state.marriedAtMonth;
  }

  function totalLoanPayment(state) {
    let sum = 0;
    (state.loans || []).forEach(l => { sum += l.monthly; });
    return sum;
  }

  function totalLoanRemain(state) {
    let sum = 0;
    (state.loans || []).forEach(l => { sum += l.remain; });
    return sum;
  }

  /** 幸福度 */
  function addHappy(state, n) {
    state.happiness = clamp((state.happiness || 20) + n, 0, 100);
  }

  function ensureLifeState(state) {
    if (state.happiness == null) state.happiness = 20;
    if (state.intimacy == null) state.intimacy = 0;
    if (state.married == null) state.married = false;
    if (state.partnerId == null) state.partnerId = null;
    if (state.partnerName == null) state.partnerName = null;
    if (state.marriedAtMonth == null) state.marriedAtMonth = null;
    if (!state.children) state.children = [];
    if (!state.loans) state.loans = [];
    if (!state.assets) {
      state.assets = {
        house: 0, // 0なし 1賃貸アップ 2マイホーム進行 3マイホーム
        houseProgress: 0,
        car: 0, // 0なし 1検討 2購入
        carProgress: 0,
        dog: false,
        drama: false,
        hobby: null
      };
    }
    if (!state.certs) {
      state.certs = {
        special: {}, // id -> true
        cmStudy: 0,
        cm2: false,
        cm1: false
      };
    }
    if (state.illnessTurns == null) state.illnessTurns = 0;
    if (state.careGiving == null) state.careGiving = false;
    if (state.insurance == null) state.insurance = false;
    if (!state.yearSnap || !state.yearStats) resetYearTracking(state, true);
    if (global.PartnerAlbum && typeof global.PartnerAlbum.ensureAlbumState === "function") {
      global.PartnerAlbum.ensureAlbumState(state);
    } else if (!Array.isArray(state.unlockedAlbumIds)) {
      state.unlockedAlbumIds = [1];
    }
  }

  function skillTotals(state) {
    const s = state.skills || {};
    return ["temoto", "putty", "flat", "corner", "ceiling", "multi"]
      .reduce((sum, k) => sum + (Number(s[k]) || 0), 0);
  }

  function resetYearTracking(state, initial) {
    state.yearSnap = {
      age: state.age,
      cash: state.cash,
      hp: state.hp,
      happiness: state.happiness,
      stress: state.stress || 0,
      skillTotal: skillTotals(state),
      roleLabel: state.roleLabel,
      salary: state.baseSalary,
      children: (state.children || []).length,
      married: !!state.married,
      insurance: !!state.insurance
    };
    state.yearStats = {
      income: 0,
      expense: 0,
      bonus: 0,
      gotSummerBonus: false,
      gotWinterBonus: false,
      milestones: [],
      hpMin: state.hp,
      startedAge: state.age
    };
    if (!initial && state.logs) {
      // no-op; caller may log
    }
  }

  function noteYearCash(state, delta) {
    if (!state.yearStats) resetYearTracking(state, true);
    if (delta > 0) state.yearStats.income += delta;
    else if (delta < 0) state.yearStats.expense += -delta;
  }

  function noteYearMilestone(state, text) {
    if (!state.yearStats) resetYearTracking(state, true);
    if (text && state.yearStats.milestones.indexOf(text) < 0) {
      state.yearStats.milestones.push(text);
    }
  }

  function buildYearResult(state) {
    ensureLifeState(state);
    const snap = state.yearSnap || {};
    const stats = state.yearStats || { income: 0, expense: 0, milestones: [] };
    const skillGain = skillTotals(state) - (snap.skillTotal || 0);
    const cashDelta = state.cash - (snap.cash || 0);
    const happyDelta = (state.happiness || 0) - (snap.happiness || 0);
    const hpDelta = state.hp - (snap.hp || 0);
    const yearLabel = `${snap.age || state.age}歳の一年`;
    let comment = "淡々と現場をこなした一年だった。";
    if (cashDelta >= 20 && happyDelta >= 5) comment = "稼ぎも心も充実した、良い一年！";
    else if (cashDelta >= 15) comment = "財布は厚くなった。来年は体も大事に。";
    else if ((stats.hpMin || 100) <= 25 || hpDelta <= -30) comment = "体を削った一年。休息と働き方の見直しを。";
    else if (skillGain >= 40) comment = "技術が大きく伸びた成長の一年！";
    else if (stats.milestones && stats.milestones.length) comment = "人生の節目が詰まった、印象深い一年。";
    else if (cashDelta < -10) comment = "出費がかさんだ一年。保険や節約が効きそう。";

    return {
      yearLabel,
      fromAge: snap.age,
      toAge: state.age,
      income: Math.round(stats.income || 0),
      expense: Math.round(stats.expense || 0),
      bonus: Math.round(stats.bonus || 0),
      net: Math.round(cashDelta),
      skillGain: Math.round(skillGain),
      hpDelta: Math.round(hpDelta),
      happyDelta: Math.round(happyDelta),
      hpMin: Math.round(stats.hpMin != null ? stats.hpMin : state.hp),
      salaryNow: state.baseSalary,
      roleLabel: state.roleLabel,
      milestones: (stats.milestones || []).slice(),
      comment,
      insurance: !!state.insurance
    };
  }

  /** 職人技能に応じて解放される特殊マス段階（1特訓 / 2指名 / 3匠） */
  function craftTileTier(state) {
    const s = (state && state.skills) || {};
    if ((Number(s.ceiling) || 0) > 0) return 3;
    if ((Number(s.flat) || 0) > 0) return 2;
    if ((Number(s.putty) || 0) > 0 || (Number(s.temoto) || 0) >= 40) return 1;
    return 0;
  }

  function craftTileUnlockLabels(tier) {
    const labels = [];
    if (tier >= 1) labels.push("特訓");
    if (tier >= 2) labels.push("指名");
    if (tier >= 3) labels.push("匠");
    return labels;
  }

  function syncCraftTileUnlocks(state) {
    if (!state) return 0;
    ensureLifeState(state);
    const tier = craftTileTier(state);
    const prev = Number(state.craftTileTier) || 0;
    if (tier > prev) {
      if (prev < 1 && tier >= 1) {
        state.logs.unshift("【技能解放】腕が認められ、盤面に『特訓』マスが混ざるようになった！");
        noteYearMilestone(state, "特訓マス解放");
      }
      if (prev < 2 && tier >= 2) {
        state.logs.unshift("【技能解放】一人前の腕で『指名』マスが出現するようになった！");
        noteYearMilestone(state, "指名マス解放");
      }
      if (prev < 3 && tier >= 3) {
        state.logs.unshift("【技能解放】免許皆伝級の腕で『匠』マスが出現するようになった！");
        noteYearMilestone(state, "匠マス解放");
      }
      state.craftTileTier = tier;
      state._pendingBubble = tier >= 3
        ? "匠の仕事が舞い込む…！"
        : tier >= 2
          ? "指名が来るようになった…！"
          : "特訓の機会が増えた…！";
    } else {
      state.craftTileTier = Math.max(prev, tier);
    }
    return state.craftTileTier;
  }

  function replaceTileSlot(bag, tile) {
    // スタート固定マス以外から1つ入れ替え
    const idxs = [];
    for (let i = 1; i < bag.length; i++) {
      if (!bag[i].craftTile) idxs.push(i);
    }
    if (!idxs.length) return false;
    const i = idxs[Math.floor(Math.random() * idxs.length)];
    bag[i] = tile;
    return true;
  }

  /** 青3：黄3：緑4〜5：赤0〜1 程度（サイコロ向けに休息厚め）＋技能解放マス */
  function generateLifeTiles(state) {
    const bag = [];
    for (let i = 0; i < 3; i++) bag.push({ type: "blue", label: "仕事" });
    for (let i = 0; i < 3; i++) bag.push({ type: "yellow", label: "イベント" });
    bag.push({ type: "green", label: "休日" });
    bag.push({ type: "green", label: "休息" });
    bag.push({ type: "green", label: "休日" });
    bag.push({ type: "green", label: "休息" });
    if (Math.random() < 0.55) bag.push({ type: "green", label: "休日" });
    else bag.push({ type: "red", label: "ハプニング" });
    while (bag.length < 12) {
      bag.push(Math.random() < 0.45
        ? { type: "yellow", label: "イベント" }
        : { type: "blue", label: "仕事" });
    }

    const tier = craftTileTier(state);
    if (tier >= 1) replaceTileSlot(bag, { type: "purple", label: "特訓", craftTile: "train" });
    if (tier >= 2) replaceTileSlot(bag, { type: "purple", label: "指名", craftTile: "named" });
    if (tier >= 3) replaceTileSlot(bag, { type: "purple", label: "匠", craftTile: "master" });

    // shuffle
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    bag[0] = { type: "blue", label: "仕事" };
    return bag.slice(0, 12);
  }

  function buildCraftSpecialEvent(state, tile) {
    const key = (tile && tile.craftTile) || (
      tile && tile.label === "指名" ? "named" :
      tile && tile.label === "匠" ? "master" : "train"
    );

    if (key === "named") {
      const themes = [
        { albumId: 27, title: "商店街から指名が来た", body: "「前回の仕上げが良かった」と、また声がかかった。", log: "指名工事を丁寧に仕上げた。", bubble: "また呼ばれた…！" },
        { albumId: 35, title: "学校から修理の指名", body: "子どもの安全がかかっている。腕を見込まれての依頼だ。", log: "指名の遊具修理を終えた。", bubble: "任せてよかった、と言われた" },
        { albumId: 12, title: "高所確認の指名", body: "細かい確認作業を任された。信頼の証だ。", log: "指名の高所確認を終えた。", bubble: "信頼、積み上がってる" }
      ];
      const theme = themes[Math.floor(Math.random() * themes.length)];
      return {
        kind: "work",
        badge: "指名",
        emoji: "⭐",
        title: theme.title,
        body: theme.body + " 腕を活かしてどう進める？",
        visual: "🛠️",
        choices: [
          choice("腕を見せて仕上げる", "技能+ / 評価++ / 幸福+ / 体力-", {
            craftExp: 11, evalScore: 7, happiness: 4, hp: -10, promote: true, albumId: theme.albumId,
            log: theme.log, bubble: theme.bubble
          }),
          choice("安全第一で確実に", "評価+ / 幸福+ / 体力微減（アルバムなし）", {
            craftExp: 6, evalScore: 3, happiness: 2, hp: -5,
            log: "指名だが無理せず確実に進めた。", bubble: "確実さが信頼だ"
          })
        ]
      };
    }

    if (key === "master") {
      const themes = [
        { albumId: 48, title: "匠として呼ばれた大仕事", body: "街の顔になる現場。腕のある職人にだけ回ってくる仕事だ。", log: "匠の大仕事をやり遂げた。", bubble: "これが今の自分だ" },
        { albumId: 42, title: "匠指名のオープン前夜", body: "仕上げの最終盤。ここは経験者にしか頼めない。", log: "匠としてオープンに間に合わせた。", bubble: "間に合わせた…！" },
        { albumId: 21, title: "棟上げを任された匠仕事", body: "最上階の勝負どころ。指名の中でも特別な依頼だ。", log: "匠として棟上げを乗りきった。", bubble: "最高の景色だ" }
      ];
      const theme = themes[Math.floor(Math.random() * themes.length)];
      return {
        kind: "work",
        badge: "匠",
        emoji: "🏅",
        title: theme.title,
        body: theme.body,
        visual: "🏗️",
        choices: [
          choice("匠の仕事として仕上げる", "技能++ / 評価++ / 幸福++ / ストレス↓ / 体力--", {
            craftExp: 14, evalScore: 9, happiness: 7, stress: -8, hp: -12, promote: true, albumId: theme.albumId,
            log: theme.log, bubble: theme.bubble
          }),
          choice("後進にも見せ場を残す", "幸福+ / 評価+ / 体力-（アルバムなし）", {
            craftExp: 7, evalScore: 4, happiness: 5, stress: -4, hp: -6,
            log: "匠仕事を分かち合い、後進にも経験を残した。", bubble: "次の世代だな"
          })
        ]
      };
    }

    // train（特訓）
    return {
      kind: "work",
      badge: "特訓",
      emoji: "🥋",
      title: "自主特訓の時間",
      body: "現場の合間に、苦手な工程を繰り返し練習できる機会ができた。",
      visual: "💪",
      choices: [
        choice("集中して腕を磨く", "技能++ / 体力は控えめで減る", {
          craftExp: 12, hp: -6, happiness: 2, stress: -3, promote: true,
          log: "【特訓】集中練習で技能が大きく伸びた。", bubble: "手に感覚が残る…"
        }),
        choice("基礎を丁寧に反復する", "技能+ / 体力ほぼ温存", {
          craftExp: 8, hp: -3, happiness: 1, stress: -5, promote: true,
          log: "【特訓】基礎反復で着実に腕を上げた。", bubble: "急がず、確かに"
        })
      ]
    };
  }

  /** 毎月の自動収支 */
  function applyMonthlyEconomy(state) {
    ensureLifeState(state);
    const lines = [];
    let income = 0;

    if (state.illnessTurns > 0) {
      lines.push("療養中のため今月の収入なし");
      state.illnessTurns--;
    } else if (state.role === "solo" || state.role === "ceo") {
      // 独立系は既存の売掛ロジック側でも扱うが、最低限の生活感として小額
      income = 0;
    } else {
      income = state.baseSalary;
      let paydayExtra = 0;
      if (global.PartnerAlbum && typeof global.PartnerAlbum.calcPaydayBonus === "function") {
        const boosted = global.PartnerAlbum.calcPaydayBonus(state, 0);
        paydayExtra = boosted;
      }
      state.cash += income + paydayExtra;
      noteYearCash(state, income + paydayExtra);
      lines.push(`月給 +${income}万`);
      if (paydayExtra > 0) {
        lines.push(`内助の功（給料ボーナス）+${paydayExtra}万`);
      }
    }

    let cost = state.livingCost || 14;
    if (state.assets.drama) cost += 1;
    if (state.careGiving) cost += 3;
    if (state.assets.dog) cost += 1;
    if (state.insurance) cost += 1;
    state.cash -= cost;
    noteYearCash(state, -cost);
    lines.push(state.insurance ? `生活費・保険料 -${cost}万` : `生活費 -${cost}万`);

    // ローン返済
    const paidOff = [];
    (state.loans || []).forEach(loan => {
      if (loan.remain <= 0) return;
      const pay = Math.min(loan.monthly, loan.remain);
      state.cash -= pay;
      noteYearCash(state, -pay);
      loan.remain -= pay;
      lines.push(`${loan.name}返済 -${pay}万`);
      if (loan.remain <= 0) paidOff.push(loan);
    });
    state.loans = (state.loans || []).filter(l => l.remain > 0);

    if (state.yearStats) {
      state.yearStats.hpMin = Math.min(state.yearStats.hpMin != null ? state.yearStats.hpMin : state.hp, state.hp);
    }

    return { lines, paidOff, income, cost };
  }

  function applyEffect(state, fx, ctx) {
    if (!fx) return;
    ensureLifeState(state);
    let effect = fx;
    if (global.PartnerAlbum && typeof global.PartnerAlbum.applyPartnerPassivesToFx === "function") {
      effect = global.PartnerAlbum.applyPartnerPassivesToFx(state, fx, ctx || {});
    }
    if (effect.cash) {
      let cashDelta = effect.cash;
      if (cashDelta < 0 && state.insurance && effect.insurable !== false) {
        const covered = Math.floor((-cashDelta) * 0.5);
        if (covered > 0) {
          cashDelta += covered; // 損失を半減
          state.logs.unshift(`【保険】急な出費のうち ${covered}万を補償`);
        }
      }
      state.cash += cashDelta;
      noteYearCash(state, cashDelta);
      if (cashDelta > 0 && (effect.albumId === 9 || fx.seasonBonus || fx.bonusPay)) {
        state.yearStats.bonus = (state.yearStats.bonus || 0) + cashDelta;
      }
    }
    if (effect.hp) {
      state.hp = clamp(state.hp + effect.hp, 0, state.maxHp);
      if (state.yearStats) {
        state.yearStats.hpMin = Math.min(state.yearStats.hpMin != null ? state.yearStats.hpMin : state.hp, state.hp);
      }
    }
    if (effect.happiness) addHappy(state, effect.happiness);
    if (effect.intimacy) state.intimacy = clamp(state.intimacy + effect.intimacy, 0, 100);
    if (effect.salary) state.baseSalary += effect.salary;
    if (effect.livingCost) state.livingCost += effect.livingCost;
    if (effect.stress) state.stress = clamp(state.stress + effect.stress, 0, 100);
    if (effect.evalScore) state.evalScore += effect.evalScore;
    if (effect.affection) state.affection += effect.affection;
    if (effect.illnessTurns) state.illnessTurns = Math.max(state.illnessTurns, effect.illnessTurns);
    if (effect.careGiving === true) state.careGiving = true;
    if (effect.careGiving === false) state.careGiving = false;
    if (effect.drama === true) state.assets.drama = true;
    if (effect.drama === false) state.assets.drama = false;
    if (effect.dog === true) state.assets.dog = true;
    if (effect.cmStudy) state.certs.cmStudy += effect.cmStudy;
    if (effect.log) state.logs.unshift(effect.log);
    if (effect.bubble) state._pendingBubble = effect.bubble;

    if (typeof gainCraftExp === "function" && effect.craftExp) gainCraftExp(effect.craftExp);
    if (typeof tryPromoteCraftSkill === "function" && fx.promote) tryPromoteCraftSkill(!!fx.promoteBonus);
    syncCraftTileUnlocks(state);

    if (fx.mgmt) {
      Object.keys(fx.mgmt).forEach(k => {
        state.mgmt[k] = Math.min(100, (state.mgmt[k] || 0) + fx.mgmt[k]);
      });
    }

    if (fx.specialEduId) {
      const edu = SPECIAL_EDU.find(e => e.id === fx.specialEduId);
      if (edu && !state.certs.special[edu.id]) {
        state.certs.special[edu.id] = true;
        state.baseSalary += edu.salary;
        addHappy(state, 3);
        state.logs.unshift(`【特別教育】${edu.name}を修了！月給+${edu.salary}万`);
        state._pendingCelebrate = {
          title: `${edu.name} 修了！`,
          body: `特別教育に合格しました。おめでとう！月給が +${edu.salary}万 上がります。`
        };
      }
    }

    if (fx.takeCm2 && state.certs.cmStudy >= 3 && !state.certs.cm2) {
      state.certs.cm2 = true;
      state.baseSalary += 5;
      addHappy(state, 8);
      state.logs.unshift("【合格】2級施工管理技士を取得！月給+5万");
      state._pendingCelebrate = {
        title: "2級施工管理技士 合格！",
        body: "国家資格に合格しました。おめでとう！月給が +5万 上がります。"
      };
    }
    if (fx.takeCm1 && state.certs.cm2 && state.certs.cmStudy >= 6 && !state.certs.cm1) {
      state.certs.cm1 = true;
      state.baseSalary += 8;
      addHappy(state, 12);
      state.logs.unshift("【合格】1級施工管理技士を取得！月給+8万");
      if (state.role === "cm") state.baseSalary += 3;
      state._pendingCelebrate = {
        title: "1級施工管理技士 合格！",
        body: state.role === "cm"
          ? "最難関クラスの合格、おめでとう！月給が大幅アップ（+8万、施工管理なら追加あり）します。"
          : "最難関クラスの合格、おめでとう！月給が +8万 上がります。"
      };
    }

    if (fx.setPartnerId) {
      state.partnerId = fx.setPartnerId;
      state.partnerName = fx.partnerName || "パートナー";
    }
    if (fx.buyInsurance && !state.insurance) {
      state.insurance = true;
      noteYearMilestone(state, "保険に加入");
    }
    if (fx.marry && state.partnerId && !state.married) {
      state.married = true;
      state.marriedAtMonth = state.monthTotal;
      state.livingCost += 6;
      addHappy(state, 15);
      state.logs.unshift("【結婚】プロポーズ成功！二人の新生活が始まった（生活費+6万）");
      noteYearMilestone(state, "結婚");
    }
    const shouldAddChild = !!fx.addChild ||
      (!!fx.rollChild && state.children.length < 2 && Math.random() < 0.45);
    if (shouldAddChild && state.children.length < 2) {
      const cid = Math.random() < 0.5 ? "child_boy" : "child_girl";
      state.children.push(cid);
      state.livingCost += 4;
      addHappy(state, 12);
      state.logs.unshift("【家族】子どもが生まれた！生活費+4万／幸福度アップ");
      state._justAddedChild = true;
      noteYearMilestone(state, "子ども誕生");
    }
    if (fx.takeCm2) noteYearMilestone(state, "2級施工管理取得");
    if (fx.takeCm1) noteYearMilestone(state, "1級施工管理取得");
    if (fx.specialEduId) noteYearMilestone(state, "特別教育を修了");

    if (fx.addLoan) {
      state.loans.push({
        id: fx.addLoan.id,
        name: fx.addLoan.name,
        remain: fx.addLoan.total,
        monthly: fx.addLoan.monthly
      });
    }
    if (fx.houseProgress) {
      state.assets.houseProgress += fx.houseProgress;
      if (state.assets.house < 1) state.assets.house = 1;
      if (state.assets.houseProgress >= 2 && state.assets.house < 3) {
        // ready to buy via choice usually
      }
    }
    if (fx.buyHouse) {
      state.assets.house = 3;
      state.assets.houseProgress = 3;
      addHappy(state, 18);
      state.livingCost += 2;
    }
    if (fx.carProgress) {
      state.assets.carProgress += fx.carProgress;
      if (state.assets.car < 1) state.assets.car = 1;
    }
    if (fx.buyCar) {
      state.assets.car = 2;
      state.assets.carProgress = 2;
      addHappy(state, 10);
      state.livingCost += 2;
    }
  }

  function choice(label, tip, fx) {
    return { label, tip, fx };
  }

  function buildWorkEvent(state) {
    const hard = Math.random() < 0.35;
    // 仕事内容とアルバム写真を一致させる（抽選でテーマ決定）
    const themes = hard
      ? [
          { albumId: 21, title: "高層の棟上げが迫っている！", body: "最上階の工程が詰まっている。完工を死守するか？", log: "棟上げを乗り切り評価アップ！", bubble: "最上階、やり切った…！" },
          { albumId: 42, title: "商業施設のオープン前夜", body: "グランドオープンに間に合わせる突貫工事だ。", log: "オープンに間に合わせた！", bubble: "間に合った…！" },
          { albumId: 48, title: "ランドマーク案件の追い込み", body: "街の顔になる現場。ここで落とすわけにはいかない。", log: "ランドマーク現場を完工！", bubble: "これが自分の仕事だ" },
          { albumId: 5, title: "夕暮れまでの突貫仕上げ", body: "日没までに鉄骨周りの仕上げを終わらせたい。", log: "夕焼けの中で仕上げを終えた。", bubble: "間に合った…！" }
        ]
      : [
          { albumId: 2, title: "基礎コンクリートの打設", body: "バイブレーターと生コンの一日。丁寧に仕上げる？", log: "打設を丁寧に終えた。", bubble: "今日もクレームなし！" },
          { albumId: 28, title: "溶接作業の一日", body: "息を合わせて火花を散らす。丁寧に仕上げる？", log: "溶接を丁寧に仕上げた。", bubble: "いい火だ" },
          { albumId: 27, title: "商店街アーケードの改修", body: "通行人に気を配りながらの改修作業。", log: "アーケード改修を丁寧に終えた。", bubble: "街が少し綺麗に" },
          { albumId: 35, title: "小学校の遊具修理", body: "子どもの手が触れる場所。雑にはできない。", log: "遊具修理を丁寧に終えた。", bubble: "安全第一だ" },
          { albumId: 12, title: "高所からの墨出し・確認", body: "タワークレーン下の高所作業。丁寧に確認する？", log: "高所の確認作業を終えた。", bubble: "景色は良いが緊張する" },
          { albumId: 40, title: "テレビ取材が現場に来た！", body: "地元番組が工事風景を撮りに来た。丁寧に仕上げつつ取材に応える？", log: "テレビ取材を受けながら現場を仕上げた。", bubble: "カメラが気になる…！" }
        ];
    const theme = themes[Math.floor(Math.random() * themes.length)];
    return {
      kind: "work",
      badge: "仕事",
      emoji: "🏗️",
      title: theme.title,
      body: theme.body,
      visual: "🔨",
      choices: [
        choice(hard ? "気合いで完工を死守する" : "丁寧に仕上げる", hard ? "技能++ / 評価++ / 体力--" : "技能+ / 評価+ / 体力-", {
          craftExp: hard ? 14 : 9,
          evalScore: hard ? 8 : 4,
          hp: hard ? -14 : -11,
          promote: true,
          happiness: hard ? 2 : 1,
          cash: hard ? 2 : 0,
          albumId: theme.albumId,
          log: theme.log,
          bubble: theme.bubble
        }),
        choice("安全第一で無理しない", "体力温存 / 評価は控えめ（アルバムなし）", {
          craftExp: 5,
          evalScore: 2,
          hp: -4,
          happiness: 1,
          // 安全策は「いまの現場写真」と結びにくいので解放しない
          log: "無理せず安全に進めた。",
          bubble: "怪我なく帰れたのが一番だ。"
        })
      ]
    };
  }

  function buildRestEvent(state) {
    return {
      kind: "rest",
      badge: "休日",
      emoji: "♨️",
      title: "オフの一日",
      body: "どう過ごす？",
      visual: "😴",
      choices: [
        choice("しっかり眠って回復", "体力++ / 幸福+", {
          hp: 28, happiness: 3, stress: -12,
          log: "休息で体力回復！", bubble: "体が軽い…！"
        }),
        choice("ちょっと遠出して気分転換", "幸福++ / 資金-2", {
          hp: 12, happiness: 6, cash: -2, stress: -8,
          log: "小旅行気分でリフレッシュ。", bubble: "いい風だな。"
        })
      ]
    };
  }

  function buildHappenEvent(state) {
    // 夏場の赤マス：猛暑ダウン（大きめの体力削り）
    if ((state.month === 7 || state.month === 8) && Math.random() < 0.5) {
      const insured = !!state.insurance;
      return {
        kind: "illness",
        badge: "猛暑",
        emoji: "🥵",
        title: "猛暑の現場でダウン…！",
        body: insured
          ? "熱中症気味で倒れたが、保険で診察費が少し楽になった。"
          : "炎天下の作業で熱中症寸前。無理は禁物だ。",
        visual: "☀️",
        choices: [
          choice("すぐに休んで手当を受ける", insured ? "体力-- / 資金-1（保険あり）" : "体力--- / 資金-3", {
            hp: insured ? -18 : -28,
            cash: insured ? -1 : -3,
            stress: 8,
            happiness: -4,
            insurable: false,
            log: "【猛暑】熱中症寸前で大きく体力を削った…",
            bubble: "頭がくらくらする…"
          }),
          choice("水分だけ取ってその日は切り上げる", "体力-- / 評価-", {
            hp: -14,
            evalScore: -2,
            stress: 5,
            insurable: false,
            log: "猛暑で早上がり。評価は少し下がった。",
            bubble: "今日は撤退だ"
          })
        ]
      };
    }

    const roll = Math.random();
    if (roll < 0.28) {
      const turns = 1 + Math.floor(Math.random() * 3);
      const insured = !!state.insurance;
      return {
        kind: "illness",
        badge: "ハプニング",
        emoji: "🤒",
        title: "体調を崩してしまった…",
        body: insured
          ? `医者から安静を指示された（${turns}ターン収入ゼロ）。保険で負担が軽い。`
          : `医者から「しばらく安静に」と言われた（${turns}ターン収入ゼロ）。`,
        visual: "🏥",
        choices: [
          choice("素直に療養する", `収入0×${turns} / 体力回復`, {
            illnessTurns: turns, hp: insured ? 20 : 15, happiness: -4, stress: -5,
            log: `【療養】${turns}ヶ月ほど収入が止まる…`, bubble: "無理は禁物だな…"
          }),
          choice("無理して現場に出る", "収入は維持だが体力・幸福ダウン", {
            hp: -20, happiness: -8, stress: 15,
            log: "無理して働いたが体にきた…", bubble: "腰が…！"
          })
        ]
      };
    }
    if (roll < 0.52) {
      return {
        kind: "trouble",
        badge: "ハプニング",
        emoji: "⚡",
        title: "現場トラブル発生！",
        body: "資材遅延と工程の食い違い。どう対応する？",
        visual: "⚠️",
        choices: [
          choice("段取りを組み直して死守", "技能+ / 体力-- / 評価+", {
            craftExp: 10, hp: -16, evalScore: 6, stress: 8, happiness: 1,
            log: "トラブルを段取りで乗り切った。", bubble: "なんとか納めた…！"
          }),
          choice("日程をずらして安全優先", "資金-3 / 体力+", {
            cash: -3, hp: 5, happiness: -1, insurable: false,
            log: "無理せず工程を調整した。", bubble: "安全が一番。"
          })
        ]
      };
    }

    // 急な出費系を個別イベントに分割
    const expenses = [
      {
        title: "冷蔵庫が壊れた！",
        body: "突然の故障。買い替えか修理か…",
        emoji: "🧊",
        pay: 6, nego: 3,
        logPay: "家電の買い替えで出費…",
        logNego: "修理でしのいだが出費は痛い。"
      },
      {
        title: "交通違反の反則金",
        body: "現場帰りのついでの寄り道が裏目に。",
        emoji: "🚓",
        pay: 4, nego: 2,
        logPay: "反則金を支払った…",
        logNego: "分割払いでなんとか凌いだ。"
      },
      {
        title: "冠婚葬祭のご祝儀・香典",
        body: "付き合いのある現場仲間の慶弔が重なった。",
        emoji: "封筒",
        pay: 5, nego: 2,
        logPay: "慶弔費がかさんだ。",
        logNego: "最小限の金額で参列した。"
      },
      {
        title: "愛用の工具が折れた",
        body: "替えを急遽調達しないと明日の工程が止まる。",
        emoji: "🔧",
        pay: 3, nego: 1,
        logPay: "工具を買い直した。",
        logNego: "中古でつなぎを調達した。"
      },
      {
        title: "実家から急な援助の相談",
        body: "親の医療費の一部を頼みたい、との連絡。",
        emoji: "📞",
        pay: 7, nego: 3,
        logPay: "実家へ援助を送った。",
        logNego: "できる範囲だけ援助した。"
      }
    ];
    const ex = expenses[Math.floor(Math.random() * expenses.length)];
    const insNote = state.insurance ? "（保険で半額補償の可能性）" : "";
    return {
      kind: "money_trouble",
      badge: "急な出費",
      emoji: "💸",
      title: ex.title,
      body: ex.body + insNote,
      visual: ex.emoji === "封筒" ? "✉️" : ex.emoji,
      choices: [
        choice("払う", `資金-${ex.pay} / ストレス+`, {
          cash: -ex.pay, stress: 6, happiness: -3, insurable: true,
          log: ex.logPay, bubble: "痛い出費だ…"
        }),
        choice("抑えめに対応する", `資金-${ex.nego} / 幸福-`, {
          cash: -ex.nego, happiness: -1, insurable: true,
          log: ex.logNego, bubble: "今月は節約だ。"
        })
      ]
    };
  }

  function buildSeasonBonusEvent(state) {
    const monthly = Math.max(1, Number(state.baseSalary) || 20);
    const bonus = monthly * 2;
    const season = state.month === 6 ? "夏の賞与" : "冬の賞与";
    return {
      kind: "payday",
      badge: "季節賞与",
      emoji: "🎁",
      title: `${season}が入った！`,
      body: `季節のボーナスとして、月給（${monthly}万）の2ヶ月分が上乗せされる。`,
      visual: "💰",
      choices: [
        choice("受け取る", `資金+${bonus}万 / 幸福+`, {
          cash: bonus, albumId: 9, seasonBonus: true, bonusPay: true, happiness: 5,
          log: `【${season}】+${bonus}万！`, bubble: "ボーナスだ…！"
        })
      ]
    };
  }

  function buildLifeEvent(state) {
    ensureLifeState(state);

    // 6月・12月：季節賞与を優先的に出す（各シーズン1回）
    if (state.yearStats) {
      if (state.month === 6 && !state.yearStats.gotSummerBonus && Math.random() < 0.75) {
        state.yearStats.gotSummerBonus = true;
        return buildSeasonBonusEvent(state);
      }
      if (state.month === 12 && !state.yearStats.gotWinterBonus && Math.random() < 0.75) {
        state.yearStats.gotWinterBonus = true;
        return buildSeasonBonusEvent(state);
      }
    }

    const pool = [];

    // 恋愛
    if (!state.married) {
      pool.push("encounter");
      if (state.partnerId && state.intimacy >= 15) pool.push("date", "date");
      if (state.partnerId && state.intimacy >= 45) pool.push("propose", "propose");
    } else if (monthsMarried(state) >= 3) {
      pool.push("family_event");
      if (state.children.length < 2 && Math.random() < 0.55) pool.push("family_event");
    }

    // 家・車
    pool.push("house", "car");
    if (state.assets.houseProgress >= 1) pool.push("house");
    if (state.assets.carProgress >= 1) pool.push("car");

    // 資格
    pool.push("edu", "edu");
    // 1級まで取得済みなら施工管理の勉強イベントは出さない
    if (!state.certs.cm1 && (state.role === "cm" || state.role === "foreman" || state.certs.cmStudy > 0)) {
      pool.push("cm_study", "cm_study");
    }

    // 保険（未加入時のみ）
    if (!state.insurance) pool.push("insurance");

    // その他
    pool.push("pet", "travel", "hobby", "drama", "care");

    // 賞与は 6月・12月の季節賞与のみ（黄マス抽選では出さない）

    const key = pick(pool);
    return lifeEventByKey(state, key);
  }

  function lifeEventByKey(state, key) {
    if (key === "encounter") {
      const pool = partnerPool(state).filter(h => h !== state.look?.charId && h !== state.partnerId);
      const id = pick(pool.length ? pool : partnerPool(state));
      const meta = (global.CHAR_META && global.CHAR_META[id]) || {};
      const paMeta = (global.PartnerAlbum && global.PartnerAlbum.PARTNER_CANDIDATES[id]) || null;
      const profiles = {
        heroine_cute: {
          name: "カフェ店員・ユイ",
          title: "常連カフェでユイと話が弾む",
          body: "いつものカフェ。カウンターのユイが「今日もお疲れ様です」と笑ってくれた。どうする？",
          soft: "閉店後に軽く食事へ誘う",
          chat: "おすすめメニューの話で盛り上がる"
        },
        heroine_gyaru: {
          name: "現場好きギャル・レナ",
          title: "近くの現場でレナと再会",
          body: "別現場の搬入でバッタリ。ヘルメット姿のレナが手を振ってきた。どうする？",
          soft: "仕事終わりにご飯へ誘う",
          chat: "現場あるあるで盛り上がる"
        },
        heroine_cool: {
          name: "クールな設計士・サヤ",
          title: "図面打合せでサヤと顔を合わせる",
          body: "元請けの会議室。設計のサヤが図面の修正点を淡々と説明してくれた。どうする？",
          soft: "打合せ後に近くの店で食事を提案する",
          chat: "納まりの話を真剣に続ける"
        },
        heroine_sporty: {
          name: "スポーツ好き・ミオ",
          title: "ジム／公園でミオとすれ違う",
          body: "ランニング帰りのミオが「ちょうど良かった！」と声をかけてきた。どうする？",
          soft: "ストレッチ後に軽食へ誘う",
          chat: "トレーニングの話で意気投合する"
        },
        heroine_ol: {
          name: "丸の内OL・アヤカ",
          title: "取引先ビルでアヤカと遭遇",
          body: "提出物の受け渡しで受付へ。アヤカが「また会いましたね」と名刺を差し出した。どうする？",
          soft: "仕事帰りにランチか夕食を誘う",
          chat: "仕事の近況を丁寧に聞く"
        },
        heroine_celebrity: {
          name: "芸能関係・ヒカリ",
          title: "ロケ／撮影関係の現場でヒカリと会う",
          body: "内装の養生中、ロケハンに来たヒカリが興味深そうに現場を見ていた。どうする？",
          soft: "撮影の合間に食事へ誘う",
          chat: "セットの作り込みについて話す"
        },
        heroine_nursery: {
          name: "保育士・ナナ",
          title: "保育園の改修打合せでナナと会う",
          body: "壁紙の色味確認で訪問すると、保育士のナナが子どもたちと一緒に出迎えてくれた。どうする？",
          soft: "仕事終わりに近くでお茶・食事を誘う",
          chat: "子どもが安心できる内装の話をする"
        },
        heroine_nurse: {
          name: "白衣のナース・ナナ",
          title: "健康診断／病院でナナと会う",
          body: "定期健診の待ち合い。担当のナナが「職人さん、腰は大丈夫？」と声をかけてきた。どうする？",
          soft: "健診後に近くの定食屋へ誘う",
          chat: "体のケアや仕事の話をする"
        },
        worker_girl: {
          name: "現場女子・ミサキ",
          title: "同じ現場でミサキと休憩が重なる",
          body: "昼休み。仮設の休憩所でミサキが缶コーヒーを手渡してくれた。どうする？",
          soft: "今日のあとでご飯に誘う",
          chat: "今日の工程の話で盛り上がる"
        },
        architect_boy: {
          name: "一級建築士・ハルト",
          title: "図面打合せでハルトと顔を合わせる",
          body: "設計事務所のハルトが、納まりの改善案を真剣な眼差しで説明してくれた。どうする？",
          soft: "打合せ後にカフェへ誘う",
          chat: "設計と施工の話で深掘りする"
        },
        senior_tobi: {
          name: "先輩とび職・レン",
          title: "別現場で先輩とびのレンと再会",
          body: "搬入待ちのあいだ、レンが「お前もやっと一人前だな」と肩を叩いてきた。どうする？",
          soft: "仕事終わりにご飯へ誘う",
          chat: "高所作業あるあるで盛り上がる"
        },
        rescue_boy: {
          name: "レスキュー隊員・ソウタ",
          title: "防災訓練でソウタとペアになる",
          body: "合同防災訓練。レスキューのソウタが「一緒にやりましょう」と笑って手を差し出した。どうする？",
          soft: "訓練後に軽食へ誘う",
          chat: "安全対策の話を続ける"
        },
        cafe_boy: {
          name: "カフェオーナー・ユウキ",
          title: "常連カフェでユウキと話が弾む",
          body: "いつもの席。オーナーのユウキが「今日の特製ラテ、サービスです」と差し出してきた。どうする？",
          soft: "閉店後に少し残って話す",
          chat: "おすすめの淹れ方を聞く"
        }
      };
      const p = profiles[id] || {
        name: (paMeta && paMeta.name) || meta.displayName || "素敵な人",
        title: "新しい出会い",
        body: "印象に残る人と話す機会があった。どうする？",
        soft: "食事に誘ってみる",
        chat: "仕事や趣味の話で盛り上げる"
      };
      const name = (paMeta && paMeta.name) || p.name;
      return {
        kind: "encounter",
        badge: "出会い",
        emoji: "💖",
        title: p.title,
        body: p.body,
        visual: id,
        choices: [
          choice(p.soft, "親密度++ / 資金-2", {
            setPartnerId: id, partnerName: name, intimacy: 18, cash: -2, happiness: 5,
            log: `【出会い】${name}と距離が縮まった！`, bubble: `${name.split("・").pop()}、いい人だな…`
          }),
          choice(p.chat, "親密度+ / 技能+", {
            setPartnerId: id, partnerName: name, intimacy: 10, craftExp: 4, happiness: 3,
            log: `【出会い】${name}と話が弾んだ。`, bubble: "また会いたいな"
          }),
          choice("今日は挨拶だけで切り上げる", "変化なし", {
            happiness: 1, log: "いい出会いだったが深入りはしなかった。", bubble: "またの機会だな"
          })
        ]
      };
    }

    if (key === "date" && state.partnerId) {
      const name = state.partnerName || "パートナー";
      return {
        kind: "date",
        badge: "デート",
        emoji: "🎀",
        title: `${name}と休日デート`,
        body: "どう過ごす？",
        visual: state.partnerId,
        choices: [
          choice("奮発して良い店へ", "親密度++ / 資金-4 / 幸福++", {
            intimacy: 14, cash: -4, happiness: 8,
            log: `【デート】${name}との時間が最高だった！`, bubble: "もっと一緒にいたい"
          }),
          choice("公園でまったり", "親密度+ / 資金-1 / 幸福+", {
            intimacy: 8, cash: -1, happiness: 5, hp: 5,
            log: `【デート】のんびり過ごして親密度アップ。`, bubble: "穏やかな一日だ"
          })
        ]
      };
    }

    if (key === "propose" && state.partnerId && !state.married) {
      const name = state.partnerName || "パートナー";
      const ok = state.intimacy >= 50;
      return {
        kind: "propose",
        badge: "プロポーズ",
        emoji: "💍",
        title: "決断のとき…プロポーズ！",
        body: ok
          ? `${name}との関係は十分深まっている。指輪を渡す？`
          : `まだ親密度が足りないかも（現在${state.intimacy}）。それでも？`,
        visual: state.partnerId,
        choices: ok ? [
          choice("指輪を渡してプロポーズ！", "結婚 / 生活費+ / 幸福+++", {
            marry: true, cash: -8, happiness: 5,
            bubble: `${name}と結婚だ…！`
          }),
          choice("もう少し二人の時間を大切に", "親密度+", {
            intimacy: 5, happiness: 2,
            log: "プロポーズは温存した。", bubble: "焦らなくていい"
          })
        ] : [
          choice("勢いでプロポーズする", "失敗しやすい…", {
            intimacy: -5, happiness: -6, cash: -3,
            log: "【失敗】まだ早かった…気まずい空気に。", bubble: "やり直したい…"
          }),
          choice("タイミングを待つ", "安全策", {
            intimacy: 3, log: "もう少し関係を深めることにした。", bubble: "焦るな自分"
          })
        ]
      };
    }

    if (key === "family_event" && state.married) {
      const canHaveChild = state.children.length < 2;
      return {
        kind: "family",
        badge: "イベント",
        emoji: "🏠",
        title: "家族の話題が持ち上がった",
        body: "ふとした会話から、将来の話になる。",
        visual: state.partnerId || "👨‍👩‍👧",
        choices: [
          choice(
            "真剣に将来を語り合う",
            canHaveChild ? "幸福+ / ときどき子ども誕生" : "幸福+",
            {
              happiness: 6,
              // 選択時に抽選（生成時点で確定させない）
              rollChild: canHaveChild,
              bubble: canHaveChild ? "家族の話、大事だな。" : "これからも二人で…"
            }
          ),
          choice("今は二人の時間を楽しむ", "幸福+", {
            happiness: 4, intimacy: 4,
            log: "夫婦の時間を大切にした。", bubble: "二人で十分幸せだ"
          })
        ]
      };
    }

    if (key === "house") {
      const prog = state.assets.houseProgress || 0;
      if (prog < 1) {
        return {
          kind: "house",
          badge: "イベント",
          emoji: "🏡",
          title: "住まいの内見に行ってみた",
          body: "気になる物件がある。どうする？",
          visual: "🔑",
          choices: [
            choice("内見を重ねて検討する", "マイホーム進行+", {
              houseProgress: 1, cash: -1, happiness: 3,
              log: "住まいの内見を始めた。", bubble: "いい家あったな…"
            }),
            choice("今は様子見", "変化なし", {
              happiness: 1, log: "住まいはまだ先送り。", bubble: "焦らなくていい"
            })
          ]
        };
      }
      if (state.assets.house < 3) {
        return {
          kind: "house",
          badge: "イベント",
          emoji: "🏠",
          title: "マイホーム購入の決断",
          body: "頭金とローンで手が届きそう。買う？",
          visual: "🏗️",
          choices: [
            choice("ローンでマイホームを購入！", "幸福+++ / 月々返済", {
              buyHouse: true, cash: -12,
              addLoan: { id: "house", name: "住宅ローン", total: 48, monthly: 3 },
              log: "【購入】マイホームをローンで手に入れた！", bubble: "自分の家だ…！"
            }),
            choice("もう少し貯めてから", "進行キープ", {
              houseProgress: 1, happiness: 1,
              log: "購入はもう少し先に。", bubble: "焦らず貯金だ"
            })
          ]
        };
      }
      return {
        kind: "house",
        badge: "イベント",
        emoji: "🛋️",
        title: "マイホームでのんびり",
        body: "家具を揃えたり、庭いじりしたり。",
        visual: "🏡",
        choices: [
          choice("模様替えを楽しむ", "幸福+ / 資金-2", {
            cash: -2, happiness: 5, log: "家時間が充実！", bubble: "いい部屋だ"
          }),
          choice("ただ休む", "体力+", { hp: 10, happiness: 2, log: "家でゆっくりした。", bubble: "最高の休日" })
        ]
      };
    }

    if (key === "car") {
      if ((state.assets.carProgress || 0) < 1) {
        return {
          kind: "car",
          badge: "イベント",
          emoji: "🚗",
          title: "中古車ショップをのぞいた",
          body: "通勤や現場回りが楽になりそう。",
          visual: "🔑",
          choices: [
            choice("車の検討を始める", "購入進行+", {
              carProgress: 1, happiness: 2,
              log: "クルマ購入を検討開始。", bubble: "あったら便利だな"
            }),
            choice("今は見送り", "", { happiness: 0, log: "車はまだ買わない。", bubble: "電車でもいいか" })
          ]
        };
      }
      if (state.assets.car < 2) {
        return {
          kind: "car",
          badge: "イベント",
          emoji: "🚙",
          title: "車をローンで買う？",
          body: "月々の支払いと相談だ。",
          visual: "🚗",
          choices: [
            choice("ローンで購入！", "幸福++ / 月々返済", {
              buyCar: true, cash: -5,
              addLoan: { id: "car", name: "自動車ローン", total: 18, monthly: 2 },
              log: "【購入】車をローンでゲット！", bubble: "ドライブしたい！"
            }),
            choice("もう少し考える", "", {
              carProgress: 1, log: "車の購入は保留。", bubble: "もう少し見積もりだな"
            })
          ]
        };
      }
      return {
        kind: "car",
        badge: "イベント",
        emoji: "🛣️",
        title: "ドライブ日和",
        body: "どこへ行く？",
        visual: "🚗",
        choices: [
          choice("遠出する", "幸福+ / 資金-2 / 体力+", {
            cash: -2, happiness: 5, hp: 6, log: "ドライブで気分転換！", bubble: "いい風だ"
          }),
          choice("洗車して愛でる", "幸福+", { happiness: 3, log: "愛車を磨いた。", bubble: "ピカピカだ" })
        ]
      };
    }

    if (key === "edu") {
      const left = SPECIAL_EDU.filter(e => !state.certs.special[e.id]);
      if (!left.length) {
        return {
          kind: "edu",
          badge: "イベント",
          emoji: "📘",
          title: "技能の復習講習",
          body: "取れる特別教育は一通り終えた。復習する？",
          visual: "🎓",
          choices: [
            choice("復習して安全意識UP", "評価+ / 体力-", {
              evalScore: 3, hp: -4, happiness: 2, craftExp: 5,
              log: "安全講習の復習をした。", bubble: "基本が大事だ"
            }),
            choice("今日はパス", "", { happiness: 0, log: "講習はスキップした。", bubble: "現場優先かな" })
          ]
        };
      }
      const edu = pick(left);
      return {
        kind: "edu",
        badge: "特別教育",
        emoji: "🎓",
        title: `${edu.name}の案内が来た`,
        body: `受講すると月給+${edu.salary}万。土日が潰れるが？`,
        visual: "📘",
        choices: [
          choice("受講する！", `月給+${edu.salary}万 / 資金-2 / 体力-`, {
            specialEduId: edu.id, cash: -2, hp: -8,
            bubble: "資格は武器だ！"
          }),
          choice("今は見送る", "", { log: "特別教育は見送り。", bubble: "タイミングを見てから" })
        ]
      };
    }

    if (key === "cm_study") {
      // 1級取得後は勉強イベント自体を別イベントへ逃がす
      if (state.certs.cm1) return buildRestEvent(state);
      const study = state.certs.cmStudy || 0;
      if (!state.certs.cm2 && study >= 3) {
        return {
          kind: "cm_exam",
          badge: "試験",
          emoji: "📝",
          title: "2級施工管理技士の受験チャンス！",
          body: "勉強の積み重ねが実を結ぶか？",
          visual: "🎓",
          choices: [
            choice("受験する！", "合格で月給+5万", {
              takeCm2: true, cash: -3, hp: -6, happiness: 2,
              bubble: "2級、取れたぞ！"
            }),
            choice("もう少し準備する", "勉強+1", {
              cmStudy: 1, cash: -1, log: "受験は延期して勉強継続。", bubble: "確実に取ろう"
            })
          ]
        };
      }
      if (state.certs.cm2 && !state.certs.cm1 && study >= 6) {
        return {
          kind: "cm_exam",
          badge: "試験",
          emoji: "📝",
          title: "1級施工管理技士の受験チャンス！",
          body: "難関だが、取れば給与が大きく跳ねる。",
          visual: "🏆",
          choices: [
            choice("勝負で受験！", "合格で月給大幅UP", {
              takeCm1: true, cash: -5, hp: -10,
              bubble: "1級だ…！世界が変わった"
            }),
            choice("準備不足なので延期", "勉強+", {
              cmStudy: 1, log: "1級受験は温存。", bubble: "もう一押しだ"
            })
          ]
        };
      }
      return {
        kind: "cm_study",
        badge: "勉強",
        emoji: "📚",
        title: "施工管理の勉強会／通信講座",
        body: `累計勉強カウント：${study}（2級目安3／1級目安6）`,
        visual: "📖",
        choices: [
          choice("ガッツリ勉強する", "勉強+2 / 体力- / 資金-1", {
            cmStudy: 2, hp: -10, cash: -1, happiness: 1,
            log: "施工管理の勉強を進めた。", bubble: "条文が頭に入ってきた"
          }),
          choice("軽めにテキストを読む", "勉強+1", {
            cmStudy: 1, hp: -4,
            log: "少しだけ勉強した。", bubble: "コツコツが正義"
          })
        ]
      };
    }

    if (key === "insurance" && !state.insurance) {
      return {
        kind: "insurance",
        badge: "保険",
        emoji: "🛡️",
        title: "保険の勧誘が来た",
        body: "月+1万の保険料で、急な出費の半分を補償してくれるプラン。入る？",
        visual: "📄",
        choices: [
          choice("加入する", "初期-3万 / 以降毎月+1万 / 出費補償", {
            cash: -3, buyInsurance: true, happiness: 2, insurable: false,
            log: "【保険】加入した。急な出費に備えられる。", bubble: "安心料だな"
          }),
          choice("今は見送る", "", {
            log: "保険は見送り。", bubble: "もう少し考えてから"
          })
        ]
      };
    }

    if (key === "bonus") {
      // 互換用：通常は季節賞与（6月・12月）のみ。ここへ来たら単一選択肢で処理
      return buildSeasonBonusEvent(state);
    }

    if (key === "pet" && !state.assets.dog) {
      return {
        kind: "pet",
        badge: "イベント",
        emoji: "🐕",
        title: "保護犬の譲渡会を見つけた",
        body: "飼うと毎月の世話代がかかるが、幸福度は上がりやすい。",
        visual: "🐶",
        choices: [
          choice("迎える！", "幸福++ / 生活費+1/月", {
            dog: true, cash: -3, happiness: 10, livingCost: 1,
            log: "【家族】犬を迎えた！", bubble: "ワン！最高だ"
          }),
          choice("今は我慢", "", { happiness: 1, log: "ペットは見送り。", bubble: "いつか飼いたい" })
        ]
      };
    }
    if (key === "pet" && state.assets.dog) {
      return {
        kind: "pet",
        badge: "イベント",
        emoji: "🐕",
        title: "愛犬との時間",
        body: "散歩？それとも病院？",
        visual: "🐾",
        choices: [
          choice("長く散歩する", "幸福+ / 体力+", {
            happiness: 4, hp: 6, log: "犬と散歩してリフレッシュ。", bubble: "いい運動だ"
          }),
          choice("健診に連れていく", "資金-2 / 安心", {
            cash: -2, happiness: 3, log: "愛犬の健診へ。", bubble: "元気でいてくれ"
          })
        ]
      };
    }

    if (key === "travel") {
      return {
        kind: "travel",
        badge: "イベント",
        emoji: "✈️",
        title: "旅行のチラシが目に入った",
        body: "思い切って行く？",
        visual: "🧳",
        choices: [
          choice("国内旅行へ！", "幸福++ / 資金-6 / 体力+", {
            cash: -6, happiness: 10, hp: 12, stress: -10,
            log: "旅行で英気を養った！", bubble: "旅はいいな"
          }),
          choice("近場の温泉だけ", "幸福+ / 資金-3", {
            cash: -3, happiness: 5, hp: 15,
            log: "温泉でほぐれた。", bubble: "肩が軽い"
          }),
          choice("家で安静", "体力+", { hp: 8, happiness: 1, log: "旅行は我慢。", bubble: "節約旅だ" })
        ]
      };
    }

    if (key === "hobby") {
      return {
        kind: "hobby",
        badge: "イベント",
        emoji: "🎸",
        title: "新しい趣味を始める？",
        body: "週末の過ごし方が変わりそう。",
        visual: "🎨",
        choices: [
          choice("始める（道具を買う）", "幸福+ / 資金-3", {
            cash: -3, happiness: 6, stress: -6,
            log: "新しい趣味を始めた！", bubble: "楽しい！"
          }),
          choice("無料の範囲で楽しむ", "幸福+", {
            happiness: 3, log: "お金をかけず趣味時間。", bubble: "散歩も趣味だ"
          })
        ]
      };
    }

    if (key === "drama" && !state.assets.drama) {
      return {
        kind: "drama",
        badge: "イベント",
        emoji: "📺",
        title: "海外ドラマにハマりそう…",
        body: "サブスクで毎月+1万かかるが、幸福度はじわっと上がる。",
        visual: "🎬",
        choices: [
          choice("ハマる！（月+1万）", "継続課金 / 幸福+", {
            drama: true, happiness: 4,
            log: "【趣味】海外ドラマ沼に突入（生活費+1万/月）", bubble: "次の話が気になる…"
          }),
          choice("見ない", "", { log: "サブスクは契約しなかった。", bubble: "寝る時間が大事" })
        ]
      };
    }
    if (key === "drama") {
      return {
        kind: "drama",
        badge: "イベント",
        emoji: "📺",
        title: "今夜もドラマが気になる",
        body: "見ると眠いが幸福。",
        visual: "🍿",
        choices: [
          choice("一気見する", "幸福+ / 体力-", {
            happiness: 3, hp: -4, log: "ドラマで夜ふかし。", bubble: "あと1話だけ…"
          }),
          choice("解約して寝る", "月の+1万を解除", {
            drama: false, happiness: -1, hp: 8,
            log: "ドラマサブスクを解約した。", bubble: "睡眠優先！"
          })
        ]
      };
    }

    if (key === "care") {
      if (!state.careGiving) {
        return {
          kind: "care",
          badge: "イベント",
          emoji: "🧓",
          title: "実家から連絡…親のサポートが必要そう",
          body: "仕送りや帰省の負担が増えるかも。",
          visual: "📞",
          choices: [
            choice("介護・仕送りを引き受ける", "生活費+3/月 / 幸福は複雑", {
              careGiving: true, happiness: 2, stress: 5,
              log: "【家族】親のサポートを始めた（生活費+3万/月）", bubble: "家族だもんな"
            }),
            choice("今は金銭だけ少し助ける", "資金-4", {
              cash: -4, happiness: 1,
              log: "仕送りを一度だけ送った。", bubble: "できる範囲で"
            })
          ]
        };
      }
      return {
        kind: "care",
        badge: "イベント",
        emoji: "🧓",
        title: "実家への帰省",
        body: "顔を見せると安心される。",
        visual: "🚄",
        choices: [
          choice("帰省する", "資金-3 / 幸福+", {
            cash: -3, happiness: 4, stress: -3,
            log: "実家へ帰省して親を安心させた。", bubble: "元気そうでよかった"
          }),
          choice("電話で済ませる", "ストレス微増", {
            stress: 2, happiness: 1, log: "電話で近況報告。", bubble: "また行くよ"
          })
        ]
      };
    }

    // fallback
    return buildRestEvent(state);
  }

  function pickEventForTile(state, tile) {
    ensureLifeState(state);
    if (!tile) return buildWorkEvent(state);
    if (tile.type === "purple" || tile.craftTile) return buildCraftSpecialEvent(state, tile);
    if (tile.type === "blue") return buildWorkEvent(state);
    if (tile.type === "green") return buildRestEvent(state);
    if (tile.type === "red") return buildHappenEvent(state);
    return buildLifeEvent(state);
  }

  function endingSummary(state) {
    ensureLifeState(state);
    const family = state.married
      ? `配偶者あり${state.children.length ? `・子ども${state.children.length}人` : ""}`
      : "独身";
    const assets = [
      state.assets.house >= 3 ? "マイホーム" : null,
      state.assets.car >= 2 ? "愛車" : null,
      state.assets.dog ? "愛犬" : null
    ].filter(Boolean).join("／") || "特になし";
    const certs = [
      ...Object.keys(state.certs.special || {}).map(id => {
        const e = SPECIAL_EDU.find(x => x.id === id);
        return e ? e.name : id;
      }),
      state.certs.cm2 ? "2級施工管理技士" : null,
      state.certs.cm1 ? "1級施工管理技士" : null
    ].filter(Boolean).join("、") || "なし";

    let rank = "C";
    if (state.happiness >= 85) rank = "S";
    else if (state.happiness >= 70) rank = "A";
    else if (state.happiness >= 55) rank = "B";
    else if (state.happiness >= 40) rank = "C";
    else if (state.happiness >= 25) rank = "D";
    else rank = "E";

    return {
      rank,
      text:
        `幸福度：${state.happiness}/100（ランク ${rank}）\n` +
        `最終立場：${state.roleLabel}\n` +
        `現預金：${state.cash}万円／月給：${state.baseSalary}万\n` +
        `家族：${family}\n` +
        `資産：${assets}\n` +
        `資格：${certs}`
    };
  }

  global.LifeSystem = {
    SPECIAL_EDU,
    ensureLifeState,
    generateLifeTiles,
    craftTileTier,
    craftTileUnlockLabels,
    syncCraftTileUnlocks,
    applyMonthlyEconomy,
    applyEffect,
    pickEventForTile,
    endingSummary,
    totalLoanPayment,
    totalLoanRemain,
    addHappy,
    monthsMarried,
    resetYearTracking,
    buildYearResult,
    noteYearMilestone,
    noteYearCash
  };
})(typeof window !== "undefined" ? window : globalThis);
