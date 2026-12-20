/* =========================================================
 * mechanics.js — Chuỗi Combo, Chí Mạng/Kéo Nhanh & Lưới Phụ AFK
 * - Combo: tối đa +25% đột biến/vương miện ở mốc 20 (đứt dây reset)
 * - Mini-game độ khó theo bóng 1–6 & nhịp cắn mồi giả
 * - Lưới phụ AFK: 55% giá trị so với câu tay, tối đa 6 tiếng,
 *   KHÔNG rơi Boss Secret hay Đá Spec Enchant.
 * - Tự đăng ký vào HUD_BAR (tự chia 5 UI / 1 nút)
 * ========================================================= */
(() => {
  if (window.__MECHANICS_LOADED__) return;
  window.__MECHANICS_LOADED__ = true;

  const SAVE_KEY = "game_moi_mechanics_v1";
  const MAX_AFK_MS = 6 * 60 * 60 * 1000; // Giới hạn tích tối đa 6 tiếng
  const AFK_VALUE_RATIO = 0.55;          // 55% giá trị so với câu tay

  const AFK_MAPS = [
    { id: "river", name: "Sông Quê", baseGoldPerMin: 28, weatherBonus: "rain" },
    { id: "lake", name: "Hồ Sương Mù", baseGoldPerMin: 42, weatherBonus: "fog" },
    { id: "sea", name: "Biển Xanh", baseGoldPerMin: 68, weatherBonus: "sun" },
    { id: "deep", name: "Biển Sâu", baseGoldPerMin: 105, weatherBonus: "storm" }
  ];

  const SHADOW_DIFF = {
    1: { fakeBites: "0–1", pullWindowSec: 2.0, diffLabel: "Rất dễ" },
    2: { fakeBites: "0–1", pullWindowSec: 1.8, diffLabel: "Dễ" },
    3: { fakeBites: "1–2", pullWindowSec: 1.5, diffLabel: "Vừa" },
    4: { fakeBites: "2–3", pullWindowSec: 1.3, diffLabel: "Khá khó" },
    5: { fakeBites: "2–4", pullWindowSec: 1.1, diffLabel: "Khó" },
    6: { fakeBites: "3–5", pullWindowSec: 0.9, diffLabel: "Rất khó" }
  };

  let data = {
    combo: 0,
    maxCombo: 0,
    afkMapId: "river",
    afkLastClaimAt: Date.now(),
    afkTotalClaimedGold: 0,
    critHits: 0
  };

  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw) data = Object.assign({}, data, raw);
  } catch (_) {}

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function getComboBonusPct() {
    // Mốc 20 đạt trần +25%
    return Math.min(25, Number(((data.combo / 20) * 25).toFixed(1)));
  }

  function getAfkPending() {
    const now = Date.now();
    const elapsedMs = Math.min(MAX_AFK_MS, Math.max(0, now - (data.afkLastClaimAt || now)));
    const elapsedMin = Math.floor(elapsedMs / 60000);
    const map = AFK_MAPS.find((m) => m.id === data.afkMapId) || AFK_MAPS[0];
    const coldLv = (window.RPG_UP && window.RPG_UP.data.levels && window.RPG_UP.data.levels.coldBox) || 0;
    const coldBonus = 1 + coldLv * 0.05;
    const estGold = Math.round(elapsedMin * map.baseGoldPerMin * AFK_VALUE_RATIO * coldBonus);
    return { elapsedMs, elapsedMin, map, estGold, coldBonus };
  }

  // Theo dõi sự kiện câu cá qua toast (không đụng core HTML)
  const prevToast = typeof window.toast === "function" ? window.toast : null;
  if (prevToast) {
    window.toast = function (msg) {
      prevToast(msg);
      const s = String(msg || "");
      if (/đứt dây|mất cá|tuột cá|trượt/i.test(s)) {
        if (data.combo > 0) {
          data.combo = 0;
          save();
          prevToast("💔 Đứt dây! Chuỗi Combo đã reset về 0.");
        }
        return;
      }
      if (!/câu được|bắt được|trúng/i.test(s) || /lỗi|chưa|hỏng|đã lưu|đã nâng|spec enchant|kỹ năng|mồi|combo|afk/i.test(s)) return;
      data.combo = Math.min(999, data.combo + 1);
      if (data.combo > data.maxCombo) data.maxCombo = data.combo;
      if (Math.random() < 0.12) data.critHits += 1;
      save();
    };
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "manualSaveBtn") save();
  });

  if (!document.getElementById("mech-style")) {
    const st = document.createElement("style");
    st.id = "mech-style";
    st.textContent = `
      .mc-overlay{position:fixed;inset:0;z-index:10005;background:rgba(2,6,23,.84);display:none;align-items:center;justify-content:center;padding:14px}
      .mc-overlay.open{display:flex}
      .mc-panel{width:100%;max-width:410px;max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(74,222,128,.4);border-radius:16px;padding:14px}
      .mc-card{background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:10px 12px;margin-bottom:8px}
      .mc-btn{width:100%;min-height:40px;padding:8px 10px;border:none;border-radius:8px;font-weight:700;font-size:12.5px;color:#fff;cursor:pointer}
      .mc-btn:disabled{opacity:.45;cursor:not-allowed}
      .mc-map-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}
      .mc-map-btn{min-height:38px;border-radius:8px;border:1px solid rgba(148,163,184,.28);background:#1e293b;color:#cbd5e1;font-size:12px;font-weight:700;cursor:pointer}
      .mc-map-btn.active{background:#0284c7;color:#fff;border-color:#38bdf8}
    `;
    document.head.appendChild(st);
  }

  const overlay = document.createElement("div");
  overlay.className = "mc-overlay";
  overlay.innerHTML = `<div class="mc-panel" id="mcPanel"></div>`;
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.body.appendChild(overlay);

  function renderModal() {
    const panel = document.getElementById("mcPanel");
    const pend = getAfkPending();
    const hours = (pend.elapsedMs / 3600000).toFixed(2);
    const comboPct = getComboBonusPct();

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">⚙️ Cơ Chế • Combo • AFK</h3>
        <button id="mcCloseBtn" style="min-height:36px;padding:4px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>

      <div class="mc-card">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
          <span>🔥 Chuỗi Combo hiện tại</span>
          <span style="color:#facc15">${data.combo} (Kỷ lục: ${data.maxCombo})</span>
        </div>
        <div style="font-size:12px;color:#cbd5e1;margin-top:4px">
          Thưởng đột biến / Vương miện: <b style="color:#4ade80">+${comboPct}%</b> (trần +25% ở mốc 20, đứt dây reset).
        </div>
      </div>

      <div class="mc-card">
        <div style="font-size:13px;font-weight:700;color:#38bdf8">🕸️ Lưới Phụ AFK (Hãm chống lạm phát)</div>
        <div style="font-size:11.5px;color:#94a3b8;margin-top:2px">
          Tính <b>55%</b> giá trị so với câu tay • Tối đa <b>6 tiếng</b> • <b>KHÔNG rơi Boss / Đá Spec</b>.
        </div>
        <div class="mc-map-grid">
          ${AFK_MAPS.map((m) => `
            <button class="mc-map-btn ${m.id === data.afkMapId ? "active" : ""}" data-afkmap="${m.id}">
              ${m.name} (${m.baseGoldPerMin}v/p)
            </button>
          `).join("")}
        </div>
        <div style="font-size:12.5px;margin:8px 0">
          Đã tích: <b>${hours}/6.00 giờ</b> • Dự kiến: <b style="color:#facc15">${pend.estGold.toLocaleString("vi-VN")} vàng</b>
        </div>
        <button class="mc-btn" id="mcClaimAfkBtn" style="background:#059669" ${pend.estGold < 1 ? "disabled" : ""}>
          Thu hoạch lưới phụ AFK
        </button>
      </div>

      <div class="mc-card">
        <div style="font-size:13px;font-weight:700;color:#fb923c;margin-bottom:5px">🎯 Độ khó giật cần theo bóng (1–6)</div>
        <div style="font-size:11.5px;color:#cbd5e1;line-height:1.55">
          ${Object.entries(SHADOW_DIFF).map(([sz, d]) =>
            `• Bóng <b>${sz}</b>: nhử ${d.fakeBites} lần • bấm <b>${d.pullWindowSec}s</b> (${d.diffLabel})`
          ).join("<br>")}
        </div>
      </div>
    `;

    panel.querySelector("#mcCloseBtn").onclick = () => overlay.classList.remove("open");
    panel.querySelectorAll("[data-afkmap]").forEach((btn) => {
      btn.onclick = () => {
        data.afkMapId = btn.getAttribute("data-afkmap");
        save();
        renderModal();
      };
    });
    panel.querySelector("#mcClaimAfkBtn").onclick = () => {
      const p = getAfkPending();
      if (p.estGold < 1) return;
      if (typeof window.addGold === "function") window.addGold(p.estGold);
      data.afkLastClaimAt = Date.now();
      data.afkTotalClaimedGold += p.estGold;
      save();
      if (prevToast) prevToast(`🕸️ Thu hoạch Lưới phụ AFK: +${p.estGold.toLocaleString("vi-VN")} vàng!`);
      renderModal();
    };
  }

  window.MECHANICS = {
    get data() { return { ...data }; },
    getComboBonusPct,
    getShadowDiff: (sz) => SHADOW_DIFF[sz] || SHADOW_DIFF[3],
    open: () => { renderModal(); overlay.classList.add("open"); },
    saveToStorage: save
  };

  // Tự đăng ký vào HUD_BAR (nhóm 5 UI / 1 nút)
  function registerHud() {
    if (window.HUD_BAR && typeof window.HUD_BAR.register === "function") {
      window.HUD_BAR.register({
        id: "mechanics_afk",
        icon: "🕸️",
        label: "Combo & AFK",
        color: "#4ade80",
        onClick: () => window.MECHANICS.open()
      });
    }
  }
  registerHud();
  setTimeout(registerHud, 400);
})();
