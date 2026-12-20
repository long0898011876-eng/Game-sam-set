(() => {
  if (window.__MENU1_FOLDER_5_INSTALLED__) return;
  window.__MENU1_FOLDER_5_INSTALLED__ = true;

  const TILES = [
    { id: "stats", title: "Chỉ số & Nâng cấp", desc: "Xem cấp cần, tốc độ thu dây và nâng cấp Lv.10" },
    { id: "enchant", title: "Spec Enchant", desc: "Quản lý bùa chú đặc biệt và enchant đôi" },
    { id: "afk", title: "Combo & AFK", desc: "Cấu hình chuỗi câu tự động và chế độ treo máy" },
    { id: "guide", title: "Sổ tay & Đổi", desc: "Tra cứu 1.200 loài cá, giftcode và đổi thưởng" },
    { id: "bounty", title: "Bounty & Cân bằng", desc: "Nhiệm vụ truy nã, Boss Secret và cân bằng chỉ số" }
  ];

  const injectStyle = () => {
    if (document.getElementById("menu1-folder-5-style")) return;
    const style = document.createElement("style");
    style.id = "menu1-folder-5-style";
    style.textContent = `
      #right-folder-btn {
        position: fixed;
        right: 12px;
        bottom: 132px;
        width: 52px;
        height: 52px;
        border-radius: 14px;
        border: 1.5px solid rgba(250, 204, 21, 0.75);
        background: rgba(15, 23, 42, 0.92);
        color: #f8fafc;
        display: flex !important;
        align-items: center;
        justify-content: center;
        z-index: 9990;
        cursor: pointer;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
        visibility: visible !important;
        opacity: 1 !important;
      }
      #right-folder-btn .rf-badge {
        position: absolute;
        top: -6px;
        left: -6px;
        min-width: 20px;
        height: 20px;
        padding: 0 5px;
        border-radius: 999px;
        background: #2563eb;
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        line-height: 20px;
        text-align: center;
      }
      #menu1-folder-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(2, 6, 23, 0.65);
        z-index: 9995;
        display: none;
      }
      #menu1-folder-modal {
        position: fixed;
        right: 12px;
        bottom: 194px;
        width: min(320px, calc(100vw - 24px));
        background: #0f172a;
        color: #f8fafc;
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 16px;
        padding: 12px;
        z-index: 9996;
        display: none;
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
      }
      #menu1-folder-modal.open,
      #menu1-folder-backdrop.open {
        display: block;
      }
      .m1-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        font-weight: 700;
        font-size: 14px;
      }
      .m1-close {
        background: transparent;
        color: #cbd5e1;
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 8px;
        padding: 2px 8px;
        cursor: pointer;
      }
      .m1-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      .m1-tile {
        text-align: left;
        background: rgba(30, 41, 59, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 12px;
        padding: 10px;
        color: #f8fafc;
        cursor: pointer;
      }
      .m1-tile strong {
        display: block;
        font-size: 12px;
        margin-bottom: 3px;
      }
      .m1-tile span {
        display: block;
        font-size: 11px;
        color: #94a3b8;
        line-height: 1.3;
      }
    `;
    document.head.appendChild(style);
  };

  const buildUI = () => {
    injectStyle();

    if (!document.getElementById("menu1-folder-backdrop")) {
      const backdrop = document.createElement("div");
      backdrop.id = "menu1-folder-backdrop";
      document.body.appendChild(backdrop);
    }

    if (!document.getElementById("menu1-folder-modal")) {
      const modal = document.createElement("div");
      modal.id = "menu1-folder-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-label", "Menu 1");
      modal.innerHTML = `
        <div class="m1-head">
          <span>Menu 1 (5 mục)</span>
          <button type="button" class="m1-close" id="menu1-close-btn">Đóng</button>
        </div>
        <div class="m1-grid">
          ${TILES.map(
            (t) => `
              <button type="button" class="m1-tile" data-m1-tab="${t.id}">
                <strong>${t.title}</strong>
                <span>${t.desc}</span>
              </button>
            `
          ).join("")}
        </div>
      `;
      document.body.appendChild(modal);
    }

    if (!document.getElementById("right-folder-btn")) {
      const btn = document.createElement("button");
      btn.id = "right-folder-btn";
      btn.type = "button";
      btn.setAttribute("aria-label", "Mở Folder 5");
      btn.innerHTML = `
        <span class="rf-badge">5</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#facc15" aria-hidden="true">
          <path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z"/>
        </svg>
      `;
      document.body.appendChild(btn);
    }

    const btn = document.getElementById("right-folder-btn");
    const modal = document.getElementById("menu1-folder-modal");
    const backdrop = document.getElementById("menu1-folder-backdrop");
    const closeBtn = document.getElementById("menu1-close-btn");

    const toggle = (force) => {
      const next = typeof force === "boolean" ? force : !modal.classList.contains("open");
      modal.classList.toggle("open", next);
      backdrop.classList.toggle("open", next);
    };

    if (!btn.dataset.bound) {
      btn.dataset.bound = "1";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggle();
      });
      backdrop.addEventListener("click", () => toggle(false));
      closeBtn?.addEventListener("click", () => toggle(false));
      modal.querySelectorAll("[data-m1-tab]").forEach((tile) => {
        tile.addEventListener("click", () => {
          const tab = tile.getAttribute("data-m1-tab");
          window.GAME_EXTRA?.openMenu1Tab?.(tab);
          document.dispatchEvent(new CustomEvent("game:menu1-select", { detail: { tab } }));
          toggle(false);
        });
      });
    }
  };

  const hideDuplicates = () => {
    const keep = document.getElementById("right-folder-btn");
    const throwBtn = [...document.querySelectorAll("button")].find((b) =>
      (b.textContent || "").replace(/\s+/g, " ").includes("THẢ CÂU")
    );
    const tr = throwBtn ? throwBtn.getBoundingClientRect() : null;
    const vh = window.innerHeight || document.documentElement.clientHeight;

    document.querySelectorAll("button, a, div").forEach((el) => {
      if (!el || el === keep || keep?.contains(el) || el.contains(keep)) return;
      if (el.closest("#menu1-folder-modal, #menu1-folder-backdrop")) return;
      if (throwBtn && (el === throwBtn || el.contains(throwBtn))) return;

      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;

      const text = (el.textContent || "").trim();
      const isDockFolder = r.top > vh - 150 && r.height <= 80 && /^folder$/i.test(text);
      const isThrowCorner =
        tr &&
        r.width <= 76 &&
        r.height <= 76 &&
        r.right >= tr.right - 24 &&
        r.bottom >= tr.bottom - 24 &&
        r.top <= tr.bottom + 12;

      if (isDockFolder || isThrowCorner) {
        el.style.setProperty("display", "none", "important");
      }
    });
  };

  const sync = () => {
    buildUI();
    hideDuplicates();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", sync, { once: true });
  } else {
    sync();
  }

  new MutationObserver(sync).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
