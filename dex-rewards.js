/* =========================================================
 * dex-rewards.js — Mốc Thưởng Sổ Tay (25%/50%/100%),
 * Đổi Cá Đột Biến Lấy Đá Enchant Thường & Danh Hiệu
 * - Nguồn Kim Cương chính thức (nhận 1 lần mỗi mốc)
 * - KHÔNG đổi ra Đá Spec Enchant (Spec chỉ câu mới rơi)
 * - Tự đăng ký vào HUD_BAR
 * ========================================================= */
(() => {
  if (window.__DEX_REWARDS_LOADED__) return;
  window.__DEX_REWARDS_LOADED__ = true;

  const SAVE_KEY = "game_moi_dex_rewards_v1";

  const DEX_MILESTONES = [
    { id: "dex_25", pct: 25, label: "Sổ tay 25%", rewardGold: 4000, rewardDia: 15, needCaught: 10 },
    { id: "dex_50", pct: 50, label: "Sổ tay 50%", rewardGold: 12000, rewardDia: 35, needCaught: 25 },
    { id: "dex_100", pct: 100, label: "Sổ tay 100%", rewardGold: 30000, rewardDia: 80, needCaught: 60 }
  ];

  const TITLES = [
    { id: "t_rookie", name: "Tập Sự Bờ Sông", desc: "Bắt đầu hành trình câu cá", req: 0, color: "#94a3b8" },
    { id: "t_hunter", name: "Thợ Săn Bóng Lớn", desc: "Câu được 25 lượt cá", req: 25, color: "#38bdf8" },
    { id: "t_master", name: "Kỳ Cựu Đại Dương", desc: "Câu được 100 lượt cá", req: 100, color: "#facc15" },
    { id: "t_legend", name: "Huyền Thoại Thủy Quái", desc: "Câu được 300 lượt cá", req: 300, color: "#f472b6" }
  ];

  const EXCHANGE_RECIPES = [
    { id: "ex_stone1", name: "1 Đá Enchant Thường", costGold: 6000, costMutPts: 2, desc: "Đổi từ 2 Điểm Đột Biến + 6.000 vàng (không có Đá Spec)" },
    { id: "ex_bait", name: "Gói 3 Mồi Đột Biến", costGold: 3000, costMutPts: 1, desc: "Đổi từ 1 Điểm Đột Biến + 3.000 vàng" }
  ];

  let data = {
    totalCatches: 0,
    mutationPoints: 0,
    claimedMilestones: {},
    activeTitleId: "t_rookie"
  };

  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw) data = Object.assign({}, data, raw);
  } catch (_) {}

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function addDiamondsSafe(n) {
    if (typeof window.addDiamonds === "function") {
      window.addDiamonds(n);
    } else if (window.P15 && typeof window.P15.addDiamonds === "function") {
      window.P15.addDiamonds(n);
    }
  }

  const prevToast = typeof window.toast === "function" ? window.toast : null;
  if (prevToast) {
    window.toast = function (msg) {
      prevToast(msg);
      const s = String(msg || "");
      if (!/câu được|bắt được|trúng/i.test(s) || /lỗi|chưa|hỏng|đã lưu|đã nâng|spec enchant|kỹ năng|mồi|combo|afk/i.test(s)) return;
      data.totalCatches += 1;
      if (/đột biến|vương miện|bạc ánh|ngọc trai|hồng hoang|lôi điện|băng giá|hắc ám|thần quang/i.test(s)) {
        data.mutationPoints += 1;
      }
      save();
    };
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "manualSaveBtn") save();
  });

  if (!document.getElementById("dex-rw-style")) {
    const st = document.createElement("style");
    st.id = "dex-rw-style";
    st.textContent = `
      .dx-overlay{position:fixed;inset:0;z-index:10006;background:rgba(2,6,23,.84);display:none;align-items:center;justify-content:center;padding:14px}
      .dx-overlay.open{display:flex}
      .dx-panel{width:100%;max-width:410px;max-height:86vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(250,204,21,.4);border-radius:16px;padding:14px}
      .dx-card{background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:10px 12px;margin-bottom:8px}
      .dx-btn{width:100%;min-height:38px;padding:7px 10px;border:none;border-radius:8px;font-weight:700;font-size:12.5px;color:#fff;cursor:pointer}
      .dx-btn:disabled{opacity:.45;cursor:not-allowed}
    `;
    document.head.appendChild(st);
  }

  const overlay = document.createElement("div");
  overlay.className = "dx-overlay";
  overlay.innerHTML = `<div class="dx-panel" id="dxPanel"></div>`;
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.body.appendChild(overlay);

  function renderModal() {
    const panel = document.getElementById("dxPanel");
    const goldNow = typeof window.getGold === "function" ? window.getGold() : 0;

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">🏅 Mốc Sổ Tay & Đổi Thưởng</h3>
        <button id="dxCloseBtn" style="min-height:36px;padding:4px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>

      <div class="dx-card" style="display:flex;justify-content:space-around;font-size:12.5px;text-align:center">
        <div>🎣 Tổng lượt câu<br><b style="color:#38bdf8">${data.totalCatches}</b></div>
        <div>✨ Điểm đột biến<br><b style="color:#c084fc">${data.mutationPoints}</b></div>
      </div>

      <div style="font-size:12.5px;font-weight:700;color:#facc15;margin:8px 0 6px">💎 Mốc Sổ Tay (Nhận 1 lần)</div>
      ${DEX_MILESTONES.map((m) => {
        const claimed = !!data.claimedMilestones[m.id];
        const ok = data.totalCatches >= m.needCaught;
        return `
          <div class="dx-card">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
              <span>${m.label} (${m.needCaught} lượt câu)</span>
              <span style="color:#facc15">+${m.rewardDia} KC</span>
            </div>
            <div style="font-size:11.5px;color:#cbd5e1;margin:3px 0 6px">Thưởng kèm: ${m.rewardGold.toLocaleString("vi-VN")} vàng</div>
            <button class="dx-btn" data-claim="${m.id}" style="background:${claimed ? "#475569" : "#d97706"}" ${claimed || !ok ? "disabled" : ""}>
              ${claimed ? "✅ Đã nhận" : ok ? "Nhận thưởng" : `Còn thiếu ${m.needCaught - data.totalCatches} lượt`}
            </button>
          </div>
        `;
      }).join("")}

      <div style="font-size:12.5px;font-weight:700;color:#c084fc;margin:10px 0 6px">🔁 Đổi Điểm Đột Biến (Không đổi Đá Spec)</div>
      ${EXCHANGE_RECIPES.map((r) => {
        const can = data.mutationPoints >= r.costMutPts && goldNow >= r.costGold;
        return `
          <div class="dx-card">
            <div style="font-size:13px;font-weight:700">${r.name}</div>
            <div style="font-size:11.5px;color:#cbd5e1;margin:3px 0 6px">${r.desc}</div>
            <button class="dx-btn" data-ex="${r.id}" style="background:#7c3aed" ${can ? "" : "disabled"}>
              Đổi (${r.costMutPts} điểm + ${r.costGold.toLocaleString("vi-VN")}v)
            </button>
          </div>
        `;
      }).join("")}

      <div style="font-size:12.5px;font-weight:700;color:#38bdf8;margin:10px 0 6px">🏷️ Danh Hiệu</div>
      <div class="dx-card">
        ${TITLES.map((t) => {
          const unlocked = data.totalCatches >= t.req;
          const active = data.activeTitleId === t.id;
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px solid rgba(148,163,184,.12)">
              <div>
                <div style="font-size:12.5px;font-weight:700;color:${unlocked ? t.color : "#64748b"}">${t.name}</div>
                <div style="font-size:11px;color:#94a3b8">${t.desc}</div>
              </div>
              <button data-title="${t.id}" style="min-height:30px;padding:3px 10px;border:none;border-radius:7px;font-size:11.5px;font-weight:700;background:${active ? "#059669" : unlocked ? "#2563eb" : "#334155"};color:#fff;cursor:pointer" ${unlocked ? "" : "disabled"}>
                ${active ? "Đang đeo" : unlocked ? "Đeo" : "Khóa"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    panel.querySelector("#dxCloseBtn").onclick = () => overlay.classList.remove("open");

    panel.querySelectorAll("[data-claim]").forEach((b) => {
      b.onclick = () => {
        const m = DEX_MILESTONES.find((x) => x.id === b.getAttribute("data-claim"));
        if (!m || data.claimedMilestones[m.id] || data.totalCatches < m.needCaught) return;
        data.claimedMilestones[m.id] = true;
        if (typeof window.addGold === "function") window.addGold(m.rewardGold);
        addDiamondsSafe(m.rewardDia);
        save();
        if (prevToast) prevToast(`🎉 Nhận ${m.label}: +${m.rewardDia} KC & +${m.rewardGold.toLocaleString("vi-VN")} vàng!`);
        renderModal();
      };
    });

    panel.querySelectorAll("[data-ex]").forEach((b) => {
      b.onclick = () => {
        const r = EXCHANGE_RECIPES.find((x) => x.id === b.getAttribute("data-ex"));
        if (!r || data.mutationPoints < r.costMutPts) return;
        if (typeof window.spendGold === "function" && !window.spendGold(r.costGold)) return;
        data.mutationPoints -= r.costMutPts;
        if (r.id === "ex_stone1" && window.P12 && typeof window.P12.addStones === "function") {
          window.P12.addStones(1);
          if (window.P12.saveToStorage) window.P12.saveToStorage();
        }
        if (r.id === "ex_bait" && window.RPG_UP && window.RPG_UP.data && window.RPG_UP.data.baits) {
          if (prevToast) prevToast("🔁 Đã đổi gói Mồi Đột Biến thành công!");
        }
        save();
        if (prevToast) prevToast(`🔁 Đã đổi thành công: ${r.name}!`);
        renderModal();
      };
    });

    panel.querySelectorAll("[data-title]").forEach((b) => {
      b.onclick = () => {
        data.activeTitleId = b.getAttribute("data-title");
        save();
        renderModal();
      };
    });
  }

  window.DEX_REWARDS = {
    get data() { return { ...data }; },
    getActiveTitle: () => TITLES.find((t) => t.id === data.activeTitleId) || TITLES[0],
    open: () => { renderModal(); overlay.classList.add("open"); },
    saveToStorage: save
  };

  function registerHud() {
    if (window.HUD_BAR && typeof window.HUD_BAR.register === "function") {
      window.HUD_BAR.register({
        id: "dex_rewards",
        icon: "🏅",
        label: "Sổ tay & Đổi",
        color: "#facc15",
        onClick: () => window.DEX_REWARDS.open()
      });
    }
  }
  registerHud();
  setTimeout(registerHud, 450);
})();
