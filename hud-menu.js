/* =========================================================
 * hud-menu.js — Thanh UI Tự Chia Nhóm (Tối Đa 5 UI / 1 Nút)
 * - Mỗi nút nhóm trên mép phải chứa tối đa 5 tính năng (UI con).
 * - Khi nhóm hiện tại đầy 5/5, tự động tạo nút nhóm mới:
 *     Menu 1 -> Menu 2 -> Menu 3 ...
 * - Không cần sửa tay hud-menu.js khi thêm file module mới.
 * - API cho các file sau:
 *     window.HUD_BAR.addDrawerItem({ id, icon, label, color, onClick })
 *     window.HUD_BAR.register({ id, icon, label, color, onClick })
 *     window.HUD_BAR.addDockButton({ id, icon, label, color, onClick, forceDock })
 * ========================================================= */
(() => {
  if (window.__HUD_MENU_LOADED__) return;
  window.__HUD_MENU_LOADED__ = true;

  const MAX_PER_FOLDER = 5;
  const FOLDER_ICONS = ["🗂️", "📦", "✨", "⚡", "🧭", "🎯", "🔮", "🌟"];
  const FOLDER_COLORS = ["#facc15", "#38bdf8", "#f472b6", "#4ade80", "#fb923c", "#c084fc"];

  if (!document.getElementById("hud-bar-style")) {
    const st = document.createElement("style");
    st.id = "hud-bar-style";
    st.textContent = `
      .hud-dock{
        position:fixed;
        right:10px;
        top:50%;
        transform:translateY(-50%);
        z-index:9990;
        display:flex;
        flex-direction:column;
        gap:8px;
        align-items:flex-end;
      }
      .hud-dock-btn{
        position:relative;
        min-width:46px;
        height:46px;
        padding:0 10px;
        border-radius:13px;
        border:1px solid rgba(148,163,184,.35);
        background:rgba(15,23,42,.86);
        backdrop-filter:blur(6px);
        color:#f8fafc;
        font-size:19px;
        font-weight:700;
        display:flex;
        align-items:center;
        justify-content:center;
        gap:6px;
        cursor:pointer;
        box-shadow:0 4px 14px rgba(0,0,0,.38);
        transition:transform .12s ease;
      }
      .hud-dock-btn:active{transform:scale(.93)}
      .hud-dock-btn .hud-lbl{
        font-size:11.5px;
        font-weight:700;
        white-space:nowrap;
        display:none;
      }
      .hud-dock.expanded .hud-dock-btn .hud-lbl{display:inline}
      .hud-badge{
        position:absolute;
        top:-5px;
        left:-5px;
        min-width:18px;
        height:18px;
        padding:0 4px;
        border-radius:999px;
        background:#0f172a;
        border:1px solid rgba(148,163,184,.45);
        color:#f8fafc;
        font-size:10px;
        font-weight:800;
        display:flex;
        align-items:center;
        justify-content:center;
      }
      .hud-dock-toggle{
        width:36px;
        height:26px;
        border-radius:9px;
        border:1px solid rgba(148,163,184,.28);
        background:rgba(30,41,59,.88);
        color:#cbd5e1;
        font-size:12px;
        font-weight:700;
        cursor:pointer;
        display:flex;
        align-items:center;
        justify-content:center;
      }
      .hud-drawer-overlay{
        position:fixed;
        inset:0;
        z-index:10002;
        background:rgba(2,6,23,.78);
        display:none;
        align-items:center;
        justify-content:center;
        padding:14px;
      }
      .hud-drawer-overlay.open{display:flex}
      .hud-drawer-panel{
        width:100%;
        max-width:360px;
        max-height:82vh;
        overflow-y:auto;
        background:#0f172a;
        color:#f8fafc;
        border:1px solid rgba(56,189,248,.35);
        border-radius:16px;
        padding:14px;
      }
      .hud-drawer-grid{
        display:grid;
        grid-template-columns:1fr 1fr;
        gap:8px;
        margin-top:10px;
      }
      .hud-tile{
        min-height:68px;
        padding:10px 8px;
        border-radius:12px;
        border:1px solid rgba(148,163,184,.22);
        background:rgba(30,41,59,.92);
        color:#f8fafc;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:center;
        gap:5px;
        font-size:12px;
        font-weight:700;
        text-align:center;
        cursor:pointer;
      }
      .hud-tile:active{transform:scale(.96)}
      /* Ẩn nút trùng bên trong Tiện ích cũ để menu gốc gọn gàng */
      #hubOpenSpec, #hubOpenRpg { display:none !important; }
    `;
    document.head.appendChild(st);
  }

  // Thanh dock nổi bên mép phải
  const dock = document.createElement("div");
  dock.className = "hud-dock";
  dock.id = "hudDock";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "hud-dock-toggle";
  toggleBtn.title = "Thu gọn / Hiện tên nhóm";
  toggleBtn.textContent = "◀";
  toggleBtn.onclick = () => {
    const exp = dock.classList.toggle("expanded");
    toggleBtn.textContent = exp ? "▶" : "◀";
  };
  dock.appendChild(toggleBtn);
  document.body.appendChild(dock);

  // Hộp thoại hiển thị các UI con của 1 nhóm
  const drawerOverlay = document.createElement("div");
  drawerOverlay.className = "hud-drawer-overlay";
  drawerOverlay.innerHTML = `
    <div class="hud-drawer-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <h3 id="hudDrawerTitle" style="margin:0;font-size:15px">🗂️ Menu 1</h3>
        <button id="hudDrawerClose" style="min-height:34px;padding:4px 12px;border:none;border-radius:8px;background:#334155;color:#fff;font-weight:700;cursor:pointer">Đóng</button>
      </div>
      <div id="hudDrawerSub" style="font-size:11.5px;color:#94a3b8;margin-top:4px"></div>
      <div class="hud-drawer-grid" id="hudDrawerGrid"></div>
    </div>
  `;
  drawerOverlay.addEventListener("click", (e) => {
    if (e.target === drawerOverlay) drawerOverlay.classList.remove("open");
  });
  document.body.appendChild(drawerOverlay);
  drawerOverlay.querySelector("#hudDrawerClose").onclick = () => drawerOverlay.classList.remove("open");

  const folders = [];
  const registeredIds = new Set();
  const pinnedDockIds = new Set();

  function createFolder() {
    const idx = folders.length;
    const folder = {
      id: "folder_" + (idx + 1),
      index: idx + 1,
      icon: FOLDER_ICONS[idx % FOLDER_ICONS.length],
      label: "Menu " + (idx + 1),
      color: FOLDER_COLORS[idx % FOLDER_COLORS.length],
      items: [],
      btnEl: null,
      badgeEl: null
    };

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hudFolderBtn_" + folder.index;
    btn.className = "hud-dock-btn";
    btn.style.borderColor = folder.color;
    btn.title = `${folder.label} (0/${MAX_PER_FOLDER})`;
    btn.innerHTML = `
      <span class="hud-badge">0</span>
      <span>${folder.icon}</span>
      <span class="hud-lbl" style="color:${folder.color}">${folder.label}</span>
    `;
    btn.onclick = () => openFolder(folder);

    folder.btnEl = btn;
    folder.badgeEl = btn.querySelector(".hud-badge");
    dock.appendChild(btn);
    folders.push(folder);
    return folder;
  }

  function openFolder(folder) {
    const titleEl = document.getElementById("hudDrawerTitle");
    const subEl = document.getElementById("hudDrawerSub");
    const grid = document.getElementById("hudDrawerGrid");
    if (!titleEl || !subEl || !grid) return;

    titleEl.textContent = `${folder.icon} ${folder.label}`;
    subEl.textContent = `Đang chứa ${folder.items.length}/${MAX_PER_FOLDER} tính năng (đầy 5 tự tạo nút mới).`;

    grid.innerHTML = "";
    folder.items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hud-tile";
      btn.style.borderColor = item.color || "rgba(148,163,184,.25)";
      btn.innerHTML = `
        <span style="font-size:21px">${item.icon || "📦"}</span>
        <span style="color:${item.color || "#f8fafc"}">${item.label}</span>
      `;
      btn.onclick = () => {
        drawerOverlay.classList.remove("open");
        if (typeof item.onClick === "function") item.onClick();
      };
      grid.appendChild(btn);
    });

    drawerOverlay.classList.add("open");
  }

  // Tự động nhét vào nhóm còn trống (< 5), đầy thì tự tạo nút nhóm mới
  function addDrawerItem(cfg) {
    if (!cfg || !cfg.id || registeredIds.has(cfg.id)) return;
    registeredIds.add(cfg.id);

    let target = folders.find((f) => f.items.length < MAX_PER_FOLDER);
    if (!target) {
      target = createFolder();
    }

    target.items.push(cfg);
    if (target.badgeEl) target.badgeEl.textContent = String(target.items.length);
    if (target.btnEl) target.btnEl.title = `${target.label} (${target.items.length}/${MAX_PER_FOLDER})`;
  }

  // Giữ tương thích ngược: mặc định gom vào nhóm tự chia 5/nút.
  // Chỉ tạo nút đứng riêng ngoài dock khi truyền forceDock: true.
  function addDockButton(cfg) {
    if (!cfg || !cfg.id) return;
    if (!cfg.forceDock) {
      addDrawerItem(cfg);
      return;
    }
    if (pinnedDockIds.has(cfg.id)) return;
    pinnedDockIds.add(cfg.id);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hudBtn_" + cfg.id;
    btn.className = "hud-dock-btn";
    btn.style.borderColor = cfg.color || "rgba(148,163,184,.35)";
    btn.title = cfg.label || "";
    btn.innerHTML = `<span>${cfg.icon || "⭐"}</span><span class="hud-lbl" style="color:${cfg.color || "#f8fafc"}">${cfg.label || ""}</span>`;
    btn.onclick = () => {
      if (typeof cfg.onClick === "function") cfg.onClick();
    };
    dock.appendChild(btn);
  }

  // Đăng ký sẵn 2 tính năng hiện có vào Menu 1 (2/5 — còn trống 3 chỗ)
  addDrawerItem({
    id: "rpg_status",
    icon: "📊",
    label: "Chỉ số & Nâng cấp",
    color: "#38bdf8",
    onClick: () => {
      if (window.RPG_UP && typeof window.RPG_UP.openStatus === "function") {
        window.RPG_UP.openStatus();
      }
    }
  });

  addDrawerItem({
    id: "spec_enchant",
    icon: "🌌",
    label: "Spec Enchant",
    color: "#f472b6",
    onClick: () => {
      if (window.SPEC_ENCHANT && typeof window.SPEC_ENCHANT.open === "function") {
        window.SPEC_ENCHANT.open();
      }
    }
  });

  // API dùng chung cho mọi file module về sau
  window.HUD_BAR = {
    MAX_PER_FOLDER,
    addDrawerItem,
    addDockButton,
    register: addDrawerItem,
    openDrawer: (folderIndex = 1) => {
      const f = folders[(folderIndex || 1) - 1] || folders[0];
      if (f) openFolder(f);
    },
    getFolders: () => folders.map((f) => ({ id: f.id, label: f.label, count: f.items.length }))
  };
})();
