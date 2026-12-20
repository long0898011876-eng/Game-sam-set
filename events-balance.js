/* =========================================================
 * events-balance.js — Cấu Hình Cân Bằng & Sự Kiện Bounty x3
 * - Bảng tỉ lệ 6 tầng chuẩn (60 / 24 / 11 / 3.8 / 1.0 / 0.2)
 * - Bounty x3 CHỈ nhân giá gốc (không nhân chồng đột biến x8)
 * - Khóa hạn mức Chợ Đen mỗi ngày & chống lạm phát vàng/KC
 * - Tự đăng ký vào HUD_BAR (đầy 5 sẽ tự nhảy sang Menu 2!)
 * ========================================================= */
(() => {
  if (window.__EVENTS_BALANCE_LOADED__) return;
  window.__EVENTS_BALANCE_LOADED__ = true;

  const SAVE_KEY = "game_moi_events_bal_v1";

  const RARITY_RATES = [
    { tier: "Thường", rate: 60.0, color: "#cbd5e1" },
    { tier: "Khá", rate: 24.0, color: "#4ade80" },
    { tier: "Hiếm", rate: 11.0, color: "#38bdf8" },
    { tier: "Sử thi", rate: 3.8, color: "#c084fc" },
    { tier: "Huyền thoại", rate: 1.0, color: "#facc15" },
    { tier: "Secret / Thần thoại", rate: 0.2, color: "#f472b6" }
  ];

  const BOUNTY_POOL = [
    { name: "Cá Hải Tượng Long", map: "Sông & Hồ", baseGold: 1600 },
    { name: "Cá Tầm Trắng", map: "Hồ Sương Mù", baseGold: 950 },
    { name: "Cá Mặt Trời (Mola Mola)", map: "Biển Xanh", baseGold: 2800 },
    { name: "Dunkleosteus (Cá Bọc Giáp)", map: "Vùng Tiền Sử", baseGold: 3200 },
    { name: "Cá Ma Dạ Quang", map: "Đầm Lầy Đêm", baseGold: 1400 }
  ];

  const DAILY_BLACK_MARKET_LIMIT = 3;

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function currentBountySlot() {
    // Xoay mục tiêu Bounty mỗi 15 phút
    const slot = Math.floor(Date.now() / (15 * 60 * 1000));
    return BOUNTY_POOL[slot % BOUNTY_POOL.length];
  }

  let data = {
    day: todayStr(),
    bmBoughtToday: 0,
    bountyCompletedSlots: {}
  };

  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw) data = Object.assign({}, data, raw);
  } catch (_) {}

  if (data.day !== todayStr()) {
    data.day = todayStr();
    data.bmBoughtToday = 0;
  }

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  // Công thức bán cá chống lạm phát (Lớp 1 + Lớp 2 trần +250%)
  function calcBalancedGold(baseGold, sizeMul = 1, mutMul = 1, playerBonusPct = 0, isBounty = false) {
    const layer1 = baseGold * Math.min(2.5, Math.max(1, sizeMul)) * Math.min(8, Math.max(1, mutMul));
    const cappedBonus = Math.min(250, Math.max(0, playerBonusPct));
    const layer2 = layer1 * (1 + cappedBonus / 100);
    // Bounty chỉ cộng thêm 2x giá gốc (= tổng x3 giá gốc, không nhân chồng đột biến)
    const bountyAdd = isBounty ? (baseGold * 2) : 0;
    return Math.round(layer2 + bountyAdd);
  }

  if (!document.getElementById("ev-bal-style")) {
    const st = document.createElement("style");
    st.id = "ev-bal-style";
    st.textContent = `
      .ev-overlay{position:fixed;inset:0;z-index:10007;background:rgba(2,6,23,.84);display:none;align-items:center;justify-content:center;padding:14px}
      .ev-overlay.open{display:flex}
      .ev-panel{width:100%;max-width:410px;max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(251,146,60,.4);border-radius:16px;padding:14px}
      .ev-card{background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:10px 12px;margin-bottom:8px}
    `;
    document.head.appendChild(st);
  }

  const overlay = document.createElement("div");
  overlay.className = "ev-overlay";
  overlay.innerHTML = `<div class="ev-panel" id="evPanel"></div>`;
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.body.appendChild(overlay);

  function renderModal() {
    const panel = document.getElementById("evPanel");
    const target = currentBountySlot();
    const minLeft = 15 - (Math.floor(Date.now() / 60000) % 15);

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">⚖️ Cân Bằng & Bounty x3</h3>
        <button id="evCloseBtn" style="min-height:36px;padding:4px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>

      <div class="ev-card">
        <div style="font-size:13px;font-weight:700;color:#fb923c">🎯 Bounty Đang Diễn Ra (đổi sau ${minLeft} phút)</div>
        <div style="font-size:14px;font-weight:800;margin:4px 0">${target.name}</div>
        <div style="font-size:12px;color:#cbd5e1">
          Khu vực: <b>${target.map}</b> • Giá gốc: <b>${target.baseGold.toLocaleString("vi-VN")}v</b><br>
          Thưởng Bounty: <b>x3 giá gốc</b> (không nhân chồng đột biến x8).
        </div>
      </div>

      <div class="ev-card">
        <div style="font-size:13px;font-weight:700;color:#38bdf8;margin-bottom:5px">📊 Tỉ Lệ Rơi Cá Chuẩn (6 Tầng)</div>
        ${RARITY_RATES.map((r) => `
          <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:2px 0">
            <span style="color:${r.color};font-weight:700">${r.tier}</span>
            <span>${r.rate.toFixed(1)}%</span>
          </div>
        `).join("")}
      </div>

      <div class="ev-card" style="font-size:12px;color:#cbd5e1;line-height:1.55">
        <div style="font-weight:700;color:#facc15;margin-bottom:4px">🛡️ Quy tắc chống lạm phát đang bật</div>
        • Trần buff Vàng người chơi: <b>+250% (x3.5)</b><br>
        • Kim Cương: <b>khóa</b> không rơi từ cá thường<br>
        • Lượt mua Chợ Đen hôm nay: <b>${data.bmBoughtToday}/${DAILY_BLACK_MARKET_LIMIT}</b><br>
        • Đá Spec Enchant: <b>chỉ câu mới rơi</b> (không bán/đổi)
      </div>
    `;

    panel.querySelector("#evCloseBtn").onclick = () => overlay.classList.remove("open");
  }

  window.EVENTS_BALANCE = {
    RARITY_RATES,
    DAILY_BLACK_MARKET_LIMIT,
    calcBalancedGold,
    getCurrentBounty: currentBountySlot,
    canBuyBlackMarket: () => data.bmBoughtToday < DAILY_BLACK_MARKET_LIMIT,
    recordBlackMarketBuy: () => {
      if (data.bmBoughtToday >= DAILY_BLACK_MARKET_LIMIT) return false;
      data.bmBoughtToday += 1;
      save();
      return true;
    },
    open: () => { renderModal(); overlay.classList.add("open"); },
    saveToStorage: save
  };

  function registerHud() {
    if (window.HUD_BAR && typeof window.HUD_BAR.register === "function") {
      window.HUD_BAR.register({
        id: "events_balance",
        icon: "⚖️",
        label: "Bounty & Cân bằng",
        color: "#fb923c",
        onClick: () => window.EVENTS_BALANCE.open()
      });
    }
  }
  registerHud();
  setTimeout(registerHud, 500);
})();
