/* =========================================================
 * rpg-upgrades.js — Nâng Cấp Nhân Vật (Đốt Vàng Cân Bằng),
 * Kỹ Năng Chủ Động, Mồi Đặc Chế, Kỷ Lục PB & Bảng Status
 * ========================================================= */
(() => {
  if (window.__RPG_UPGRADES_LOADED__) return;
  window.__RPG_UPGRADES_LOADED__ = true;

  const SAVE_KEY = "game_moi_rpg_up_v1";

  const UPGRADES = [
    { id: "strength", name: "💪 Lực Tay", desc: "+6% sát thương Boss / cấp", maxLv: 15, baseCost: 2200, mult: 1.75 },
    { id: "merchant", name: "💰 Thương Gia", desc: "+5% vàng bán cá / cấp (có trần)", maxLv: 15, baseCost: 2500, mult: 1.8 },
    { id: "luck", name: "🍀 Vận May", desc: "+4% May mắn / cấp (giảm dần)", maxLv: 15, baseCost: 3000, mult: 1.82 },
    { id: "mutHunter", name: "✨ Săn Đột Biến", desc: "+1.2% tỉ lệ đột biến / cấp", maxLv: 12, baseCost: 4200, mult: 1.85 },
    { id: "baitSense", name: "🎣 Nhạy Mồi", desc: "-3% thời gian chờ cắn / cấp", maxLv: 10, baseCost: 3500, mult: 1.8 },
    { id: "coldBox", name: "🧊 Kho Lạnh AFK", desc: "+5% hiệu suất lưới phụ / cấp", maxLv: 10, baseCost: 5000, mult: 1.85 }
  ];

  const ACTIVE_SKILLS = [
    { id: "freeze", name: "❄️ Đóng Băng", desc: "Giảm độ khó kéo cá trong 20s", cdSec: 45, durSec: 20, color: "#38bdf8" },
    { id: "thunder", name: "⚡ Giật Sấm Sét", desc: "Tăng +25% vàng & sát thương Boss trong 15s", cdSec: 60, durSec: 15, color: "#facc15" },
    { id: "lightBait", name: "✨ Mồi Ánh Sáng", desc: "Tăng +15% May mắn & đột biến trong 20s", cdSec: 75, durSec: 20, color: "#c084fc" }
  ];

  const CRAFT_BAITS = [
    { id: "bigShadow", name: "Mồi Bóng Lớn", desc: "Ưu tiên bóng size 4–6 (5 lượt)", costGold: 3500, charges: 5 },
    { id: "mutation", name: "Mồi Đột Biến", desc: "+10% tỉ lệ đột biến (5 lượt)", costGold: 5500, charges: 5 },
    { id: "prehistoric", name: "Mồi Tiền Sử", desc: "Tăng cơ hội câu cá Tiền Sử (5 lượt)", costGold: 7500, charges: 5 },
    { id: "bossHunter", name: "Mồi Săn Boss", desc: "+15% tỉ lệ gặp Boss (3 lượt)", costGold: 9500, charges: 3 }
  ];

  let data = {
    levels: { strength: 0, merchant: 0, luck: 0, mutHunter: 0, baitSense: 0, coldBox: 0 },
    baits: { bigShadow: 0, mutation: 0, prehistoric: 0, bossHunter: 0 },
    skillReadyAt: {},
    skillActiveUntil: {},
    bestCatchKg: 0,
    bestCatchName: "Chưa có",
    totalGoldEarnedBonus: 0
  };

  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (raw) {
      data = Object.assign({}, data, raw);
      data.levels = Object.assign({}, { strength: 0, merchant: 0, luck: 0, mutHunter: 0, baitSense: 0, coldBox: 0 }, raw.levels || {});
      data.baits = Object.assign({}, { bigShadow: 0, mutation: 0, prehistoric: 0, bossHunter: 0 }, raw.baits || {});
    }
  } catch (_) {}

  function save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function upCost(u) {
    const lv = data.levels[u.id] || 0;
    return Math.round(u.baseCost * Math.pow(u.mult, lv));
  }

  function getStats() {
    const enc = window.SPEC_ENCHANT ? window.SPEC_ENCHANT.getActiveBonus() : { goldPct: 0, luckPct: 0, mutPct: 0, bossPct: 0, cdPct: 0 };
    const now = Date.now();
    const thunderOn = (data.skillActiveUntil.thunder || 0) > now;
    const lightOn = (data.skillActiveUntil.lightBait || 0) > now;

    // Cân bằng chống lạm phát: cộng gộp % và đặt trần hợp lý
    const rawGoldPct = (data.levels.merchant * 5) + enc.goldPct + (thunderOn ? 25 : 0);
    const goldPct = Math.min(250, rawGoldPct); // trần +250% (x3.5)

    // Diminishing returns cho May mắn
    const rawLuck = (data.levels.luck * 4) + enc.luckPct + (lightOn ? 15 : 0);
    const luckPct = Math.round(rawLuck / (1 + rawLuck / 140));

    const mutPct = Math.min(35, (data.levels.mutHunter * 1.2) + enc.mutPct + (lightOn ? 10 : 0) + (data.baits.mutation > 0 ? 10 : 0));
    const bossDmgPct = (data.levels.strength * 6) + enc.bossPct + (thunderOn ? 25 : 0);
    const cdReducePct = enc.cdPct;

    return {
      goldMult: Number((1 + goldPct / 100).toFixed(2)),
      goldPct,
      luckPct,
      mutPct: Number(mutPct.toFixed(1)),
      bossDmgPct,
      cdReducePct
    };
  }

  // Cộng bonus vàng lớp 2 (giới hạn trần) & trừ lượt mồi đặc chế khi câu trúng
  const prevToast = typeof window.toast === "function" ? window.toast : null;
  if (prevToast) {
    window.toast = function (msg) {
      prevToast(msg);
      const s = String(msg || "");
      if (!/câu được|bắt được|trúng/i.test(s) || /lỗi|chưa|hỏng|đã lưu|đã nâng|spec enchant|kỹ năng|mồi/i.test(s)) return;

      const st = getStats();
      if (st.goldPct > 0 && typeof window.addGold === "function") {
        const extra = Math.min(2500, Math.round(180 * (st.goldPct / 100)));
        window.addGold(extra);
        data.totalGoldEarnedBonus += extra;
      }

      // Trừ 1 lượt mồi đặc chế đang có
      for (const k of Object.keys(data.baits)) {
        if (data.baits[k] > 0) data.baits[k] -= 1;
      }

      // Cập nhật kỷ lục nặng nhất nếu toast có số kg
      const kgMatch = s.match(/(\d+(?:[.,]\d+)?)\s*kg/i);
      if (kgMatch) {
        const kg = parseFloat(kgMatch[1].replace(",", "."));
        if (!isNaN(kg) && kg > data.bestCatchKg) {
          data.bestCatchKg = kg;
          data.bestCatchName = s.slice(0, 38);
          prevToast(`🏆 KỶ LỤC MỚI (PB): ${kg} kg!`);
        }
      }
      save();
    };
  }

  window.RPG_UP = {
    get data() { return { ...data }; },
    getStats,
    openStatus: () => { renderModal("status"); overlay.classList.add("open"); },
    openUpgrades: () => { renderModal("up"); overlay.classList.add("open"); },
    saveToStorage: save
  };

  document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "manualSaveBtn") save();
  });

  if (!document.getElementById("rpg-up-style")) {
    const st = document.createElement("style");
    st.id = "rpg-up-style";
    st.textContent = `
      .rpg-overlay{position:fixed;inset:0;z-index:10004;background:rgba(2,6,23,.85);display:none;align-items:center;justify-content:center;padding:14px}
      .rpg-overlay.open{display:flex}
      .rpg-panel{width:100%;max-width:420px;max-height:87vh;overflow-y:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(56,189,248,.4);border-radius:16px;padding:14px}
      .rpg-tabs{display:flex;gap:6px;margin-bottom:10px}
      .rpg-tab{flex:1;min-height:38px;border:1px solid rgba(148,163,184,.25);border-radius:9px;background:#1e293b;color:#cbd5e1;font-size:12.5px;font-weight:700;cursor:pointer}
      .rpg-tab.active{background:#0284c7;color:#fff;border-color:#38bdf8}
      .rpg-card{background:rgba(30,41,59,.92);border:1px solid rgba(148,163,184,.2);border-radius:12px;padding:10px 12px;margin-bottom:8px}
      .rpg-btn{width:100%;min-height:40px;padding:8px 10px;border:none;border-radius:8px;font-weight:700;font-size:12.5px;color:#fff;cursor:pointer}
      .rpg-btn:disabled{opacity:.45;cursor:not-allowed}
    `;
    document.head.appendChild(st);
  }

  const overlay = document.createElement("div");
  overlay.className = "rpg-overlay";
  overlay.innerHTML = `<div class="rpg-panel" id="rpgPanel"></div>`;
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("open"); });
  document.body.appendChild(overlay);

  let activeTab = "status";

  function renderModal(tab) {
    if (tab) activeTab = tab;
    const panel = document.getElementById("rpgPanel");
    const st = getStats();
    const rod = window.SPEC_ENCHANT ? window.SPEC_ENCHANT.getCurrentRod() : { name: "Cần mặc định", color: "#38bdf8" };
    const enc = window.SPEC_ENCHANT ? window.SPEC_ENCHANT.getActiveEnchants() : { slot1: null, slot2: null };
    const goldNow = typeof window.getGold === "function" ? window.getGold() : 0;
    const now = Date.now();

    let bodyHtml = "";
    if (activeTab === "status") {
      bodyHtml = `
        <div class="rpg-card">
          <div style="font-size:12px;color:#94a3b8">Cần đang sử dụng</div>
          <div style="font-size:15px;font-weight:800;color:${rod.color || "#38bdf8"};margin:3px 0">${rod.name}</div>
          <div style="font-size:12px;color:#cbd5e1">
            • Dòng 1: ${enc.slot1 ? `<b style="color:${enc.slot1.color}">${enc.slot1.name}</b>` : "Trống"}<br>
            • Dòng 2 (Spec): ${enc.slot2 ? `<b style="color:${enc.slot2.color}">${enc.slot2.name}</b>` : "Trống"}
          </div>
        </div>
        <div class="rpg-card" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12.5px">
          <div>🍀 May mắn: <b style="color:#38bdf8">+${st.luckPct}%</b></div>
          <div>💰 Hệ số Vàng: <b style="color:#facc15">x${st.goldMult}</b></div>
          <div>✨ Đột biến cộng: <b style="color:#c084fc">+${st.mutPct}%</b></div>
          <div>💪 Sát thương Boss: <b style="color:#f87171">+${st.bossDmgPct}%</b></div>
          <div>⏱️ Giảm hồi chiêu: <b style="color:#4ade80">-${st.cdReducePct}%</b></div>
          <div>🌌 Đá Spec: <b style="color:#f472b6">${window.SPEC_ENCHANT ? window.SPEC_ENCHANT.data.specStones : 0}</b></div>
        </div>
        <div class="rpg-card" style="font-size:12.5px">
          🏆 Kỷ lục cá nặng nhất (PB): <b style="color:#facc15">${data.bestCatchKg > 0 ? data.bestCatchKg + " kg" : "Chưa có"}</b>
        </div>
      `;
    } else if (activeTab === "up") {
      bodyHtml = UPGRADES.map((u) => {
        const lv = data.levels[u.id] || 0;
        const max = lv >= u.maxLv;
        const cost = upCost(u);
        return `
          <div class="rpg-card">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
              <span>${u.name}</span>
              <span style="color:#38bdf8">Lv.${lv}/${u.maxLv}</span>
            </div>
            <div style="font-size:11.5px;color:#cbd5e1;margin:3px 0 7px">${u.desc}</div>
            <button class="rpg-btn" data-up="${u.id}" style="background:${max ? "#475569" : "#2563eb"}" ${max || goldNow < cost ? "disabled" : ""}>
              ${max ? "✅ Đã max" : `Nâng (${cost.toLocaleString("vi-VN")} vàng)`}
            </button>
          </div>
        `;
      }).join("");
    } else {
      bodyHtml = `
        <div style="font-size:12.5px;font-weight:700;color:#facc15;margin-bottom:6px">⚡ Kỹ năng chủ động</div>
        ${ACTIVE_SKILLS.map((sk) => {
          const leftCd = Math.max(0, Math.ceil(((data.skillReadyAt[sk.id] || 0) - now) / 1000));
          const leftAct = Math.max(0, Math.ceil(((data.skillActiveUntil[sk.id] || 0) - now) / 1000));
          return `
            <div class="rpg-card">
              <div style="font-size:13px;font-weight:700;color:${sk.color}">${sk.name} ${leftAct > 0 ? `(Đang bật ${leftAct}s)` : ""}</div>
              <div style="font-size:11.5px;color:#cbd5e1;margin:3px 0 7px">${sk.desc} • CD ${sk.cdSec}s</div>
              <button class="rpg-btn" data-skill="${sk.id}" style="background:${leftCd > 0 ? "#475569" : "#059669"}" ${leftCd > 0 ? "disabled" : ""}>
                ${leftCd > 0 ? `Hồi chiêu: ${leftCd}s` : "Kích hoạt ngay"}
              </button>
            </div>
          `;
        }).join("")}
        <div style="font-size:12.5px;font-weight:700;color:#38bdf8;margin:10px 0 6px">🪱 Mồi đặc chế</div>
        ${CRAFT_BAITS.map((b) => `
          <div class="rpg-card">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
              <span>${b.name}</span>
              <span style="color:#4ade80">Còn: ${data.baits[b.id] || 0}</span>
            </div>
            <div style="font-size:11.5px;color:#cbd5e1;margin:3px 0 7px">${b.desc}</div>
            <button class="rpg-btn" data-bait="${b.id}" style="background:#d97706" ${goldNow < b.costGold ? "disabled" : ""}>
              Chế (+${b.charges} lượt) — ${b.costGold.toLocaleString("vi-VN")} vàng
            </button>
          </div>
        `).join("")}
      `;
    }

    panel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3 style="margin:0;font-size:16px">📊 Chỉ Số & Nâng Cấp</h3>
        <button id="rpgCloseBtn" style="min-height:38px;padding:6px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>
      <div class="rpg-tabs">
        <button class="rpg-tab ${activeTab === "status" ? "active" : ""}" data-rtab="status">Status</button>
        <button class="rpg-tab ${activeTab === "up" ? "active" : ""}" data-rtab="up">Nâng cấp</button>
        <button class="rpg-tab ${activeTab === "skill" ? "active" : ""}" data-rtab="skill">Kỹ năng & Mồi</button>
      </div>
      ${bodyHtml}
    `;

    panel.querySelector("#rpgCloseBtn").onclick = () => overlay.classList.remove("open");
    panel.querySelectorAll("[data-rtab]").forEach((b) => {
      b.onclick = () => renderModal(b.getAttribute("data-rtab"));
    });

    panel.querySelectorAll("[data-up]").forEach((b) => {
      b.onclick = () => {
        const u = UPGRADES.find((x) => x.id === b.getAttribute("data-up"));
        if (!u || (data.levels[u.id] || 0) >= u.maxLv) return;
        const cost = upCost(u);
        if (typeof window.spendGold === "function" && !window.spendGold(cost)) return;
        data.levels[u.id] = (data.levels[u.id] || 0) + 1;
        save();
        if (prevToast) prevToast(`✅ Nâng ${u.name} lên Lv.${data.levels[u.id]}!`);
        renderModal("up");
      };
    });

    panel.querySelectorAll("[data-skill]").forEach((b) => {
      b.onclick = () => {
        const sk = ACTIVE_SKILLS.find((x) => x.id === b.getAttribute("data-skill"));
        if (!sk) return;
        const cdFactor = 1 - (st.cdReducePct / 100);
        const cdMs = Math.round(sk.cdSec * cdFactor * 1000);
        data.skillReadyAt[sk.id] = Date.now() + cdMs;
        data.skillActiveUntil[sk.id] = Date.now() + sk.durSec * 1000;
        save();
        if (prevToast) prevToast(`⚡ Đã bật kỹ năng ${sk.name} (${sk.durSec}s)!`);
        renderModal("skill");
      };
    });

    panel.querySelectorAll("[data-bait]").forEach((b) => {
      b.onclick = () => {
        const bt = CRAFT_BAITS.find((x) => x.id === b.getAttribute("data-bait"));
        if (!bt) return;
        if (typeof window.spendGold === "function" && !window.spendGold(bt.costGold)) return;
        data.baits[bt.id] = (data.baits[bt.id] || 0) + bt.charges;
        save();
        if (prevToast) prevToast(`🪱 Đã chế ${bt.name} (+${bt.charges} lượt)!`);
        renderModal("skill");
      };
    });
  }

  function injectHubBtn() {
    if (document.getElementById("hubOpenRpg")) return;
    const panel = document.querySelector(".hub-panel");
    const anchor = document.getElementById("hubOpenSpec") || document.getElementById("hubOpenP15");
    if (!panel || !anchor) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hubOpenRpg";
    btn.className = "hub-item";
    btn.innerHTML = `
      <div>
        <div style="font-size:14.5px;font-weight:700;color:#38bdf8">📊 Chỉ số • Nâng cấp • Mồi</div>
        <div style="font-size:12px;color:#94a3b8;margin-top:2px">Xem cần, enchant, May mắn, x Vàng & kỹ năng chủ động</div>
      </div>
      <span style="font-size:18px;opacity:.7">›</span>
    `;
    btn.onclick = (e) => {
      e.stopPropagation();
      const hub = document.querySelector(".hub-overlay");
      if (hub) hub.classList.remove("open");
      window.RPG_UP.openStatus();
    };
    anchor.insertAdjacentElement("afterend", btn);
  }

  new MutationObserver(injectHubBtn).observe(document.body, { childList: true, subtree: true });
  setTimeout(injectHubBtn, 500);
})();
