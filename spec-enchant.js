/* =========================================================
 * spec-enchant.js — Spec Enchant Độc Lập Theo Từng Cần
 * - Dòng 1: Đá Enchant thường (P12)
 * - Dòng 2: Đá Spec Enchant (CHỈ CÂU MỚI RƠI, KHÔNG BÁN)
 * - Enchant khóa riêng theo từng cây cần (rodEnchants[rodId])
 * ========================================================= */
(() => {
  if (window.__SPEC_ENCHANT_LOADED__) return;
  window.__SPEC_ENCHANT_LOADED__ = true;

  const SAVE_KEY = "game_moi_spec_enchant_v1";

  // Dòng Enchant thường (Slot 1) — chỉ áp dụng cho đúng cây cần đang cầm
  const SLOT1_POOL = [
    { id: "s1_gold", name: "Thần Tài", desc: "+25% vàng bán cá", goldPct: 25, luckPct: 0, mutPct: 0, bossPct: 0, cdPct: 0, weight: 26, color: "#facc15" },
    { id: "s1_luck", name: "May Mắn", desc: "+12% May mắn", goldPct: 0, luckPct: 12, mutPct: 0, bossPct: 0, cdPct: 0, weight: 22, color: "#38bdf8" },
    { id: "s1_boss", name: "Săn Quái", desc: "+15% sát thương Boss", goldPct: 0, luckPct: 0, mutPct: 0, bossPct: 15, cdPct: 0, weight: 20, color: "#f87171" },
    { id: "s1_cd", name: "Chớp Nhoáng", desc: "-15% hồi chiêu kỹ năng", goldPct: 0, luckPct: 0, mutPct: 0, bossPct: 0, cdPct: 15, weight: 20, color: "#4ade80" },
    { id: "s1_mut", name: "Hào Quang", desc: "+6% tỉ lệ Đột biến", goldPct: 0, luckPct: 0, mutPct: 6, bossPct: 0, cdPct: 0, weight: 12, color: "#c084fc" }
  ];

  // Dòng Spec Enchant (Slot 2) — CHỈ rơi khi câu, xịn hơn hẳn dòng 1
  const SLOT2_SPEC_POOL = [
    { id: "sp_gold", name: "Đế Vương Kim", desc: "+55% vàng bán cá", goldPct: 55, luckPct: 0, mutPct: 0, bossPct: 0, cdPct: 0, weight: 24, color: "#fbbf24" },
    { id: "sp_luck", name: "Thiên Nhãn", desc: "+30% May mắn", goldPct: 0, luckPct: 30, mutPct: 0, bossPct: 0, cdPct: 0, weight: 22, color: "#38bdf8" },
    { id: "sp_boss", name: "Diệt Thủy Quái", desc: "+40% sát thương Boss", goldPct: 0, luckPct: 0, mutPct: 0, bossPct: 40, cdPct: 0, weight: 18, color: "#fb7185" },
    { id: "sp_cd", name: "Thời Không", desc: "-35% hồi chiêu kỹ năng", goldPct: 0, luckPct: 0, mutPct: 0, bossPct: 0, cdPct: 35, weight: 18, color: "#34d399" },
    { id: "sp_mut", name: "Hỗn Nguyên", desc: "+14% tỉ lệ Đột biến", goldPct: 0, luckPct: 0, mutPct: 14, bossPct: 0, cdPct: 0, weight: 12, color: "#d8b4fe" },
    { id: "sp_god", name: "Thần Quang (Siêu Hiếm)", desc: "+40% Vàng • +25% May mắn • +10% Đột biến", goldPct: 40, luckPct: 25, mutPct: 10, bossPct: 20, cdPct: 15, weight: 6, color: "#f472b6" }
  ];

  let data = {
    specStones: 0,
    totalSpecFound: 0,
    rodEnchants: {} // { [rodId]: { slot1: id|null, slot2: id|null } }
  };

  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw) data = Object.assign({}, data, raw);
  } catch (_) {}

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function pickWeighted(list) {
    const sum = list.reduce((a, b) => a + b.weight, 0);
    let r = Math.random() * sum;
    for (const item of list) {
      r -= item.weight;
      if (r <= 0) return item;
    }
    return list[0];
  }

  function getCurrentRod() {
    if (window.P13 && typeof window.P13.getEquippedRod === "function") {
      return window.P13.getEquippedRod() || { id: "none", name: "Cần mặc định" };
    }
    return { id: "none", name: "Cần mặc định" };
  }

  function ensureRod(rodId) {
    if (!data.rodEnchants[rodId]) {
      data.rodEnchants[rodId] = { slot1: null, slot2: null };
    }
    return data.rodEnchants[rodId];
  }

  function getActiveEnchants(rodId) {
    const id = rodId || getCurrentRod().id;
    const entry = data.rodEnchants[id] || {};
    const s1 = SLOT1_POOL.find((x) => x.id === entry.slot1) || null;
    const s2 = SLOT2_SPEC_POOL.find((x) => x.id === entry.slot2) || null;
    return { slot1: s1, slot2: s2, rodId: id };
  }

  function getActiveBonus() {
    const { slot1, slot2 } = getActiveEnchants();
    const sum = (k) => (slot1 ? slot1[k] : 0) + (slot2 ? slot2[k] : 0);
    return {
      goldPct: sum("goldPct"),
      luckPct: sum("luckPct"),
      mutPct: sum("mutPct"),
      bossPct: sum("bossPct"),
      cdPct: Math.min(50, sum("cdPct"))
    };
  }

  function getNormalStones() {
    return window.P12 ? (window.P12.data.stones || 0) : 0;
  }

  function spendNormalStone(n) {
    if (window.P12 && typeof window.P12.addStones === "function" && getNormalStones() >= n) {
      window.P12.addStones(-n);
      if (window.P12.saveToStorage) window.P12.saveToStorage();
      return true;
    }
    return false;
  }

  // Rớt Spec Enchant KHI CÂU (cân bằng: không bán ở đâu cả)
  const prevToast = typeof window.toast === "function" ? window.toast : null;
  if (prevToast) {
    window.toast = function (msg) {
      prevToast(msg);
      const s = String(msg || "");
      if (!/câu được|bắt được|trúng/i.test(s) || /lỗi|chưa|hỏng|đã lưu|đã nâng|spec enchant/i.test(s)) return;

      const isBoss = /boss|thủy quái|megalodon|kraken|leviathan|orca/i.test(s);
      const isRare = /hiếm|sử thi|huyền thoại|thần thoại|vương miện/i.test(s);

      // Tỉ lệ cân bằng: Boss 16%, Cá hiếm 0.9%, Cá thường 0.04%
      const dropChance = isBoss ? 0.16 : isRare ? 0.009 : 0.0004;
      if (Math.random() < dropChance) {
        data.specStones += 1;
        data.totalSpecFound += 1;
        save();
        prevToast("🌌 CÂU TRÚNG +1 Đá Spec Enchant (cực hiếm)!");
      }
    };
  }

  // API toàn cục cho rpg-upgrades.js & các file sau dùng chung
  window.SPEC_ENCHANT = {
    get data() { return { ...data }; },
    getCurrentRod,
    getActiveEnchants,
    getActiveBonus,
    addSpecStone(n) {
      data.specStones = Math.max(0, data.specStones + n);
      if (n > 0) data.totalSpecFound += n;
      save();
    },
    open: () => { renderModal(); overlay.classList.add("open"); },
    saveToStorage: save
  };

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "manualSaveBtn") save();
  });

  // UI Modal
  if (!document.getElementById("spec-enchant-style")) {
    const st = document.createElement("style");
    st.id = "spec-enchant-style";
    st.textContent = `
      .sp-overlay{position:fixed;inset:0;z-index:10003;background:rgba(2,6,23,.84);display:none;align-items:center;justify-content:center;padding:14px}
      .sp-overlay.open{display:flex}
      .sp-panel{width:100%;max-width:410px;max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(244,114,182,.45);border-radius:16px;padding:14px}
      .sp-card{background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:11px;margin-bottom:9px}
      .sp-btn{width:100%;min-height:42px;padding:9px 12px;border:none;border-radius:9px;font-weight:700;font-size:13px;color:#fff;cursor:pointer}
      .sp-btn:disabled{opacity:.45;cursor:not-allowed}
    `;
    document.head.appendChild(st);
  }

  const overlay = document.createElement("div");
  overlay.className = "sp-overlay";
  overlay.innerHTML = `<div class="sp-panel" id="spPanel"></div>`;
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.body.appendChild(overlay);

  function renderModal() {
    const panel = document.getElementById("spPanel");
    const rod = getCurrentRod();
    const active = getActiveEnchants(rod.id);
    const stones1 = getNormalStones();
    const lockFeeGold = 2500;

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">🌌 Spec Enchant Theo Cần</h3>
        <button id="spCloseBtn" style="min-height:38px;padding:6px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>

      <div class="sp-card" style="text-align:center">
        <div style="font-size:12px;color:#94a3b8">Cần đang cầm (mỗi cần 1 bộ enchant riêng)</div>
        <div style="font-size:15px;font-weight:800;color:${rod.color || "#38bdf8"};margin-top:3px">${rod.name}</div>
        <div style="display:flex;justify-content:space-around;margin-top:8px;font-size:12.5px">
          <span>🔮 Đá thường: <b>${stones1}</b></span>
          <span>🌌 Đá Spec: <b style="color:#f472b6">${data.specStones}</b></span>
        </div>
      </div>

      <div class="sp-card">
        <div style="font-weight:700;color:#c084fc;font-size:13.5px">Dòng 1 — Enchant Thường</div>
        <div style="font-size:12.5px;margin:5px 0 9px;color:#e2e8f0">
          ${active.slot1 ? `<b style="color:${active.slot1.color}">${active.slot1.name}</b> — ${active.slot1.desc}` : "Chưa ép dòng 1"}
        </div>
        <button class="sp-btn" id="spRoll1Btn" style="background:#7c3aed" ${stones1 < 1 ? "disabled" : ""}>
          🔮 Xoay Dòng 1 (1 Đá thường)
        </button>
      </div>

      <div class="sp-card">
        <div style="font-weight:700;color:#f472b6;font-size:13.5px">Dòng 2 — Spec Enchant (Xịn hơn)</div>
        <div style="font-size:12px;color:#94a3b8;margin-top:2px">Chỉ rơi khi câu (Boss 16%, cá hiếm 0.9%). KHÔNG bán ở Shop/Chợ Đen.</div>
        <div style="font-size:12.5px;margin:6px 0 9px;color:#e2e8f0">
          ${active.slot2 ? `<b style="color:${active.slot2.color}">${active.slot2.name}</b> — ${active.slot2.desc}` : "Chưa ép dòng 2"}
        </div>
        <button class="sp-btn" id="spRoll2Btn" style="background:linear-gradient(90deg,#db2777,#7c3aed)" ${data.specStones < 1 ? "disabled" : ""}>
          🌌 Xoay Dòng 2 • Giữ nguyên Dòng 1 (1 Đá Spec + ${lockFeeGold.toLocaleString("vi-VN")}v)
        </button>
      </div>
    `;

    panel.querySelector("#spCloseBtn").onclick = () => overlay.classList.remove("open");

    panel.querySelector("#spRoll1Btn").onclick = () => {
      if (!spendNormalStone(1)) return;
      const e = pickWeighted(SLOT1_POOL);
      ensureRod(rod.id).slot1 = e.id;
      save();
      if (prevToast) prevToast(`🔮 [${rod.name}] nhận Dòng 1: ${e.name} (${e.desc})`);
      renderModal();
    };

    panel.querySelector("#spRoll2Btn").onclick = () => {
      if (data.specStones < 1) return;
      if (typeof window.spendGold === "function" && !window.spendGold(lockFeeGold)) {
        if (prevToast) prevToast(`Cần ${lockFeeGold.toLocaleString("vi-VN")} vàng để giữ Dòng 1!`);
        return;
      }
      data.specStones -= 1;
      const e = pickWeighted(SLOT2_SPEC_POOL);
      ensureRod(rod.id).slot2 = e.id;
      save();
      if (prevToast) prevToast(`🌌 [${rod.name}] nhận Spec Dòng 2: ${e.name} (${e.desc})`);
      renderModal();
    };
  }

  // Đăng ký vào Sổ Tra Cứu
  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "spec_enchant",
      tab: "🌌 Spec",
      title: "Bảng Tỉ Lệ Spec Enchant (Dòng 2)",
      note: "Đá Spec chỉ câu được (Boss 16%, hiếm 0.9%, thường 0.04%). Cầm cần nào chỉ ăn enchant của đúng cần đó.",
      items: SLOT2_SPEC_POOL.map((x) => ({
        name: x.name,
        badge: `${x.weight}%`,
        color: x.color,
        desc: x.desc
      }))
    });
  }

  // Nhét nút vào menu "Tiện ích"
  function injectHubBtn() {
    if (document.getElementById("hubOpenSpec")) return;
    const panel = document.querySelector(".hub-panel");
    const anchor = document.getElementById("hubOpenGuide") || document.getElementById("hubOpenP15");
    if (!panel || !anchor) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hubOpenSpec";
    btn.className = "hub-item";
    btn.innerHTML = `
      <div>
        <div style="font-size:14.5px;font-weight:700;color:#f472b6">🌌 Spec Enchant (Theo từng cần)</div>
        <div style="font-size:12px;color:#94a3b8;margin-top:2px">Ép dòng 1 & dòng 2 riêng cho cần đang cầm</div>
      </div>
      <span style="font-size:18px;opacity:.7">›</span>
    `;
    btn.onclick = (e) => {
      e.stopPropagation();
      const hub = document.querySelector(".hub-overlay");
      if (hub) hub.classList.remove("open");
      window.SPEC_ENCHANT.open();
    };
    anchor.insertAdjacentElement("afterend", btn);
  }

  new MutationObserver(injectHubBtn).observe(document.body, { childList: true, subtree: true });
  setTimeout(injectHubBtn, 450);
})();
