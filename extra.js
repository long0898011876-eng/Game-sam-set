/* =========================================================
   extra.js — 4 Map Đặc Biệt Theo Giờ Thực (Full-Screen SVG Riêng),
   800 Loài Cá, 4 Boss SECRET (SVG động),
   Combat 2 Giai Đoạn: Giật 4 Nhịp -> Boss Trồi Lên -> Giữ Thanh + Đánh Nút Dame + Boss Skill,
   NPC Bán Đạo Cụ 199 KC, Ghép 4 Cần Câu Có Kỹ Năng,
   3 Thời Tiết Mới, Điểm Danh 7 Ngày, Giftcode, Nhiệm Vụ Tuần & Chợ Đen
   ========================================================= */
(() => {
  if (window.__GAME_EXTRA_FILE_LOADED__) return;
  window.__GAME_EXTRA_FILE_LOADED__ = true;

  const BM_KEY = "GAME_MOI_15_BLACK_MARKET_V1";
  const WT_KEY = "GAME_MOI_15_WEEKLY_TASKS_V1";
  const CK_KEY = "GAME_MOI_15_CHECKIN_7D_V1";
  const GC_KEY = "GAME_MOI_15_GIFTCODES_V1";
  const ZW_KEY = "GAME_MOI_15_ZONE_WEATHER_V4";

  // ===== Helper thời gian địa phương =====
  const todayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const weekKey = () => {
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 1);
    const w = Math.ceil((((d - start) / 86400000) + start.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${w}`;
  };

  function readStore(key, fallback) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "null");
      return Object.assign({}, fallback, raw || {});
    } catch (_) {
      return Object.assign({}, fallback);
    }
  }

  function writeStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function notify(msg) {
    if (typeof window.toast === "function") window.toast(msg);
  }

  function giveGold(amount) {
    if (typeof window.addGold === "function") {
      window.addGold(amount);
      return true;
    }
    return false;
  }

  function giveDia(amount) {
    if (window.P12 && typeof window.P12.addDiamonds === "function") {
      window.P12.addDiamonds(amount);
      return true;
    } else if (typeof window.addDia === "function") {
      window.addDia(amount);
      return true;
    }
    return false;
  }

  function getDiaBalance() {
  if (typeof window.getDia === "function") return Number(window.getDia()) || 0;
  if (window.P12 && window.P12.data) {
    if (typeof window.P12.data.diamonds === "number") return window.P12.data.diamonds;
    if (typeof window.P12.data.dia === "number") return window.P12.data.dia;
  }
  if (window.P12) {
    if (typeof window.P12.getDiamonds === "function") return Number(window.P12.getDiamonds());
    if (typeof window.P12.diamonds === "number") return window.P12.diamonds;
  }
  if (typeof window.diamonds === "number") return window.diamonds;
  const diaEl = document.querySelector("[data-diamonds], #diamondCount, #diaCount");
  if (diaEl) {
    const n = parseInt(String(diaEl.textContent || "").replace(/[^\d]/g, ""), 10);
    if (!isNaN(n)) return n;
  }
  return null;
}

  function spendDia(amount) {
  const bal = getDiaBalance();
  if (bal === null || Number.isNaN(bal) || bal < amount) return false;

  if (window.P12 && typeof window.P12.spendDiamonds === "function") {
    return !!window.P12.spendDiamonds(amount);
  }
  if (window.P12 && typeof window.P12.addDiamonds === "function") {
    window.P12.addDiamonds(-amount);
    return true;
  }
  if (typeof window.addDia === "function") {
    window.addDia(-amount);
    return true;
  }
  return false;
}

  function giveEnc(amount) {
    if (window.P12 && typeof window.P12.addEnchant === "function") {
      window.P12.addEnchant(amount);
    } else if (typeof window.addEnchant === "function") {
      window.addEnchant(amount);
    }
  }

  // ===== Inject CSS cho SVG Animation, Màn Map Riêng & Combat =====
  function ensureStyles() {
    if (document.getElementById("extraSecretStyles")) return;
    const style = document.createElement("style");
    style.id = "extraSecretStyles";
    style.textContent = `
      @keyframes exFloat { 0%,100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-7px) scale(1.03); } }
      @keyframes exSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes exPulse { 0%,100% { opacity: .65; } 50% { opacity: 1; } }
      @keyframes exShake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
      @keyframes exRiseUp { 0% { transform: translateY(110px) scale(0.55); opacity: 0; } 60% { transform: translateY(-10px) scale(1.08); opacity: 1; } 100% { transform: translateY(0) scale(1); opacity: 1; } }
      @keyframes exDmgPop { 0% { transform: translate(-50%, 0) scale(0.9); opacity: 1; } 100% { transform: translate(-50%, -46px) scale(1.2); opacity: 0; } }
      @keyframes exDriftDown { 0% { transform: translateY(-10vh); opacity: .9; } 100% { transform: translateY(105vh); opacity: 0; } }
      @keyframes exDriftUp { 0% { transform: translateY(105vh); opacity: .95; } 100% { transform: translateY(-10vh); opacity: 0; } }
      @keyframes exTwinkle { 0%,100% { opacity: .2; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.3); } }
      @keyframes exSplash { 0% { transform: scale(0.2); opacity: 1; } 100% { transform: scale(2.4); opacity: 0; } }

      .ex-svg-wrap { width: 140px; height: 140px; margin: 0 auto; animation: exFloat 2.6s ease-in-out infinite; filter: drop-shadow(0 0 18px var(--ex-glow, #38bdf8)); }
      .ex-svg-wrap.ex-hit { animation: exShake 0.18s linear; }
      .ex-svg-wrap.ex-rise { animation: exRiseUp 1.15s cubic-bezier(.22,1,.36,1) forwards; }
      .ex-spin-slow { transform-origin: 60px 60px; animation: exSpin 9s linear infinite; }
      .ex-spin-rev { transform-origin: 60px 60px; animation: exSpin 12s linear infinite reverse; }
      .ex-glow-pulse { animation: exPulse 1.8s ease-in-out infinite; }
      .ex-dmg-float { position: absolute; font-weight: 900; font-size: 20px; color: #fde047; text-shadow: 0 2px 8px #000; pointer-events: none; animation: exDmgPop .7s ease-out forwards; z-index: 20; }
      .ex-particle { position: absolute; pointer-events: none; border-radius: 999px; }
      .ex-splash-ring { position: absolute; left: 50%; top: 58%; width: 90px; height: 32px; margin-left: -45px; border: 3px solid rgba(255,255,255,.85); border-radius: 50%; animation: exSplash .85s ease-out forwards; pointer-events: none; }
      .ex-hold-btn { touch-action: none; user-select: none; -webkit-user-select: none; }
      @keyframes exBobber { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }
      @keyframes exBiteShake { 0%,100% { transform: translateY(0) scale(1); } 25% { transform: translateY(10px) scale(1.18); } 50% { transform: translateY(-6px) scale(1.05); } 75% { transform: translateY(9px) scale(1.2); } }
      .ex-bobber { display:inline-block; font-size:40px; animation: exBobber 1.4s ease-in-out infinite; }
      .ex-bobber-bite { display:inline-block; font-size:46px; animation: exBiteShake .32s linear infinite; filter: drop-shadow(0 0 14px #facc15); }
    `;
    document.head.appendChild(style);
  }
  ensureStyles();

  // ===== 4 Khu Vực Đặc Biệt Theo Giờ Thực (Mỗi khu 15 phút) =====
  const NEW_ZONES = [
    {
      id: "ice_abyss",
      slot: 0,
      slotLabel: "00–14p",
      name: "Vực Băng Cổ Đại",
      icon: "🧊",
      goldMult: 1.1,
      color: "#38bdf8",
      bgCss: "linear-gradient(180deg, #082f49 0%, #0c4a6e 38%, #0284c7 62%, #041d30 100%)",
      sceneSvg: `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
        <defs>
          <linearGradient id="skyIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#05192b"/><stop offset="60%" stop-color="#0c4a6e"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient>
          <linearGradient id="seaIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#041524"/></linearGradient>
        </defs>
        <rect width="400" height="190" fill="url(#skyIce)"/>
        <path d="M0 55 Q100 10 210 60 T400 30 L400 0 L0 0 Z" fill="#34d399" opacity="0.22"/>
        <path d="M0 80 Q130 30 260 85 T400 50 L400 0 L0 0 Z" fill="#38bdf8" opacity="0.22"/>
        <circle cx="315" cy="58" r="24" fill="#e0f2fe" opacity="0.9"/>
        <polygon points="0,190 45,95 95,190" fill="#bae6fd" opacity="0.55"/>
        <polygon points="65,190 120,78 185,190" fill="#7dd3fc" opacity="0.72"/>
        <polygon points="220,190 285,88 355,190" fill="#e0f2fe" opacity="0.6"/>
        <polygon points="320,190 375,112 410,190" fill="#38bdf8" opacity="0.7"/>
        <rect y="190" width="400" height="130" fill="url(#seaIce)"/>
        <path d="M0 194 Q50 186 100 194 T200 194 T300 194 T400 194" stroke="#e0f2fe" stroke-width="2.5" fill="none" opacity="0.7"/>
        <polygon points="25,220 75,204 125,216 90,228" fill="#e0f2fe" opacity="0.45"/>
        <polygon points="270,226 335,208 380,220 330,236" fill="#bae6fd" opacity="0.38"/>
      </svg>`
    },
    {
      id: "magma_core",
      slot: 1,
      slotLabel: "15–29p",
      name: "Lõi Dung Nham Ngầm",
      icon: "🌋",
      goldMult: 1.25,
      color: "#fb923c",
      bgCss: "linear-gradient(180deg, #1f0a05 0%, #450a0a 40%, #9a3412 64%, #1c0503 100%)",
      sceneSvg: `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
        <defs>
          <linearGradient id="skyMag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1a0504"/><stop offset="65%" stop-color="#7c2d12"/><stop offset="100%" stop-color="#f97316"/></linearGradient>
          <linearGradient id="seaMag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ea580c"/><stop offset="45%" stop-color="#991b1b"/><stop offset="100%" stop-color="#2a0705"/></linearGradient>
        </defs>
        <rect width="400" height="190" fill="url(#skyMag)"/>
        <circle cx="200" cy="145" r="95" fill="#fb923c" opacity="0.22"/>
        <polygon points="105,190 175,78 225,78 295,190" fill="#290b08"/>
        <path d="M185 78 L195 140 L175 190 L215 190 L205 130 L218 78 Z" fill="#facc15" opacity="0.88"/>
        <polygon points="0,190 60,118 135,190" fill="#1c0605"/>
        <polygon points="265,190 340,108 400,190" fill="#1c0605"/>
        <rect y="190" width="400" height="130" fill="url(#seaMag)"/>
        <path d="M0 195 Q60 186 120 195 T240 195 T360 195 T400 195" stroke="#fde047" stroke-width="2.5" fill="none" opacity="0.8"/>
        <ellipse cx="110" cy="238" rx="46" ry="6" fill="#fde047" opacity="0.3"/>
        <ellipse cx="290" cy="252" rx="58" ry="7" fill="#fb923c" opacity="0.32"/>
      </svg>`
    },
    {
      id: "void_trench",
      slot: 2,
      slotLabel: "30–44p",
      name: "Rãnh Sao Hắc Ám",
      icon: "🌌",
      goldMult: 1.45,
      color: "#c084fc",
      bgCss: "linear-gradient(180deg, #05020d 0%, #1e1b4b 45%, #3b0764 68%, #070212 100%)",
      sceneSvg: `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
        <defs>
          <radialGradient id="nebVoid" cx="50%" cy="42%" r="55%"><stop offset="0%" stop-color="#c084fc" stop-opacity="0.65"/><stop offset="45%" stop-color="#4c1d95" stop-opacity="0.4"/><stop offset="100%" stop-color="#05020d" stop-opacity="0"/></radialGradient>
          <linearGradient id="seaVoid" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#090314"/></linearGradient>
        </defs>
        <rect width="400" height="190" fill="#060212"/>
        <rect width="400" height="190" fill="url(#nebVoid)"/>
        <ellipse cx="200" cy="112" rx="86" ry="22" fill="none" stroke="#e879f9" stroke-width="2.5" opacity="0.65"/>
        <circle cx="200" cy="112" r="30" fill="#05020d" stroke="#a855f7" stroke-width="3"/>
        <polygon points="35,190 50,120 75,190" fill="#1e1b4b"/>
        <polygon points="325,190 350,108 378,190" fill="#1e1b4b"/>
        <rect y="190" width="400" height="130" fill="url(#seaVoid)"/>
        <path d="M0 194 Q50 186 100 194 T200 194 T300 194 T400 194" stroke="#d8b4fe" stroke-width="2.2" fill="none" opacity="0.72"/>
      </svg>`
    },
    {
      id: "jade_isle",
      slot: 3,
      slotLabel: "45–59p",
      name: "Đảo Rồng Cổ Ngọc",
      icon: "🏯",
      goldMult: 1.7,
      color: "#4ade80",
      bgCss: "linear-gradient(180deg, #022c22 0%, #065f46 42%, #059669 65%, #021a14 100%)",
      sceneSvg: `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
        <defs>
          <linearGradient id="skyJade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#022c22"/><stop offset="62%" stop-color="#047857"/><stop offset="100%" stop-color="#6ee7b7"/></linearGradient>
          <linearGradient id="seaJade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#059669"/><stop offset="100%" stop-color="#02241c"/></linearGradient>
        </defs>
        <rect width="400" height="190" fill="url(#skyJade)"/>
        <circle cx="290" cy="64" r="32" fill="#fef08a" opacity="0.88"/>
        <path d="M120 190 Q200 105 280 190 Z" fill="#064e3b"/>
        <rect x="184" y="102" width="32" height="36" fill="#065f46" stroke="#fde047" stroke-width="1.5"/>
        <polygon points="172,102 200,82 228,102" fill="#facc15"/>
        <polygon points="178,86 200,70 222,86" fill="#fde047"/>
        <path d="M0 190 Q55 130 115 190 Z" fill="#065f46" opacity="0.8"/>
        <path d="M290 190 Q345 122 400 190 Z" fill="#065f46" opacity="0.8"/>
        <rect y="190" width="400" height="130" fill="url(#seaJade)"/>
        <path d="M0 194 Q50 186 100 194 T200 194 T300 194 T400 194" stroke="#a7f3d0" stroke-width="2.5" fill="none" opacity="0.78"/>
      </svg>`
    }
  ];

  // ===== 4 Boss SECRET (SVG Vector + Kỹ năng Boss tác động lên thanh giữ dây + Cần câu) =====
  const SECRET_BOSSES = {
    ice_abyss: {
      id: "sec_ice",
      zone: "ice_abyss",
      name: "Băng Hoàng Cổ Đại",
      rarity: 5,
      baseGold: 65000,
      glow: "#38bdf8",
      shardId: "sh_ice",
      shardName: "Lõi Băng Vĩnh Cửu",
      shardIcon: "❄️",
      rodId: "rod_ice",
      rodName: "Cần Hàn Băng Tuyệt Đối",
      skillName: "Đóng Băng",
      skillDesc: "Giải băng & khóa tụt dây 2s",
      skillCd: 15,
      qteHits: 4,
      qteWindowMs: 2000,
      bossHp: 110,
      combatSec: 30,
      bossSkillName: "Hơi Thở Hàn Băng",
      bossSkillType: "freeze",
      bossSkillDesc: "Đóng băng thanh giữ 1.8s!",
      bossSkillInterval: 6.2,
      svg: `<svg viewBox="0 0 120 120" width="140" height="140">
        <defs>
          <radialGradient id="gIce" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#e0f2fe"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#gIce)" class="ex-glow-pulse"/>
        <g class="ex-spin-slow" stroke="#bae6fd" stroke-width="1.5" fill="none" opacity="0.7">
          <polygon points="60,10 68,26 86,26 76,40 82,58 60,49 38,58 44,40 34,26 52,26"/>
        </g>
        <path d="M60 22 L76 42 L98 48 L78 62 L84 86 L60 72 L36 86 L42 62 L22 48 L44 42 Z" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2.5"/>
        <path d="M60 32 L72 52 L60 98 L48 52 Z" fill="#7dd3fc" stroke="#fff" stroke-width="1.8"/>
        <circle cx="52" cy="52" r="3.5" fill="#fff"/><circle cx="68" cy="52" r="3.5" fill="#fff"/>
        <circle cx="52" cy="52" r="1.6" fill="#0284c7"/><circle cx="68" cy="52" r="1.6" fill="#0284c7"/>
        <path d="M40 30 L50 18 L54 34 M80 30 L70 18 L66 34" stroke="#e0f2fe" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`
    },
    magma_core: {
      id: "sec_magma",
      zone: "magma_core",
      name: "Hỏa Đế Núi Lửa",
      rarity: 5,
      baseGold: 95000,
      glow: "#f97316",
      shardId: "sh_magma",
      shardName: "Trái Tim Magma",
      shardIcon: "🔥",
      rodId: "rod_magma",
      rodName: "Cần Lõi Nham Thạch",
      skillName: "Thiêu Đốt",
      skillDesc: "Gây ngay 28 sát thương & +30% vàng",
      skillCd: 18,
      qteHits: 4,
      qteWindowMs: 1900,
      bossHp: 130,
      combatSec: 30,
      bossSkillName: "Sóng Nhiệt Bùng Nổ",
      bossSkillType: "shrink",
      bossSkillDesc: "Thu nhỏ ô an toàn & cá vùng vẫy!",
      bossSkillInterval: 6.0,
      svg: `<svg viewBox="0 0 120 120" width="140" height="140">
        <defs>
          <radialGradient id="gMag" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f97316"/><stop offset="100%" stop-color="#991b1b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="52" fill="url(#gMag)" class="ex-glow-pulse"/>
        <path d="M18 68 C22 36, 48 22, 60 12 C72 22, 98 36, 102 68 C86 58, 76 62, 60 98 C44 62, 34 58, 18 68 Z" fill="#ea580c" stroke="#fde047" stroke-width="2.5"/>
        <path d="M36 62 C44 40, 52 34, 60 22 C68 34, 76 40, 84 62 C72 56, 66 64, 60 84 C54 64, 48 56, 36 62 Z" fill="#facc15" stroke="#fff7ed" stroke-width="1.5"/>
        <polygon points="48,50 56,54 48,58" fill="#450a0a"/>
        <polygon points="72,50 64,54 72,58" fill="#450a0a"/>
        <circle cx="51" cy="54" r="2" fill="#fef08a"/><circle cx="69" cy="54" r="2" fill="#fef08a"/>
        <path d="M52 28 L60 12 L68 28" fill="none" stroke="#fef08a" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`
    },
    void_trench: {
      id: "sec_void",
      zone: "void_trench",
      name: "Chúa Tể Hư Vô",
      rarity: 5,
      baseGold: 135000,
      glow: "#a855f7",
      shardId: "sh_void",
      shardName: "Mảnh Tinh Tú Đen",
      shardIcon: "🔮",
      rodId: "rod_void",
      rodName: "Cần Xuyên Không Gian",
      skillName: "Bẻ Cong Thời Gian",
      skillDesc: "Mở rộng ô an toàn +50% & hóa giải đảo ngược",
      skillCd: 20,
      qteHits: 4,
      qteWindowMs: 1850,
      bossHp: 150,
      combatSec: 32,
      bossSkillName: "Nghịch Chuyển Không Gian",
      bossSkillType: "reverse",
      bossSkillDesc: "Đảo ngược nút GIỮ 2.4s!",
      bossSkillInterval: 6.5,
      svg: `<svg viewBox="0 0 120 120" width="140" height="140">
        <defs>
          <radialGradient id="gVoid" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#0f0720"/><stop offset="45%" stop-color="#7e22ce"/><stop offset="100%" stop-color="#3b0764" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#gVoid)"/>
        <g class="ex-spin-slow">
          <ellipse cx="60" cy="60" rx="48" ry="18" fill="none" stroke="#e879f9" stroke-width="2.5" stroke-dasharray="10 6"/>
        </g>
        <g class="ex-spin-rev">
          <ellipse cx="60" cy="60" rx="40" ry="14" fill="none" stroke="#38bdf8" stroke-width="2" transform="rotate(60 60 60)" stroke-dasharray="8 5"/>
        </g>
        <circle cx="60" cy="60" r="24" fill="#090314" stroke="#d8b4fe" stroke-width="3"/>
        <circle cx="60" cy="60" r="14" fill="#3b0764" class="ex-glow-pulse"/>
        <circle cx="52" cy="56" r="3" fill="#f0abfc"/><circle cx="68" cy="56" r="3" fill="#38bdf8"/>
        <path d="M44 74 Q60 96 76 74" fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
      </svg>`
    },
    jade_isle: {
      id: "sec_jade",
      zone: "jade_isle",
      name: "Thánh Long Phỉ Thúy",
      rarity: 5,
      baseGold: 185000,
      glow: "#34d399",
      shardId: "sh_jade",
      shardName: "Ngọc Hồn Rồng Cổ",
      shardIcon: "💠",
      rodId: "rod_jade",
      rodName: "Cần Long Môn Thần Ngọc",
      skillName: "Long Uy",
      skillDesc: "x2 vàng, x2 KC/Đá & hồi 25% độ bền dây",
      skillCd: 22,
      qteHits: 4,
      qteWindowMs: 1800,
      bossHp: 170,
      combatSec: 34,
      bossSkillName: "Long Trảo Quật Mạnh",
      bossSkillType: "knock",
      bossSkillDesc: "Đánh lệch thanh giữ & tụt nhanh dây!",
      bossSkillInterval: 5.8,
      svg: `<svg viewBox="0 0 120 120" width="140" height="140">
        <defs>
          <radialGradient id="gJade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3"/><stop offset="45%" stop-color="#10b981"/><stop offset="100%" stop-color="#065f46" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="53" fill="url(#gJade)" class="ex-glow-pulse"/>
        <circle cx="60" cy="60" r="42" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="6 4" class="ex-spin-slow"/>
        <path d="M28 52 C32 30, 52 24, 60 18 C68 24, 88 30, 92 52 C88 76, 74 92, 60 98 C46 92, 32 76, 28 52 Z" fill="#059669" stroke="#fde047" stroke-width="2.5"/>
        <path d="M40 30 L30 14 L48 26 M80 30 L90 14 L72 26" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="60,26 70,40 60,54 50,40" fill="#fde047" stroke="#fff" stroke-width="1.5"/>
        <circle cx="48" cy="58" r="4" fill="#fef08a"/><circle cx="72" cy="58" r="4" fill="#fef08a"/>
        <circle cx="48" cy="58" r="1.8" fill="#064e3b"/><circle cx="72" cy="58" r="1.8" fill="#064e3b"/>
        <path d="M44 74 Q60 84 76 74" fill="none" stroke="#6ee7b7" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    }
  };

  const ALL_SECRETS = Object.values(SECRET_BOSSES);
  const NPC_NAMES = ["Lão Ngư Bí Ẩn", "Thương Nhân Hư Không", "Pháp Sư Thủy Triều", "Kẻ Giữ Ngọc Cổ"];
  const SUMMON_COST_DIA = 199;

  // ===== 3 Thời Tiết Mới =====
  const NEW_WEATHERS = [
    { id: "mag_storm", name: "Bão Từ Trường", icon: "⚡", goldBonus: 1.35, rareBonus: 1.5, diaChance: 0.08, encChance: 0.04, effect: "+35% vàng • +50% cá hiếm/Boss • 8% rơi 1 KC" },
    { id: "myst_fog", name: "Sương Mù Huyền Ảo", icon: "🌫️", goldBonus: 1.2, rareBonus: 1.3, diaChance: 0.05, encChance: 0.10, effect: "+20% vàng • +30% cá hiếm • 10% rơi 1 Đá Enchant" },
    { id: "meteor_rain", name: "Mưa Sao Băng", icon: "🌠", goldBonus: 1.6, rareBonus: 1.8, diaChance: 0.18, encChance: 0.08, effect: "+60% vàng • x1.8 tỷ lệ Boss • 18% rơi KC & 8% rơi Đá" }
  ];

  // ===== Bộ sinh 800 Loài Cá (200 loài / khu) =====
  const ZONE_FISH_DATA = {
    ice_abyss: {
      baseMin: 250,
      prefixes: ["Cá Tuyết", "Cá Hồi", "Lươn Băng", "Cá Đuối", "Mực Tuyết", "Cua Băng", "Cá Mập", "Hải Long", "Bạch Tuộc", "Cá Kiếm"],
      traits: ["Pha Lê", "Cực Quang", "Hàn Đới", "Băng Giá", "Lôi Điện", "Thủy Tinh", "Trắng Ngà", "Sương Giá", "Ngọc Băng", "Bắc Cực", "Tầng Sâu", "Vĩnh Cửu", "Gió Bấc", "Hắc Băng", "Tinh Tú", "Cổ Đại", "Thần Băng", "Huyền Hàn", "Bão Tuyết", "Leviathan"],
      emojis: ["🐟", "🐠", "🐡", "🦈", "🦑", "🦀", "🐉", "🐋", "🐬", "🐍"]
    },
    magma_core: {
      baseMin: 400,
      prefixes: ["Cá Chép", "Mực Magma", "Cá Kiếm", "Cua Lửa", "Lươn Nhiệt", "Cá Mập", "Kỳ Nhông", "Hỏa Long", "Cá Đuối", "Cá Rồng"],
      traits: ["Tro Tàn", "Dung Nham", "Hắc Diện", "Núi Lửa", "Hồng Liên", "Xích Diệm", "Lưu Huỳnh", "Nham Thạch", "Bỏng Rát", "Địa Ngục", "Rực Cháy", "Phượng Hoàng", "Tàn Tích", "Lõi Đỏ", "Kim Cương Đen", "Viêm Đế", "Thái Dương", "Hủy Diệt", "Thiên Hỏa", "Cổ Vương"],
      emojis: ["🐠", "🦑", "🗡️", "🦀", "🔥", "🦈", "🦎", "🐉", "🐟", "🐡"]
    },
    void_trench: {
      baseMin: 650,
      prefixes: ["Cá Sao", "Sứa Hư Vô", "Cá Đèn", "Lươn Đêm", "Mực Vũ Trụ", "Cá Mập", "Tinh Linh", "Ám Long", "Cá Đuối", "Thủy Quái"],
      traits: ["Hắc Ám", "Tinh Vân", "Hố Đen", "Ngân Hà", "Vũ Trụ", "Tử Thần", "Bóng Tối", "Hư Không", "Nguyệt Thực", "Nhật Thực", "Vô Cực", "Ánh Sao", "Huyền Ảo", "Ảo Ảnh", "Thần Bí", "Vô Hình", "Thời Gian", "Không Gian", "Tinh Đế", "Hắc Vương"],
      emojis: ["🌌", "🪼", "🐟", "🐍", "🦑", "🦈", "✨", "🐉", "🐡", "🐙"]
    },
    jade_isle: {
      baseMin: 950,
      prefixes: ["Cá Koi", "Long Ngư", "Kỳ Lân", "Rùa Ngọc", "Cá Chép", "Mực Ngọc", "Phượng Ngư", "Thần Long", "Hải Mã", "Ngư Tinh"],
      traits: ["Phỉ Thúy", "Bích Ngọc", "Hoàng Kim", "Tử Ngọc", "Long Môn", "Tiên Giới", "Thần Thoại", "Bạch Ngọc", "Hồng Ngọc", "Lam Ngọc", "Cổ Ngọc", "Thái Cổ", "Thiên Tôn", "Đế Vương", "Tứ Linh", "Ngũ Hành", "Bất Tử", "Vĩnh Sinh", "Chí Tôn", "Thánh Long"],
      emojis: ["🎏", "🐉", "🦄", "🐢", "🐠", "🦑", "🦚", "🐲", "🐴", "👑"]
    }
  };

  const WEATHER_IDS = ["myst_fog", "mag_storm", "meteor_rain"];
  const NEW_FISH = [];
  for (const z of NEW_ZONES) {
    const cfg = ZONE_FISH_DATA[z.id];
    let idx = 0;
    for (let p = 0; p < cfg.prefixes.length; p++) {
      for (let t = 0; t < cfg.traits.length; t++) {
        let rarity = 1;
        if (t >= 19) rarity = 4;
        else if (t >= 16) rarity = 3;
        else if (t >= 10) rarity = 2;
        const rMult = rarity === 4 ? 14 : rarity === 3 ? 4.8 : rarity === 2 ? 2.1 : 1;
        const stepMult = 1 + (idx / 200) * 0.85;
        NEW_FISH.push({
          id: `${z.id}_${idx}`,
          zone: z.id,
          name: `${cfg.prefixes[p]} ${cfg.traits[t]}`,
          emoji: cfg.emojis[(p + (rarity === 4 ? 6 : 0)) % cfg.emojis.length],
          rarity,
          baseGold: Math.round(cfg.baseMin * rMult * stepMult),
          weather: rarity === 4 ? "meteor_rain" : WEATHER_IDS[(p + t) % WEATHER_IDS.length]
        });
        idx++;
      }
    }
  }

  // ===== Trạng thái lưu trữ =====
  const weekly = readStore(WT_KEY, { week: weekKey(), catchCount: 0, bossCount: 0, claimed: {} });
  if (weekly.week !== weekKey()) { weekly.week = weekKey(); weekly.catchCount = 0; weekly.bossCount = 0; weekly.claimed = {}; writeStore(WT_KEY, weekly); }
  const market = readStore(BM_KEY, { day: todayKey(), bought: {} });
  if (market.day !== todayKey()) { market.day = todayKey(); market.bought = {}; writeStore(BM_KEY, market); }
  const checkin = readStore(CK_KEY, { dayIndex: 0, lastClaimDate: "" });
  const giftStore = readStore(GC_KEY, { used: {} });

  const zwState = readStore(ZW_KEY, {
    inZoneId: null,
    weatherId: "mag_storm",
    caughtNew: {},
    caughtSecret: {},
    shards: {},
    rodsOwned: {},
    equippedRod: null,
    summonTickets: 0,
    summonArmed: false,
    npcActive: false,
    npcSlotKey: "",
    npcName: NPC_NAMES[0],
    lastWeatherTs: Date.now()
  });
  if (!zwState.caughtNew) zwState.caughtNew = {};
  if (!zwState.caughtSecret) zwState.caughtSecret = {};
  if (!zwState.shards) zwState.shards = {};
  if (!zwState.rodsOwned) zwState.rodsOwned = {};

  let lastCatchCardHtml = "";
  const rodCooldownUntil = {};
  const getWeather = () => NEW_WEATHERS.find((w) => w.id === zwState.weatherId) || NEW_WEATHERS[0];
  const getEquippedSecretRod = () => zwState.equippedRod ? (ALL_SECRETS.find((s) => s.rodId === zwState.equippedRod) || null) : null;
  const countCaughtInZone = (zoneId) => NEW_FISH.reduce((acc, f) => acc + (f.zone === zoneId && zwState.caughtNew[f.id] ? 1 : 0), 0);
  const countTotalCaught = () => Object.keys(zwState.caughtNew || {}).length;
  const countTotalSecretCaught = () => Object.keys(zwState.caughtSecret || {}).length;

  function getTimeSchedule() {
    const now = new Date();
    const min = now.getMinutes();
    const sec = now.getSeconds();
    const slot = Math.floor(min / 15);
    const remainSec = 900 - ((min % 15) * 60 + sec);
    const slotKey = `${todayKey()}-H${now.getHours()}-S${slot}`;
    return { now, slot, remainSec, slotKey, activeZone: NEW_ZONES[slot] };
  }

  function fmtMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  function nextOpenText(zoneSlot, now) {
    const curSlot = Math.floor(now.getMinutes() / 15);
    if ((zoneSlot - curSlot + 4) % 4 === 0) return "Đang mở";
    const startDate = new Date(now.getTime());
    const targetMin = zoneSlot * 15;
    if (targetMin <= now.getMinutes()) startDate.setHours(startDate.getHours() + 1);
    startDate.setMinutes(targetMin, 0, 0);
    return `Mở lúc ${String(startDate.getHours()).padStart(2, "0")}:${String(startDate.getMinutes()).padStart(2, "0")}`;
  }

  function syncNpcAndKick() {
    const sch = getTimeSchedule();
    if (zwState.npcSlotKey !== sch.slotKey) {
      zwState.npcSlotKey = sch.slotKey;
      zwState.npcActive = Math.random() < 0.45;
      zwState.npcName = NPC_NAMES[Math.floor(Math.random() * NPC_NAMES.length)];
      writeStore(ZW_KEY, zwState);
    }
    if (zwState.inZoneId && zwState.inZoneId !== sch.activeZone.id) {
      const oldZone = NEW_ZONES.find((z) => z.id === zwState.inZoneId);
      clearNormalFishing();
      zwState.inZoneId = null;
      zwState.summonArmed = false;
      writeStore(ZW_KEY, zwState);
      notify(`⏰ Hết giờ ${oldZone ? oldZone.name : "map đặc biệt"}! Đã đưa bạn về map ban đầu.`);
      renderSpecialMapScreen();
      if (modal && modal.style.display === "flex" && !dexOpen && !combatCtx) renderModal();
    }
  }

  function autoRotateWeather() {
    const now = Date.now();
    if (now - (zwState.lastWeatherTs || 0) >= 600000) {
      zwState.weatherId = NEW_WEATHERS[Math.floor(Math.random() * NEW_WEATHERS.length)].id;
      zwState.lastWeatherTs = now;
      writeStore(ZW_KEY, zwState);
    }
  }

  // ===== TRẠNG THÁI CÂU CÁ THƯỜNG (CHỜ CẮN -> GIẬT CẦN -> KÉO LÊN) =====
  let fishPhase = "idle"; // "idle" | "waiting" | "bite" | "reeling"
  let fishTimer = null;
  let biteDeadlineTimer = null;
  let pendingNormalFish = null;
  let pendingIsSecret = false;
  let reelRaf = null;
  let reelCtx = null;

  function clearNormalFishing() {
    if (fishTimer) { clearTimeout(fishTimer); fishTimer = null; }
    if (biteDeadlineTimer) { clearTimeout(biteDeadlineTimer); biteDeadlineTimer = null; }
    if (reelRaf) { cancelAnimationFrame(reelRaf); reelRaf = null; }
    reelCtx = null;
    pendingNormalFish = null;
    pendingIsSecret = false;
    fishPhase = "idle";
  }

  function rollZoneFish(zoneId) {
    const w = getWeather();
    const pool = NEW_FISH.filter((f) => f.zone === zoneId);
    const weights = pool.map((f) => {
      let wt = f.rarity === 1 ? 56 : f.rarity === 2 ? 27 : f.rarity === 3 ? 12 : 5;
      if (f.rarity >= 3) wt *= w.rareBonus;
      if (f.weather === w.id) wt *= 1.45;
      return wt;
    });
    const total = weights.reduce((a, b) => a + b, 0);
    let roll = Math.random() * total;
    for (let i = 0; i < pool.length; i++) {
      roll -= weights[i];
      if (roll <= 0) return pool[i];
    }
    return pool[0];
  }

  function grantNormalFish(picked, z) {
    const w = getWeather();
    const isBoss = picked.rarity === 4;
    const gold = Math.round(picked.baseGold * z.goldMult * w.goldBonus * (0.9 + Math.random() * 0.25));
    giveGold(gold);
    window.GAME_EXTRA.recordCatch(isBoss);

    const isNew = !zwState.caughtNew[picked.id];
    zwState.caughtNew[picked.id] = (zwState.caughtNew[picked.id] || 0) + 1;
    writeStore(ZW_KEY, zwState);

    const bonus = [];
    if (Math.random() < w.diaChance) { giveDia(1); bonus.push("+1 KC"); }
    if (Math.random() < w.encChance) { giveEnc(1); bonus.push("+1 Đá Enchant"); }

    const rColor = isBoss ? "#facc15" : picked.rarity === 3 ? "#c084fc" : picked.rarity === 2 ? "#38bdf8" : "#cbd5e1";
    const rName = isBoss ? "BOSS" : picked.rarity === 3 ? "Hiếm" : picked.rarity === 2 ? "Khá" : "Thường";
    lastCatchCardHtml = `
      <div style="padding:16px 14px;border-radius:16px;background:rgba(15,23,42,.78);border:1px solid ${rColor}99;backdrop-filter:blur(5px)">
        <div style="font-size:44px;line-height:1">${picked.emoji}</div>
        <div style="font-size:16px;font-weight:900;margin-top:6px;color:#fff">${picked.name}</div>
        <div style="margin-top:4px;font-size:12px">
          <span style="padding:2px 8px;border-radius:999px;background:${rColor}22;color:${rColor};font-weight:800">${rName}</span>
          <span style="color:#fde047;font-weight:800;margin-left:6px">+${gold.toLocaleString("vi-VN")}v</span>
          ${isNew ? `<span style="color:#4ade80;font-weight:800;margin-left:5px">• MỚI!</span>` : ""}
        </div>
        ${bonus.length ? `<div style="font-size:11.5px;color:#7dd3fc;margin-top:4px">${bonus.join(" • ")}</div>` : ""}
      </div>
    `;
    notify(`${isBoss ? "🏆 BOSS " : ""}${picked.emoji} ${picked.name} +${gold.toLocaleString("vi-VN")}v`);
    renderSpecialMapScreen();
  }

  function startNormalReel(picked, z) {
    fishPhase = "reeling";
    const dur = picked.rarity === 4 ? 1.5 : picked.rarity === 3 ? 1.2 : 0.9;
    reelCtx = {
      picked,
      z,
      progress: 28,
      holding: false,
      lastFrame: performance.now(),
      fishPos: 50,
      fishTarget: 65,
      fishSpeed: picked.rarity === 4 ? 46 : picked.rarity === 3 ? 34 : 24,
      playerPos: 50,
      playerVel: 0,
      zoneWidth: picked.rarity === 4 ? 26 : picked.rarity === 3 ? 32 : 40,
      fillSpeed: 42 / dur,
      drainSpeed: 18
    };
    renderSpecialMapScreen();

    const tick = (now) => {
      if (!reelCtx || fishPhase !== "reeling") return;
      const dt = Math.min(0.05, Math.max(0.001, (now - reelCtx.lastFrame) / 1000));
      reelCtx.lastFrame = now;

      const diff = reelCtx.fishTarget - reelCtx.fishPos;
      if (Math.abs(diff) < 3) {
        const half = reelCtx.zoneWidth / 2;
        reelCtx.fishTarget = half + Math.random() * (100 - reelCtx.zoneWidth);
      } else {
        reelCtx.fishPos += Math.sign(diff) * reelCtx.fishSpeed * dt;
      }

      const dir = reelCtx.holding ? 1 : -1;
      reelCtx.playerVel += dir * 185 * dt;
      reelCtx.playerVel *= 0.86;
      reelCtx.playerPos += reelCtx.playerVel * dt;
      if (reelCtx.playerPos < 4) { reelCtx.playerPos = 4; reelCtx.playerVel = 0; }
      if (reelCtx.playerPos > 96) { reelCtx.playerPos = 96; reelCtx.playerVel = 0; }

      const inZone = Math.abs(reelCtx.playerPos - reelCtx.fishPos) <= reelCtx.zoneWidth / 2;
      if (inZone) reelCtx.progress += reelCtx.fillSpeed * dt;
      else reelCtx.progress -= reelCtx.drainSpeed * dt;

      const pBar = document.getElementById("exReelProg");
      const sz = document.getElementById("exReelZone");
      const pm = document.getElementById("exReelMark");
      if (pBar) pBar.style.width = `${Math.max(0, Math.min(100, reelCtx.progress))}%`;
      if (sz) {
        sz.style.left = `${reelCtx.fishPos - reelCtx.zoneWidth / 2}%`;
        sz.style.width = `${reelCtx.zoneWidth}%`;
        sz.style.background = inZone ? "rgba(74,222,128,.55)" : "rgba(248,113,113,.35)";
      }
      if (pm) pm.style.left = `${reelCtx.playerPos}%`;

      if (reelCtx.progress >= 100) {
        const fp = reelCtx.picked;
        const fz = reelCtx.z;
        clearNormalFishing();
        grantNormalFish(fp, fz);
        return;
      }
      if (reelCtx.progress <= 0) {
        const fp = reelCtx.picked;
        clearNormalFishing();
        lastCatchCardHtml = `
          <div style="padding:14px;border-radius:14px;background:rgba(127,29,29,.7);border:1px solid #f87171">
            <div style="font-size:15px;font-weight:900;color:#fecaca">💨 Cá tuột mất rồi!</div>
            <div style="font-size:12px;color:#fee2e2;margin-top:4px">${fp.name} đã kéo đứt lực. Thử lại nhé!</div>
          </div>
        `;
        notify(`💨 Tuột mất ${fp.name}!`);
        renderSpecialMapScreen();
        return;
      }
      reelRaf = requestAnimationFrame(tick);
    };
    reelRaf = requestAnimationFrame(tick);
  }

  // ===== MÀN HÌNH MAP ĐẶC BIỆT FULL-SCREEN (KHÔNG ĐÈ MENU DEV / KHÔNG LỘ SÔNG QUÊ) =====
  let mapScreen = null;
  function ensureMapScreen() {
    if (mapScreen) return mapScreen;
    // Dọn thanh đáy cũ nếu còn sót
    const oldHud = document.getElementById("extraZoneHud");
    if (oldHud) oldHud.remove();
    const oldTint = document.getElementById("extraZoneTint");
    if (oldTint) oldTint.remove();

    mapScreen = document.createElement("div");
    mapScreen.id = "extraMapScreen";
    mapScreen.style.cssText = "position:fixed;inset:0;z-index:9900;display:none;flex-direction:column;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc;overflow:hidden";
    document.body.appendChild(mapScreen);
    return mapScreen;
  }

  function buildParticlesHtml(zoneId) {
    let out = "";
    for (let i = 0; i < 16; i++) {
      const left = Math.round(Math.random() * 98);
      const delay = (Math.random() * 5).toFixed(2);
      const dur = (3.5 + Math.random() * 4).toFixed(2);
      const size = 3 + Math.round(Math.random() * 4);
      if (zoneId === "ice_abyss") {
        out += `<span class="ex-particle" style="left:${left}%;top:0;width:${size}px;height:${size}px;background:#e0f2fe;box-shadow:0 0 8px #38bdf8;animation:exDriftDown ${dur}s linear ${delay}s infinite"></span>`;
      } else if (zoneId === "magma_core") {
        out += `<span class="ex-particle" style="left:${left}%;bottom:0;width:${size}px;height:${size}px;background:#fde047;box-shadow:0 0 10px #f97316;animation:exDriftUp ${dur}s linear ${delay}s infinite"></span>`;
      } else if (zoneId === "void_trench") {
        const top = Math.round(Math.random() * 58);
        out += `<span class="ex-particle" style="left:${left}%;top:${top}%;width:${size}px;height:${size}px;background:#e879f9;box-shadow:0 0 10px #c084fc;animation:exTwinkle ${dur}s ease-in-out ${delay}s infinite"></span>`;
      } else {
        out += `<span class="ex-particle" style="left:${left}%;bottom:0;width:${size}px;height:${size}px;background:#fef08a;box-shadow:0 0 10px #4ade80;animation:exDriftUp ${dur}s linear ${delay}s infinite"></span>`;
      }
    }
    return out;
  }

  function renderSpecialMapScreen() {
    const scr = ensureMapScreen();
    const active = zwState.inZoneId ? NEW_ZONES.find((z) => z.id === zwState.inZoneId) : null;
    if (!active) {
      scr.style.display = "none";
      return;
    }

    const sch = getTimeSchedule();
    const w = getWeather();
    const rod = getEquippedSecretRod();
    const caught = countCaughtInZone(active.id);
    const sec = SECRET_BOSSES[active.id];

    scr.style.display = "flex";
    scr.style.background = active.bgCss;
    scr.innerHTML = `
      <div style="position:relative;z-index:2;padding:12px 12px 8px;display:flex;justify-content:space-between;align-items:center;gap:8px;background:rgba(2,6,23,.55);backdrop-filter:blur(6px);border-bottom:1px solid ${active.color}55">
        <div style="min-width:0">
          <div style="font-size:15px;font-weight:900;color:${active.color}">${active.icon} ${active.name}</div>
          <div style="font-size:11px;color:#e2e8f0;margin-top:2px">Còn <b id="exMapTimer" style="color:#fde047">${fmtMMSS(sch.remainSec)}</b> • Đã câu ${caught}/200 • x${active.goldMult} vàng</div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" id="exMapDexBtn" style="padding:6px 10px;border:1px solid ${active.color}66;border-radius:9px;background:rgba(15,23,42,.85);color:#fff;font-size:11.5px;font-weight:700">📖 Sổ</button>
          <button type="button" id="exMapLeaveBtn" style="padding:6px 11px;border:0;border-radius:9px;background:#dc2626;color:#fff;font-size:11.5px;font-weight:800">Rời map</button>
        </div>
      </div>

      <div style="position:relative;z-index:2;padding:7px 12px;display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;background:rgba(2,6,23,.32);font-size:11px">
        <span>${w.icon} <b>${w.name}</b> • ${rod ? `🎣 <b style="color:${rod.glow}">${rod.rodName}</b>` : "Chưa lắp cần Secret"}</span>
        <span style="color:${sec.glow};font-weight:700">Secret: ${sec.name} (1%)</span>
      </div>

      <div style="position:relative;flex:1;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:12px">
        <div style="position:absolute;inset:0;z-index:0">${active.sceneSvg}</div>
        <div style="position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none">${buildParticlesHtml(active.id)}</div>

        <div style="position:relative;z-index:3;width:100%;max-width:370px;text-align:center">
          ${zwState.npcActive ? `
            <div style="margin-bottom:10px;padding:8px 11px;border-radius:12px;background:rgba(88,28,135,.72);border:1px solid #c084fc;display:flex;justify-content:space-between;align-items:center;gap:8px;backdrop-filter:blur(4px)">
              <div style="text-align:left">
                <div style="font-size:12px;font-weight:800;color:#f3e8ff">🧙 ${zwState.npcName}</div>
                <div style="font-size:10.5px;color:#e9d5ff">Đạo cụ Triệu Hồi Secret (100%)</div>
              </div>
              <button type="button" id="exMapNpcBuy" style="padding:6px 10px;border:0;border-radius:8px;background:#a855f7;color:#fff;font-size:11px;font-weight:800;white-space:nowrap">Mua ${SUMMON_COST_DIA} KC</button>
            </div>
          ` : ""}

          ${fishPhase === "waiting" ? `
            <div style="padding:20px 14px;border-radius:16px;background:rgba(2,6,23,.65);border:1px solid ${active.color}88;backdrop-filter:blur(5px)">
              <div class="ex-bobber">🎣</div>
              <div style="font-size:15px;font-weight:900;color:#e0f2fe;margin-top:6px">Đang chờ cá cắn câu...</div>
              <div style="font-size:11.5px;color:#cbd5e1;margin-top:4px">Đừng bấm vội — chờ phao rung lên hãy giật cần!</div>
            </div>
          ` : fishPhase === "bite" ? `
            <div style="padding:20px 14px;border-radius:16px;background:rgba(120,53,15,.82);border:2px solid #facc15;backdrop-filter:blur(5px);box-shadow:0 0 28px #facc1566">
              <div class="ex-bobber-bite">❗</div>
              <div style="font-size:17px;font-weight:900;color:#fde047;margin-top:6px">${pendingIsSecret ? "BÓNG KHỔNG LỒ ĐANG CẮN CÂU!" : "CÁ CẮN CÂU!"}</div>
              <div style="font-size:12px;color:#fef3c7;margin-top:4px">Bấm nút <b>GIẬT CẦN NGAY</b> bên dưới!</div>
            </div>
          ` : fishPhase === "reeling" && reelCtx ? `
            <div style="padding:16px 14px;border-radius:16px;background:rgba(15,23,42,.86);border:2px solid #38bdf8;backdrop-filter:blur(6px)">
              <div style="font-size:13px;font-weight:900;color:#7dd3fc">🎣 ĐANG KÉO CÁ LÊN...</div>
              <div style="font-size:11px;color:#cbd5e1;margin-top:2px">Giữ nút dưới để thanh trắng nằm trong ô xanh</div>
              <div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:10px">
                <div id="exReelProg" style="height:100%;width:${reelCtx.progress}%;background:linear-gradient(90deg,#38bdf8,#4ade80)"></div>
              </div>
              <div style="position:relative;height:28px;border-radius:10px;background:#020617;border:2px solid #475569;overflow:hidden;margin-top:10px">
                <div id="exReelZone" style="position:absolute;top:0;bottom:0;left:35%;width:30%;background:rgba(74,222,128,.45);border-left:2px solid #4ade80;border-right:2px solid #4ade80"></div>
                <div id="exReelMark" style="position:absolute;top:2px;bottom:2px;left:50%;width:12px;margin-left:-6px;border-radius:5px;background:#fff;box-shadow:0 0 10px #fff"></div>
              </div>
            </div>
          ` : (lastCatchCardHtml || `
            <div style="padding:18px 14px;border-radius:16px;background:rgba(2,6,23,.58);border:1px solid ${active.color}55;backdrop-filter:blur(5px)">
              <div style="font-size:38px">${active.icon}</div>
              <div style="font-size:14px;font-weight:800;margin-top:6px">Mặt nước đang dậy sóng...</div>
              <div style="font-size:11.5px;color:#cbd5e1;margin-top:3px">Bấm <b>THẢ CÂU</b> bên dưới để câu cá riêng của ${active.name}</div>
            </div>
          `)}
        </div>
      </div>

      <div style="position:relative;z-index:3;padding:12px 14px 16px;background:rgba(2,6,23,.78);border-top:1px solid ${active.color}44;display:flex;gap:8px">
        <button type="button" id="exMapCastBtn" class="ex-hold-btn" style="flex:1;padding:14px 16px;border:0;border-radius:13px;background:${fishPhase === "bite" ? "linear-gradient(90deg,#f59e0b,#ef4444)" : fishPhase === "reeling" ? "linear-gradient(90deg,#0ea5e9,#22c55e)" : fishPhase === "waiting" ? "#334155" : `linear-gradient(90deg, ${active.color}, #facc15)`};color:${fishPhase === "waiting" || fishPhase === "bite" ? "#fff" : "#020617"};font-size:15px;font-weight:900;letter-spacing:.4px;box-shadow:0 4px 18px ${active.color}55">
          ${fishPhase === "waiting" ? "⏳ ĐANG CHỜ (Bấm để thu cần)" : fishPhase === "bite" ? "⚡ GIẬT CẦN NGAY!" : fishPhase === "reeling" ? "GIỮ ĐỂ KÉO CÁ" : zwState.summonArmed ? "✨ THẢ CÂU TRIỆU HỒI SECRET" : "🎣 THẢ CÂU"}
        </button>
        ${zwState.summonTickets > 0 ? `
          <button type="button" id="exMapArmBtn" style="padding:0 12px;border:0;border-radius:13px;background:${zwState.summonArmed ? "#16a34a" : "#7e22ce"};color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap">
            ${zwState.summonArmed ? "✔ Đã bật" : `Triệu hồi (${zwState.summonTickets})`}
          </button>
        ` : ""}
      </div>
    `;

    scr.querySelector("#exMapLeaveBtn").onclick = () => window.GAME_EXTRA.toggleZone(active.id);
    scr.querySelector("#exMapDexBtn").onclick = () => window.GAME_EXTRA.openDex();
    const castBtn = scr.querySelector("#exMapCastBtn");
    if (fishPhase === "reeling") {
      const setReelHold = (v) => { if (reelCtx) reelCtx.holding = v; };
      castBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); setReelHold(true); });
      castBtn.addEventListener("pointerup", () => setReelHold(false));
      castBtn.addEventListener("pointercancel", () => setReelHold(false));
      castBtn.addEventListener("pointerleave", () => setReelHold(false));
      castBtn.addEventListener("touchstart", (e) => { e.preventDefault(); setReelHold(true); }, { passive: false });
      castBtn.addEventListener("touchend", () => setReelHold(false));
    } else {
      castBtn.onclick = () => window.GAME_EXTRA.castNewZone();
    }
    const npcBuy = scr.querySelector("#exMapNpcBuy");
    if (npcBuy) npcBuy.onclick = () => window.GAME_EXTRA.buySummonItem();
    const armBtn = scr.querySelector("#exMapArmBtn");
    if (armBtn) armBtn.onclick = () => window.GAME_EXTRA.toggleArmSummon();
  }

  // ===== Dữ liệu Điểm Danh / Nhiệm Vụ / Chợ / Giftcode =====
  const WEEKLY_GOALS = [
    { id: "c50", title: "Câu 50 cá / tuần", field: "catchCount", target: 50, rewardGold: 15000 },
    { id: "b5",  title: "Hạ 5 Boss / tuần",  field: "bossCount",  target: 5,  rewardGold: 25000 }
  ];
  const MARKET_ITEMS = [
    { id: "bm_dia", name: "Túi 5 Kim Cương",           cost: 8000,  limit: 2, type: "dia", amount: 5 },
    { id: "bm_enc", name: "Túi 2 Đá Enchant",          cost: 12000, limit: 1, type: "enc", amount: 2 },
    { id: "bm_mix", name: "Hộp Chợ Đen (3 KC + 1 Đá)", cost: 10000, limit: 1, type: "mix", dia: 3, enc: 1 }
  ];
  const CHECKIN_REWARDS = [
    { day: 1, label: "3.000 vàng", gold: 3000, dia: 0, enc: 0 },
    { day: 2, label: "5 KC", gold: 0, dia: 5, enc: 0 },
    { day: 3, label: "6.000 vàng", gold: 6000, dia: 0, enc: 0 },
    { day: 4, label: "1 Đá Enchant", gold: 0, dia: 0, enc: 1 },
    { day: 5, label: "10 KC", gold: 0, dia: 10, enc: 0 },
    { day: 6, label: "12.000 vàng", gold: 12000, dia: 0, enc: 0 },
    { day: 7, label: "15 KC + 2 Đá", gold: 0, dia: 15, enc: 2 }
  ];
  const GIFTCODES = {
    "TANTHU":   { gold: 10000, dia: 5, enc: 0, note: "+10.000 vàng & +5 KC" },
    "THOSAN":   { gold: 0, dia: 10, enc: 1, note: "+10 KC & +1 Đá Enchant" },
    "CUOITUAN": { gold: 20000, dia: 5, enc: 1, note: "+20.000 vàng, +5 KC & +1 Đá" }
  };

  // ===== HỆ THỐNG COMBAT SECRET 2 GIAI ĐOẠN =====
  // Phase 1: Giật 4 nhịp (QTE Hook) -> Hoạt ảnh Boss trồi lên ->
  // Phase 2: Giữ thanh cân bằng + Bấm nút ngẫu nhiên gây Dame + Boss tung kỹ năng lên thanh giữ + Đồng hồ giới hạn!
  let combatCtx = null;
  let combatOverlay = null;
  let combatRaf = null;

  function ensureCombatOverlay() {
    if (combatOverlay) return combatOverlay;
    combatOverlay = document.createElement("div");
    combatOverlay.id = "extraQteOverlay";
    combatOverlay.style.cssText = "position:fixed;inset:0;z-index:10120;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,.94);padding:12px;font-family:system-ui,-apple-system,sans-serif;color:#f8fafc";
    document.body.appendChild(combatOverlay);
    return combatOverlay;
  }

  function closeCombat() {
    if (combatRaf) { cancelAnimationFrame(combatRaf); combatRaf = null; }
    combatCtx = null;
    if (combatOverlay) combatOverlay.style.display = "none";
  }

  function finishSecretCombat(success, reason, secret, bonusGoldMult = 1, bonusDropMult = 1) {
    closeCombat();
    if (!success) {
      lastCatchCardHtml = `
        <div style="padding:14px;border-radius:14px;background:rgba(127,29,29,.78);border:1px solid #f87171">
          <div style="font-size:15px;font-weight:900;color:#fecaca">💥 ĐỨT DÂY CÂU!</div>
          <div style="font-size:12px;color:#fee2e2;margin-top:4px">${secret.name} đã thoát (${reason})!</div>
        </div>
      `;
      notify(`💥 ĐỨT DÂY! ${secret.name} thoát mất (${reason})!`);
      renderSpecialMapScreen();
      return;
    }

    const z = NEW_ZONES.find((x) => x.id === secret.zone) || NEW_ZONES[0];
    const w = getWeather();
    const gold = Math.round(secret.baseGold * z.goldMult * w.goldBonus * bonusGoldMult);
    giveGold(gold);
    window.GAME_EXTRA.recordCatch(true);

    zwState.caughtSecret[secret.id] = (zwState.caughtSecret[secret.id] || 0) + 1;
    zwState.shards[secret.shardId] = (zwState.shards[secret.shardId] || 0) + 1;
    writeStore(ZW_KEY, zwState);

    const diaAdd = 15 * bonusDropMult;
    const encAdd = 2 * bonusDropMult;
    giveDia(diaAdd);
    giveEnc(encAdd);

    lastCatchCardHtml = `
      <div style="padding:14px;border-radius:16px;background:rgba(15,23,42,.82);border:2px solid ${secret.glow};box-shadow:0 0 24px ${secret.glow}55">
        <div style="font-size:11px;font-weight:900;color:#fde047;letter-spacing:.6px">👑 HẠ GỤC BOSS SECRET!</div>
        <div class="ex-svg-wrap" style="--ex-glow:${secret.glow};width:96px;height:96px;margin-top:4px">${secret.svg}</div>
        <div style="font-size:16px;font-weight:900;color:${secret.glow}">${secret.name}</div>
        <div style="font-size:12px;color:#fde047;margin-top:4px">+${gold.toLocaleString("vi-VN")}v • +${diaAdd} KC • +${encAdd} Đá</div>
        <div style="font-size:12px;color:#4ade80;margin-top:2px">+1 ${secret.shardIcon} ${secret.shardName} (${zwState.shards[secret.shardId]}/3)</div>
      </div>
    `;
    notify(`👑 HẠ GỤC ${secret.name}! +${gold.toLocaleString("vi-VN")}v • +1 ${secret.shardName}!`);
    renderSpecialMapScreen();
  }

  // Giai đoạn 1: Giật 4 nhịp để kéo Boss lú đầu lên
  function startSecretCombat(secret) {
    if (combatCtx) return;
    ensureCombatOverlay();
    combatOverlay.style.display = "flex";

    combatCtx = {
      phase: "hook",
      secret,
      hits: 0,
      hitsNeed: secret.qteHits,
      windowMs: secret.qteWindowMs,
      deadline: performance.now() + secret.qteWindowMs,
      btnX: 50,
      btnY: 52
    };

    const renderHook = () => {
      if (!combatCtx || combatCtx.phase !== "hook") return;
      const s = combatCtx.secret;
      combatOverlay.innerHTML = `
        <div style="width:100%;max-width:390px;background:#0f172a;border:2px solid ${s.glow};border-radius:18px;padding:14px;box-shadow:0 0 36px ${s.glow}55">
          <div style="text-align:center">
            <div style="display:inline-block;padding:3px 10px;border-radius:999px;background:${s.glow}22;border:1px solid ${s.glow};color:${s.glow};font-size:11px;font-weight:900">GIAI ĐOẠN 1/2: GIẬT CẦN!</div>
            <div style="font-size:17px;font-weight:900;margin-top:6px">Cá Secret đang cắn câu!</div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:2px">Giật kịp <b>${combatCtx.hits}/${combatCtx.hitsNeed}</b> nhịp để kéo nó trồi lên!</div>
          </div>
          <div style="height:11px;border-radius:999px;background:#1e293b;overflow:hidden;margin-top:10px;border:1px solid #334155">
            <div id="exHookBar" style="height:100%;width:100%;background:${s.glow}"></div>
          </div>
          <div style="position:relative;height:185px;margin-top:12px;border-radius:14px;background:#020617;border:1px dashed ${s.glow}66;overflow:hidden">
            <button type="button" id="exHookBtn" style="position:absolute;left:${combatCtx.btnX}%;top:${combatCtx.btnY}%;transform:translate(-50%,-50%);padding:14px 22px;border:0;border-radius:12px;background:${s.glow};color:#020617;font-size:15px;font-weight:900;box-shadow:0 0 20px ${s.glow};cursor:pointer;white-space:nowrap">⚡ GIẬT (${combatCtx.hits + 1}/${combatCtx.hitsNeed})</button>
          </div>
        </div>
      `;
      combatOverlay.querySelector("#exHookBtn").onclick = () => {
        if (!combatCtx || combatCtx.phase !== "hook") return;
        combatCtx.hits++;
        if (combatCtx.hits >= combatCtx.hitsNeed) {
          startBossRiseTransition(secret);
          return;
        }
        combatCtx.deadline = performance.now() + combatCtx.windowMs;
        combatCtx.btnX = 24 + Math.random() * 52;
        combatCtx.btnY = 25 + Math.random() * 50;
        renderHook();
      };
    };

    renderHook();
    const hookTick = () => {
      if (!combatCtx || combatCtx.phase !== "hook") return;
      const t = performance.now();
      if (t >= combatCtx.deadline) {
        finishSecretCombat(false, "giật cần hụt nhịp", secret);
        return;
      }
      const bar = combatOverlay.querySelector("#exHookBar");
      if (bar) bar.style.width = `${Math.max(0, ((combatCtx.deadline - t) / combatCtx.windowMs) * 100)}%`;
      combatRaf = requestAnimationFrame(hookTick);
    };
    combatRaf = requestAnimationFrame(hookTick);
  }

  // Hoạt ảnh chuyển cảnh: Boss trồi đầu lên từ mặt nước
  function startBossRiseTransition(secret) {
    if (combatRaf) { cancelAnimationFrame(combatRaf); combatRaf = null; }
    combatCtx = { phase: "rise", secret };
    combatOverlay.innerHTML = `
      <div style="width:100%;max-width:390px;background:#0f172a;border:2px solid ${secret.glow};border-radius:18px;padding:18px 14px;text-align:center;position:relative;overflow:hidden;box-shadow:0 0 42px ${secret.glow}77">
        <div style="font-size:12px;font-weight:900;color:#fde047;letter-spacing:1px">⚠ QUÁI VẬT ĐANG TRỒI LÊN!</div>
        <div style="position:relative;height:175px;margin-top:8px;border-radius:14px;background:linear-gradient(180deg,#020617 0%,${secret.glow}22 65%,${secret.glow}55 100%);overflow:hidden;display:flex;align-items:center;justify-content:center">
          <div class="ex-splash-ring"></div>
          <div class="ex-svg-wrap ex-rise" style="--ex-glow:${secret.glow}">${secret.svg}</div>
        </div>
        <div style="font-size:20px;font-weight:900;color:${secret.glow};margin-top:10px">${secret.name}</div>
        <div style="font-size:12px;color:#e2e8f0;margin-top:4px">Chuẩn bị: GIỮ thanh cân bằng + BẤM nút tấn công!</div>
      </div>
    `;
    setTimeout(() => {
      if (combatCtx && combatCtx.phase === "rise") {
        startPhase2Combat(secret);
      }
    }, 1500);
  }

  // Giai đoạn 2: Thanh giữ dây + Nút đánh ngẫu nhiên gây Dame + Boss tung kỹ năng lên thanh giữ
  function startPhase2Combat(secret) {
    if (combatRaf) { cancelAnimationFrame(combatRaf); combatRaf = null; }

    const st = {
      phase: "fight",
      secret,
      hp: secret.bossHp,
      maxHp: secret.bossHp,
      timeLeft: secret.combatSec,
      line: 100, // 0 -> đứt dây
      holding: false,
      playerPos: 50,
      playerVel: 0,
      zonePos: 50,
      zoneWidth: 28,
      zoneTarget: 72,
      zoneSpeed: 26,
      lastFrame: performance.now(),
      bossSkillTimer: secret.bossSkillInterval,
      bossSkillEffect: null, // "freeze" | "shrink" | "reverse" | "knock"
      bossSkillLeft: 0,
      playerFreezeShield: 0,
      bonusGoldMult: 1,
      bonusDropMult: 1,
      atkBtnTimer: 0.4,
      atkBtnPos: null, // {x, y, dmg, crit, ttl}
      bannerText: ""
    };
    combatCtx = st;

    combatOverlay.innerHTML = `
      <div style="width:100%;max-width:400px;background:#0f172a;border:2px solid ${secret.glow};border-radius:18px;padding:12px;box-shadow:0 0 40px ${secret.glow}55;user-select:none">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:800">
          <span style="color:${secret.glow}">👑 ${secret.name}</span>
          <span id="exCbTime" style="color:#fde047">⏱ ${st.timeLeft.toFixed(1)}s</span>
        </div>

        <div style="margin-top:5px">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#fca5a5"><span>HP Boss</span><span id="exCbHpTxt">${st.hp}/${st.maxHp}</span></div>
          <div style="height:10px;border-radius:999px;background:#1e293b;overflow:hidden;border:1px solid #7f1d1d">
            <div id="exCbHpBar" style="height:100%;width:100%;background:linear-gradient(90deg,#ef4444,#f97316)"></div>
          </div>
        </div>

        <div id="exCbArena" style="position:relative;height:155px;margin-top:8px;border-radius:14px;background:radial-gradient(circle at 50% 60%, ${secret.glow}33, #020617 75%);border:1px solid ${secret.glow}55;overflow:hidden;display:flex;align-items:center;justify-content:center">
          <div id="exCbBossSvg" class="ex-svg-wrap" style="--ex-glow:${secret.glow};width:120px;height:120px">${secret.svg}</div>
          <div id="exCbBanner" style="position:absolute;top:6px;left:50%;transform:translateX(-50%);padding:3px 10px;border-radius:999px;background:rgba(15,23,42,.88);border:1px solid #fde047;color:#fde047;font-size:10.5px;font-weight:900;white-space:nowrap;display:none"></div>
          <button type="button" id="exCbAtkBtn" style="position:absolute;display:none;transform:translate(-50%,-50%);padding:9px 13px;border:2px solid #fff;border-radius:12px;background:#ef4444;color:#fff;font-size:12.5px;font-weight:900;box-shadow:0 0 18px #f97316;cursor:pointer;z-index:10">⚔ ĐÁNH</button>
        </div>

        <div style="margin-top:8px">
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#93c5fd">
            <span>Độ bền dây (ngoài ô sẽ tụt!)</span>
            <span id="exCbLineTxt">100%</span>
          </div>
          <div style="height:8px;border-radius:999px;background:#1e293b;overflow:hidden">
            <div id="exCbLineBar" style="height:100%;width:100%;background:#4ade80"></div>
          </div>
        </div>

        <div style="margin-top:8px">
          <div style="font-size:10.5px;color:#e2e8f0;margin-bottom:3px;display:flex;justify-content:space-between">
            <span id="exCbBarStatus">Giữ nút dưới để đưa thanh trắng vào ô sáng</span>
            <span id="exCbBossCd" style="color:#c084fc">Skill: ${Math.ceil(st.bossSkillTimer)}s</span>
          </div>
          <div id="exCbTrack" style="position:relative;height:30px;border-radius:10px;background:#020617;border:2px solid #475569;overflow:hidden">
            <div id="exCbSafeZone" style="position:absolute;top:0;bottom:0;left:36%;width:28%;background:rgba(74,222,128,.45);border-left:2px solid #4ade80;border-right:2px solid #4ade80"></div>
            <div id="exCbPlayerMark" style="position:absolute;top:2px;bottom:2px;left:50%;width:12px;margin-left:-6px;border-radius:5px;background:#fff;box-shadow:0 0 12px #fff"></div>
          </div>
        </div>

        <div style="display:flex;gap:8px;margin-top:10px">
          <button type="button" id="exCbHoldBtn" class="ex-hold-btn" style="flex:1;padding:14px 12px;border:0;border-radius:12px;background:linear-gradient(90deg,#0ea5e9,#22c55e);color:#020617;font-size:15px;font-weight:900">GIỮ DÂY</button>
          <button type="button" id="exCbSkillBtn" style="padding:0 12px;border:1px solid #334155;border-radius:12px;background:#1e293b;color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap">Kỹ năng</button>
        </div>
      </div>
    `;

    const arena = combatOverlay.querySelector("#exCbArena");
    const atkBtn = combatOverlay.querySelector("#exCbAtkBtn");
    const holdBtn = combatOverlay.querySelector("#exCbHoldBtn");
    const skBtn = combatOverlay.querySelector("#exCbSkillBtn");
    const bossSvg = combatOverlay.querySelector("#exCbBossSvg");
    const banner = combatOverlay.querySelector("#exCbBanner");
    const track = combatOverlay.querySelector("#exCbTrack");

    const setHold = (val) => { st.holding = val; holdBtn.style.filter = val ? "brightness(1.22)" : "none"; };
    holdBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); setHold(true); });
    holdBtn.addEventListener("pointerup", () => setHold(false));
    holdBtn.addEventListener("pointercancel", () => setHold(false));
    holdBtn.addEventListener("pointerleave", () => setHold(false));
    holdBtn.addEventListener("touchstart", (e) => { e.preventDefault(); setHold(true); }, { passive: false });
    holdBtn.addEventListener("touchend", () => setHold(false));

    const showDmg = (xPct, yPct, txt, color = "#fde047") => {
      const pop = document.createElement("div");
      pop.className = "ex-dmg-float";
      pop.style.left = `${xPct}%`;
      pop.style.top = `${yPct}%`;
      pop.style.color = color;
      pop.textContent = txt;
      arena.appendChild(pop);
      setTimeout(() => pop.remove(), 700);
    };

    const showBanner = (txt, color = "#fde047") => {
      st.bannerText = txt;
      banner.textContent = txt;
      banner.style.color = color;
      banner.style.borderColor = color;
      banner.style.display = "block";
    };

    atkBtn.onclick = () => {
      if (!combatCtx || st.phase !== "fight" || !st.atkBtnPos) return;
      const dmg = st.atkBtnPos.dmg;
      const bx = st.atkBtnPos.x;
      const by = st.atkBtnPos.y;
      st.hp = Math.max(0, st.hp - dmg);
      st.atkBtnPos = null;
      st.atkBtnTimer = 0.55 + Math.random() * 0.55;
      atkBtn.style.display = "none";

      bossSvg.classList.remove("ex-hit"); void bossSvg.offsetWidth; bossSvg.classList.add("ex-hit");
      showDmg(bx, by, `-${dmg}`, dmg >= 26 ? "#fb923c" : "#fde047");

      if (st.hp <= 0) {
        finishSecretCombat(true, "", secret, st.bonusGoldMult, st.bonusDropMult);
      }
    };

    const updateSkillBtnUI = () => {
      const rod = getEquippedSecretRod();
      if (!rod) {
        skBtn.disabled = true;
        skBtn.textContent = "Chưa có cần";
        skBtn.style.opacity = "0.5";
        return;
      }
      const cdLeft = Math.max(0, Math.ceil(((rodCooldownUntil[rod.rodId] || 0) - Date.now()) / 1000));
      if (cdLeft > 0) {
        skBtn.disabled = true;
        skBtn.textContent = `⏳ ${cdLeft}s`;
        skBtn.style.opacity = "0.6";
        skBtn.style.borderColor = "#334155";
      } else {
        skBtn.disabled = false;
        skBtn.textContent = `✨ ${rod.skillName}`;
        skBtn.style.opacity = "1";
        skBtn.style.borderColor = rod.glow;
      }
    };

    skBtn.onclick = () => {
      const rod = getEquippedSecretRod();
      if (!rod || !combatCtx || st.phase !== "fight") return;
      if ((rodCooldownUntil[rod.rodId] || 0) > Date.now()) return;
      rodCooldownUntil[rod.rodId] = Date.now() + rod.skillCd * 1000;

      if (rod.rodId === "rod_ice") {
        st.playerFreezeShield = 2.0;
        if (st.bossSkillEffect === "freeze") { st.bossSkillEffect = null; st.bossSkillLeft = 0; }
        showBanner("❄ CẦN HÀN BĂNG: Khóa tụt dây 2s!", "#38bdf8");
      } else if (rod.rodId === "rod_magma") {
        st.hp = Math.max(0, st.hp - 28);
        st.bonusGoldMult = Math.max(st.bonusGoldMult, 1.3);
        showDmg(50, 42, "-28 🔥", "#fb923c");
        showBanner("🔥 THIÊU ĐỐT: -28 HP & +30% vàng!", "#fb923c");
        if (st.hp <= 0) { finishSecretCombat(true, "", secret, st.bonusGoldMult, st.bonusDropMult); return; }
      } else if (rod.rodId === "rod_void") {
        st.zoneWidth = Math.min(44, st.zoneWidth + 14);
        if (st.bossSkillEffect === "reverse") { st.bossSkillEffect = null; st.bossSkillLeft = 0; }
        showBanner("🔮 BẺ CONG: Mở rộng ô an toàn!", "#c084fc");
      } else if (rod.rodId === "rod_jade") {
        st.line = Math.min(100, st.line + 25);
        st.bonusGoldMult = Math.max(st.bonusGoldMult, 2);
        st.bonusDropMult = Math.max(st.bonusDropMult, 2);
        showBanner("💠 LONG UY: +25% dây, x2 vàng & quà!", "#4ade80");
      }
      updateSkillBtnUI();
    };

    const tick = (now) => {
      if (!combatCtx || st.phase !== "fight") return;
      const dt = Math.min(0.05, Math.max(0.001, (now - st.lastFrame) / 1000));
      st.lastFrame = now;

      st.timeLeft -= dt;
      if (st.timeLeft <= 0) { finishSecretCombat(false, "hết thời gian", secret); return; }
      if (st.playerFreezeShield > 0) st.playerFreezeShield = Math.max(0, st.playerFreezeShield - dt);

      // Boss skill timer
      if (st.bossSkillLeft > 0) {
        st.bossSkillLeft -= dt;
        if (st.bossSkillLeft <= 0) {
          st.bossSkillEffect = null;
          st.zoneWidth = 28;
          st.zoneSpeed = 26;
          banner.style.display = "none";
          track.style.borderColor = "#475569";
        }
      } else {
        st.bossSkillTimer -= dt;
        if (st.bossSkillTimer <= 0) {
          st.bossSkillTimer = secret.bossSkillInterval;
          st.bossSkillEffect = secret.bossSkillType;
          if (secret.bossSkillType === "freeze") {
            st.bossSkillLeft = 1.8;
            track.style.borderColor = "#38bdf8";
            showBanner(`❄ ${secret.bossSkillName}: ĐÓNG BĂNG THANH!`, "#38bdf8");
          } else if (secret.bossSkillType === "shrink") {
            st.bossSkillLeft = 2.5;
            st.zoneWidth = 17;
            st.zoneSpeed = 48;
            track.style.borderColor = "#f97316";
            showBanner(`🔥 ${secret.bossSkillName}: THU NHỎ Ô!`, "#fb923c");
          } else if (secret.bossSkillType === "reverse") {
            st.bossSkillLeft = 2.4;
            track.style.borderColor = "#c084fc";
            showBanner(`🔮 ${secret.bossSkillName}: ĐẢO NGƯỢC NÚT GIỮ!`, "#c084fc");
          } else if (secret.bossSkillType === "knock") {
            st.bossSkillLeft = 2.0;
            st.playerPos = st.zonePos > 50 ? 12 : 88;
            st.playerVel = 0;
            track.style.borderColor = "#4ade80";
            showBanner(`💠 ${secret.bossSkillName}: ĐÁNH LỆCH THANH!`, "#4ade80");
          }
        }
      }

      // Di chuyển vùng an toàn (target zone)
      const diffZ = st.zoneTarget - st.zonePos;
      if (Math.abs(diffZ) < 2.5) {
        const half = st.zoneWidth / 2;
        st.zoneTarget = half + Math.random() * (100 - st.zoneWidth);
      } else {
        st.zonePos += Math.sign(diffZ) * st.zoneSpeed * dt;
      }
      st.zonePos = Math.max(st.zoneWidth / 2, Math.min(100 - st.zoneWidth / 2, st.zonePos));

      // Di chuyển thanh người chơi
      if (st.bossSkillEffect === "freeze") {
        // Bị đóng băng hoàn toàn không kéo được
        st.playerVel = 0;
      } else {
        const dir = st.holding ? 1 : -1;
        const rev = st.bossSkillEffect === "reverse" ? -1 : 1;
        st.playerVel += dir * rev * 165 * dt;
        st.playerVel *= 0.88;
        st.playerPos += st.playerVel * dt;
        if (st.playerPos < 3) { st.playerPos = 3; st.playerVel = 0; }
        if (st.playerPos > 97) { st.playerPos = 97; st.playerVel = 0; }
      }

      // Kiểm tra trong hay ngoài vùng an toàn
      const inZone = Math.abs(st.playerPos - st.zonePos) <= st.zoneWidth / 2;
      if (inZone) {
        st.line = Math.min(100, st.line + 12 * dt);
      } else if (st.playerFreezeShield <= 0) {
        const drain = st.bossSkillEffect === "knock" ? 28 : st.bossSkillEffect === "freeze" ? 20 : 19;
        st.line = Math.max(0, st.line - drain * dt);
      }
      if (st.line <= 0) { finishSecretCombat(false, "độ bền dây về 0%", secret); return; }

      // Sinh nút tấn công ngẫu nhiên
      if (st.atkBtnPos) {
        st.atkBtnPos.ttl -= dt;
        if (st.atkBtnPos.ttl <= 0) {
          st.atkBtnPos = null;
          atkBtn.style.display = "none";
          st.atkBtnTimer = 0.45 + Math.random() * 0.4;
        }
      } else {
        st.atkBtnTimer -= dt;
        if (st.atkBtnTimer <= 0) {
          const crit = Math.random() < 0.25;
          const x = 18 + Math.random() * 64;
          const y = 26 + Math.random() * 52;
          st.atkBtnPos = { x, y, dmg: crit ? 28 : 16, crit, ttl: 2.0 };
          atkBtn.style.left = `${x}%`;
          atkBtn.style.top = `${y}%`;
          atkBtn.style.background = crit ? "#f59e0b" : "#ef4444";
          atkBtn.textContent = crit ? "💥 CHÍ MẠNG!" : "⚔ ĐÁNH";
          atkBtn.style.display = "block";
        }
      }

      // Cập nhật DOM
      combatOverlay.querySelector("#exCbTime").textContent = `⏱ ${st.timeLeft.toFixed(1)}s`;
      combatOverlay.querySelector("#exCbHpTxt").textContent = `${st.hp}/${st.maxHp}`;
      combatOverlay.querySelector("#exCbHpBar").style.width = `${(st.hp / st.maxHp) * 100}%`;
      combatOverlay.querySelector("#exCbLineTxt").textContent = `${Math.round(st.line)}%`;
      const lb = combatOverlay.querySelector("#exCbLineBar");
      lb.style.width = `${st.line}%`;
      lb.style.background = st.line > 50 ? "#4ade80" : st.line > 25 ? "#facc15" : "#ef4444";

      const sz = combatOverlay.querySelector("#exCbSafeZone");
      sz.style.left = `${st.zonePos - st.zoneWidth / 2}%`;
      sz.style.width = `${st.zoneWidth}%`;
      sz.style.background = inZone ? "rgba(74,222,128,.55)" : "rgba(248,113,113,.35)";

      const pm = combatOverlay.querySelector("#exCbPlayerMark");
      pm.style.left = `${st.playerPos}%`;
      pm.style.background = st.bossSkillEffect === "freeze" ? "#7dd3fc" : "#fff";

      combatOverlay.querySelector("#exCbBarStatus").textContent =
        st.bossSkillEffect === "freeze" ? "❄ THANH ĐÃ BỊ ĐÓNG BĂNG!" :
        st.bossSkillEffect === "reverse" ? "🔮 ĐANG ĐẢO NGƯỢC NÚT GIỮ!" :
        inZone ? "✅ Đang giữ tốt — hãy bấm nút ĐÁNH!" : "⚠ Đang lệch ô — dây đang tụt!";
      combatOverlay.querySelector("#exCbBossCd").textContent = st.bossSkillLeft > 0 ? `Hiệu ứng: ${st.bossSkillLeft.toFixed(1)}s` : `Skill: ${Math.ceil(st.bossSkillTimer)}s`;
      updateSkillBtnUI();

      combatRaf = requestAnimationFrame(tick);
    };
    combatRaf = requestAnimationFrame(tick);
  }

  // ===== Modal Tiện Ích & Sổ 800 =====
  let dexOpen = false;
  let dexZone = "all";
  let dexQuery = "";
  let dexPage = 0;
  const DEX_PAGE_SIZE = 20;
  let modal = null;

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "extraModalOverlay";
    modal.style.cssText = "position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,.85);padding:12px";
    modal.innerHTML = `<div id="extraModalCard" style="width:100%;max-width:430px;max-height:88vh;overflow:auto;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);border-radius:14px;padding:14px;font-family:system-ui,-apple-system,sans-serif"></div>`;
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
    document.body.appendChild(modal);
    return modal;
  }

  function renderDexView(card) {
    const q = dexQuery.trim().toLowerCase();
    const secretItems = ALL_SECRETS.filter((s) => (dexZone === "all" || s.zone === dexZone) && (!q || s.name.toLowerCase().includes(q)));
    const filtered = NEW_FISH.filter((f) => (dexZone === "all" || f.zone === dexZone) && (!q || f.name.toLowerCase().includes(q)));
    const totalPages = Math.max(1, Math.ceil(filtered.length / DEX_PAGE_SIZE));
    if (dexPage >= totalPages) dexPage = totalPages - 1;
    if (dexPage < 0) dexPage = 0;
    const slice = filtered.slice(dexPage * DEX_PAGE_SIZE, (dexPage + 1) * DEX_PAGE_SIZE);

    const secretHtml = dexPage === 0 ? secretItems.map((s) => {
      const cnt = zwState.caughtSecret[s.id] || 0;
      const z = NEW_ZONES.find((x) => x.id === s.zone);
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;background:${s.glow}18;margin-top:5px;border:1px solid ${s.glow}66">
        <div>
          <div style="font-size:12.5px;font-weight:800;color:${s.glow}">👑 ${s.name} <span style="font-size:10px;color:#fde047">[SECRET 1%]</span></div>
          <div style="font-size:10.5px;color:#cbd5e1;margin-top:1px">${z ? z.icon + " " + z.name : ""} • Rơi ${s.shardIcon} ${s.shardName}</div>
        </div>
        <div style="text-align:right;white-space:nowrap">
          <div style="font-size:10.5px;font-weight:700;color:#fde047">${s.baseGold.toLocaleString("vi-VN")}v</div>
          <div style="font-size:10px;color:${cnt > 0 ? "#4ade80" : "#94a3b8"}">${cnt > 0 ? `Đã câu ×${cnt}` : "Chưa gặp"}</div>
        </div>
      </div>`;
    }).join("") : "";

    const rowsHtml = slice.map((f) => {
      const cnt = zwState.caughtNew[f.id] || 0;
      const z = NEW_ZONES.find((x) => x.id === f.zone);
      const w = NEW_WEATHERS.find((x) => x.id === f.weather);
      const rColor = f.rarity === 4 ? "#facc15" : f.rarity === 3 ? "#c084fc" : f.rarity === 2 ? "#38bdf8" : "#cbd5e1";
      const rText = f.rarity === 4 ? "BOSS" : f.rarity === 3 ? "Hiếm" : f.rarity === 2 ? "Khá" : "Thường";
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;background:#1e293b;margin-top:5px;border-left:3px solid ${cnt > 0 ? "#4ade80" : "#334155"}">
        <div style="min-width:0">
          <div style="font-size:12.5px;font-weight:700;color:${cnt > 0 ? "#f8fafc" : "#94a3b8"}">${f.emoji} ${f.name}</div>
          <div style="font-size:10.5px;color:#94a3b8;margin-top:1px">${z ? z.icon + " " + z.name : ""} • Hợp ${w ? w.name : ""}</div>
        </div>
        <div style="text-align:right;white-space:nowrap">
          <div style="font-size:10.5px;font-weight:700;color:${rColor}">${rText}</div>
          <div style="font-size:10.5px;color:#fbbf24">${f.baseGold.toLocaleString("vi-VN")}v${cnt > 0 ? ` • ×${cnt}` : ""}</div>
        </div>
      </div>`;
    }).join("");

    const zBtns = [{ id: "all", name: "Tất cả" }, ...NEW_ZONES.map((z) => ({ id: z.id, name: `${z.icon} ${z.name}` }))].map((z) =>
      `<button type="button" data-dex-zone="${z.id}" style="padding:5px 8px;border-radius:7px;border:1px solid ${dexZone === z.id ? "#38bdf8" : "#334155"};background:${dexZone === z.id ? "#0c4a6e" : "#1e293b"};color:#f8fafc;font-size:10.5px;font-weight:700;white-space:nowrap">${z.name}</button>`
    ).join("");

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b style="font-size:14.5px;color:#38bdf8">Sổ (${countTotalCaught()}/800 • Secret: ${countTotalSecretCaught()}/4)</b>
        <button type="button" id="dexBackBtn" style="padding:5px 10px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:12px;font-weight:700">Đóng</button>
      </div>
      <input type="text" id="dexSearchInp" value="${dexQuery.replace(/"/g, "&quot;")}" placeholder="Tìm tên cá / Secret..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font-size:12.5px;outline:none" />
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:7px">${zBtns}</div>
      <div style="margin-top:6px">${secretHtml}${rowsHtml || '<div style="font-size:12px;color:#94a3b8;text-align:center;padding:18px 0">Không tìm thấy loài phù hợp</div>'}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:#cbd5e1">
        <button type="button" id="dexPrevBtn" ${dexPage <= 0 ? "disabled" : ""} style="padding:6px 12px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:11.5px;opacity:${dexPage <= 0 ? 0.45 : 1}">‹ Trước</button>
        <span>Trang ${dexPage + 1}/${totalPages} (${filtered.length} loài)</span>
        <button type="button" id="dexNextBtn" ${dexPage >= totalPages - 1 ? "disabled" : ""} style="padding:6px 12px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:11.5px;opacity:${dexPage >= totalPages - 1 ? 0.45 : 1}">Sau ›</button>
      </div>
    `;
    card.querySelector("#dexBackBtn").onclick = () => { modal.style.display = "none"; dexOpen = false; };
    card.querySelectorAll("[data-dex-zone]").forEach((btn) => { btn.onclick = () => { dexZone = btn.dataset.dexZone; dexPage = 0; renderModal(); }; });
    const inp = card.querySelector("#dexSearchInp");
    inp.oninput = () => { dexQuery = inp.value; dexPage = 0; clearTimeout(inp.__t); inp.__t = setTimeout(() => renderModal(), 180); };
    card.querySelector("#dexPrevBtn").onclick = () => { if (dexPage > 0) { dexPage--; renderModal(); } };
    card.querySelector("#dexNextBtn").onclick = () => { if (dexPage < totalPages - 1) { dexPage++; renderModal(); } };
  }

  function renderModal() {
    const card = ensureModal().querySelector("#extraModalCard");
    if (dexOpen) { renderDexView(card); return; }

    autoRotateWeather();
    syncNpcAndKick();
    const sch = getTimeSchedule();
    const today = todayKey();
    const canCheckin = checkin.lastClaimDate !== today;
    const currentIdx = checkin.dayIndex % CHECKIN_REWARDS.length;
    const curWeather = getWeather();

    const zoneHtml = NEW_ZONES.map((z) => {
      const isOpen = z.id === sch.activeZone.id;
      const isHere = zwState.inZoneId === z.id;
      const caught = countCaughtInZone(z.id);
      const sec = SECRET_BOSSES[z.id];
      const secCaught = zwState.caughtSecret[sec.id] || 0;
      const btnText = isHere ? "Rời map" : isOpen ? `Vào (${fmtMMSS(sch.remainSec)})` : nextOpenText(z.slot, sch.now);
      const btnBg = isHere ? "#dc2626" : isOpen ? "#16a34a" : "#334155";
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:${isHere ? "#1e3a8a" : isOpen ? "#0f2f24" : "#1e293b"};border:1px solid ${isHere ? "#60a5fa" : isOpen ? "#4ade80" : "rgba(148,163,184,.18)"};margin-top:6px">
        <div style="min-width:0">
          <div style="font-size:13px;font-weight:700">${z.icon} ${z.name} <span style="font-size:10.5px;color:#93c5fd">(${caught}/200)</span></div>
          <div style="font-size:10.5px;color:#cbd5e1;margin-top:2px">Khung ${z.slotLabel} • Secret: <b style="color:${sec.glow}">${sec.name}</b> ${secCaught > 0 ? "✔" : "(1%)"}</div>
        </div>
        <button type="button" data-extra-zone="${z.id}" ${!isOpen && !isHere ? "disabled" : ""} style="padding:6px 10px;border:0;border-radius:8px;background:${btnBg};color:#fff;font-size:11px;font-weight:700;white-space:nowrap;opacity:${isOpen || isHere ? 1 : 0.65}">${btnText}</button>
      </div>`;
    }).join("");

    const craftHtml = ALL_SECRETS.map((s) => {
      const shCount = zwState.shards[s.shardId] || 0;
      const owned = !!zwState.rodsOwned[s.rodId];
      const equipped = zwState.equippedRod === s.rodId;
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#1e293b;border-left:3px solid ${s.glow};margin-top:6px">
        <div style="min-width:0">
          <div style="font-size:12.5px;font-weight:700;color:${owned ? s.glow : "#f8fafc"}">🎣 ${s.rodName}</div>
          <div style="font-size:10.5px;color:#cbd5e1;margin-top:1px"><b>${s.skillName} (${s.skillCd}s):</b> ${s.skillDesc}</div>
          ${!owned ? `<div style="font-size:10.5px;color:#94a3b8;margin-top:2px">Mảnh: ${s.shardIcon} ${s.shardName} (${shCount}/3)</div>` : ""}
        </div>
        ${owned ? `<button type="button" data-equip-rod="${s.rodId}" style="padding:6px 10px;border:0;border-radius:8px;background:${equipped ? "#16a34a" : "#2563eb"};color:#fff;font-size:11px;font-weight:700;white-space:nowrap">${equipped ? "Đang dùng" : "Trang bị"}</button>`
          : `<button type="button" data-craft-rod="${s.rodId}" ${shCount < 3 ? "disabled" : ""} style="padding:6px 10px;border:0;border-radius:8px;background:${shCount >= 3 ? "#d97706" : "#334155"};color:#fff;font-size:11px;font-weight:700;white-space:nowrap;opacity:${shCount >= 3 ? 1 : 0.6}">Ghép (3)</button>`}
      </div>`;
    }).join("");

    const weatherBtnHtml = NEW_WEATHERS.map((w) => {
      const active = w.id === curWeather.id;
      return `<button type="button" data-extra-weather="${w.id}" style="flex:1;min-width:95px;padding:6px 6px;border-radius:8px;border:1px solid ${active ? "#38bdf8" : "#334155"};background:${active ? "#0c4a6e" : "#1e293b"};color:#f8fafc;font-size:11px;font-weight:700">${w.icon} ${w.name}</button>`;
    }).join("");

    const checkinHtml = CHECKIN_REWARDS.map((r, i) => {
      const claimed = (i < currentIdx) || (!canCheckin && i === (checkin.dayIndex === 0 ? 6 : currentIdx - 1) && checkin.dayIndex > 0);
      const isNext = canCheckin && i === currentIdx;
      return `<div style="padding:6px 4px;border-radius:9px;background:${isNext ? "#16a34a" : claimed ? "#334155" : "#1e293b"};border:${isNext ? "1px solid #4ade80" : "1px solid rgba(148,163,184,.18)"};text-align:center">
        <div style="font-size:10.5px;font-weight:700;opacity:.9">N${r.day}</div>
        <div style="font-size:10px;line-height:1.25;margin-top:2px;color:${claimed ? "#cbd5e1" : "#f8fafc"}">${r.label}</div>
      </div>`;
    }).join("");

    const goalsHtml = WEEKLY_GOALS.map((g) => {
      const cur = weekly[g.field] || 0;
      const done = !!weekly.claimed[g.id];
      const ok = cur >= g.target && !done;
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 10px;border-radius:10px;background:#1e293b;margin-top:7px">
        <div>
          <div style="font-size:13.5px;font-weight:700">${g.title}</div>
          <div style="font-size:11.5px;color:#94a3b8;margin-top:2px">${cur}/${g.target} • +${g.rewardGold.toLocaleString("vi-VN")} vàng</div>
        </div>
        <button type="button" data-extra-claim="${g.id}" ${ok ? "" : "disabled"} style="padding:6px 12px;border:0;border-radius:8px;background:${done ? "#334155" : ok ? "#16a34a" : "#475569"};color:#fff;font-size:12px;font-weight:700;opacity:${ok || done ? 1 : 0.6}">${done ? "Đã nhận" : "Nhận"}</button>
      </div>`;
    }).join("");

    const marketHtml = MARKET_ITEMS.map((it) => {
      const used = market.bought[it.id] || 0;
      const ok = used < it.limit;
      return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 10px;border-radius:10px;background:#1e293b;margin-top:7px">
        <div>
          <div style="font-size:13.5px;font-weight:700">${it.name}</div>
          <div style="font-size:11.5px;color:#94a3b8;margin-top:2px">Đã mua ${used}/${it.limit} hôm nay • ${it.cost.toLocaleString("vi-VN")} vàng</div>
        </div>
        <button type="button" data-extra-buy="${it.id}" ${ok ? "" : "disabled"} style="padding:6px 12px;border:0;border-radius:8px;background:${ok ? "#2563eb" : "#334155"};color:#fff;font-size:12px;font-weight:700;opacity:${ok ? 1 : 0.6}">${ok ? "Mua" : "Hết"}</button>
      </div>`;
    }).join("");

    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b style="font-size:15.5px;color:#facc15">Khu Đặc Biệt &amp; Tiện Ích</b>
        <button type="button" id="extraModalClose" style="padding:5px 10px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:12px;font-weight:700">Đóng</button>
      </div>
      <div style="padding:10px;border-radius:11px;background:#020617;border:1px solid rgba(56,189,248,.35)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
          <span style="font-size:12px;font-weight:700;color:#38bdf8">4 MAP ĐẶC BIỆT (XOAY 15 PHÚT)</span>
          <button type="button" id="extraOpenDexBtn" style="padding:4px 9px;border:0;border-radius:8px;background:#334155;color:#fff;font-size:11px;font-weight:700">📖 Sổ (${countTotalCaught()}/800)</button>
        </div>
        <div style="font-size:11px;color:#e2e8f0;margin-top:6px">${curWeather.icon} <b>${curWeather.name}:</b> ${curWeather.effect}</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">${weatherBtnHtml}</div>
        ${zoneHtml}
      </div>
      <div style="margin-top:12px">
        <div style="font-size:12px;font-weight:700;color:#f472b6">XƯỞNG GHÉP CẦN CÂU SECRET (ĐỦ 3 MẢNH)</div>
        ${craftHtml}
      </div>
      <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:12px;font-weight:700;color:#4ade80">ĐIỂM DANH 7 NGÀY</span>
        <button type="button" id="extraCheckinBtn" ${canCheckin ? "" : "disabled"} style="padding:5px 11px;border:0;border-radius:8px;background:${canCheckin ? "#16a34a" : "#334155"};color:#fff;font-size:11.5px;font-weight:700;opacity:${canCheckin ? 1 : 0.65}">${canCheckin ? `Điểm danh N${currentIdx + 1}` : "Đã nhận hôm nay"}</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:7px">${checkinHtml}</div>
      <div style="margin-top:14px;font-size:12px;font-weight:700;color:#c084fc">NHẬP GIFTCODE</div>
      <div style="display:flex;gap:6px;margin-top:6px">
        <input type="text" id="extraGiftInput" placeholder="Nhập mã (vd: TANTHU)" style="flex:1;min-width:0;padding:8px 10px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font-size:12.5px;outline:none" />
        <button type="button" id="extraGiftBtn" style="padding:8px 13px;border:0;border-radius:8px;background:#9333ea;color:#fff;font-size:12px;font-weight:700">Đổi</button>
      </div>
      <div style="margin-top:14px;font-size:12px;font-weight:700;color:#38bdf8">NHIỆM VỤ TUẦN (${weekly.week})</div>
      ${goalsHtml}
      <div style="margin-top:14px;font-size:12px;font-weight:700;color:#facc15">CHỢ ĐEN (${market.day})</div>
      ${marketHtml}
    `;

    card.querySelector("#extraModalClose").onclick = () => { modal.style.display = "none"; };
    card.querySelector("#extraOpenDexBtn").onclick = () => { dexOpen = true; renderModal(); };
    card.querySelectorAll("[data-extra-zone]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.toggleZone(btn.dataset.extraZone); });
    card.querySelectorAll("[data-extra-weather]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.setWeather(btn.dataset.extraWeather); });
    card.querySelectorAll("[data-craft-rod]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.craftRod(btn.dataset.craftRod); });
    card.querySelectorAll("[data-equip-rod]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.equipRod(btn.dataset.equipRod); });
    card.querySelector("#extraCheckinBtn").onclick = () => window.GAME_EXTRA.claimCheckin();
    card.querySelector("#extraGiftBtn").onclick = () => {
      const inp = card.querySelector("#extraGiftInput");
      if (window.GAME_EXTRA.redeemCode(inp.value)) inp.value = "";
    };
    card.querySelectorAll("[data-extra-claim]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.claimWeekly(btn.dataset.extraClaim); });
    card.querySelectorAll("[data-extra-buy]").forEach((btn) => { btn.onclick = () => window.GAME_EXTRA.buyMarket(btn.dataset.extraBuy); });
  }

  function openModal() {
    dexOpen = false;
    renderModal();
    ensureModal().style.display = "flex";
  }

  // ===== Timer kiểm tra hết giờ & cập nhật đồng hồ =====
  setInterval(() => {
    syncNpcAndKick();
    const sch = getTimeSchedule();
    const mt = document.getElementById("exMapTimer");
    if (mt) mt.textContent = fmtMMSS(sch.remainSec);
    if (modal && modal.style.display === "flex" && !dexOpen) {
      const activeBtn = modal.querySelector(`[data-extra-zone="${sch.activeZone.id}"]`);
      if (activeBtn && zwState.inZoneId !== sch.activeZone.id) {
        activeBtn.textContent = `Vào (${fmtMMSS(sch.remainSec)})`;
      }
    }
    injectDevExtras();
  }, 1000);

  // ===== API công khai =====
  window.GAME_EXTRA = {
    toggleZone(id) {
      syncNpcAndKick();
      if (zwState.inZoneId === id) {
        clearNormalFishing();
        zwState.inZoneId = null;
        zwState.summonArmed = false;
        lastCatchCardHtml = "";
        writeStore(ZW_KEY, zwState);
        renderSpecialMapScreen();
        notify("Đã rời map đặc biệt về map ban đầu.");
        if (modal && modal.style.display === "flex") renderModal();
        return true;
      }
      const sch = getTimeSchedule();
      if (sch.activeZone.id !== id) {
        notify(`Chưa tới giờ mở map này! Hiện đang mở ${sch.activeZone.name}.`);
        return false;
      }
      zwState.inZoneId = id;
      lastCatchCardHtml = "";
      writeStore(ZW_KEY, zwState);
      if (modal) modal.style.display = "none";
      renderSpecialMapScreen();
      notify(`Đã vào ${sch.activeZone.icon} ${sch.activeZone.name}! Còn ${fmtMMSS(sch.remainSec)}.`);
      return true;
    },
    setWeather(id) {
      const w = NEW_WEATHERS.find((x) => x.id === id);
      if (!w) return false;
      zwState.weatherId = id;
      zwState.lastWeatherTs = Date.now();
      writeStore(ZW_KEY, zwState);
      notify(`Thời tiết: ${w.icon} ${w.name} (${w.effect})`);
      renderSpecialMapScreen();
      if (modal && modal.style.display === "flex") renderModal();
      return true;
    },
    buySummonItem() {
  syncNpcAndKick();
      syncNpcAndKick();
      if (!zwState.inZoneId || !zwState.npcActive) { notify("NPC bí ẩn hiện không có mặt trong map này!"); return false; }
      if (!spendDia(SUMMON_COST_DIA)) { notify(`Không đủ ${SUMMON_COST_DIA} Kim Cương để mua!`); return false; }
      zwState.summonTickets = (zwState.summonTickets || 0) + 1;
      writeStore(ZW_KEY, zwState);
      notify("Đã mua 1 Đạo cụ Triệu Hồi Secret (-199 KC)!");
      renderSpecialMapScreen();
      return true;
    },
    toggleArmSummon() {
      if ((zwState.summonTickets || 0) <= 0) return false;
      zwState.summonArmed = !zwState.summonArmed;
      writeStore(ZW_KEY, zwState);
      renderSpecialMapScreen();
      return true;
    },
    summonSecret(forceZoneId) {
      const zId = forceZoneId || zwState.inZoneId || getTimeSchedule().activeZone.id;
      const secret = SECRET_BOSSES[zId] || ALL_SECRETS[0];
      if (modal) modal.style.display = "none";
      startSecretCombat(secret);
      return secret;
    },
    castNewZone() {
      syncNpcAndKick();
      if (!zwState.inZoneId) { notify("Hãy vào map đặc biệt đang mở trước khi thả câu!"); return null; }
      const z = NEW_ZONES.find((x) => x.id === zwState.inZoneId);

      // Nếu đang chờ cá mà bấm lại -> thu cần hủy lượt
      if (fishPhase === "waiting") {
        clearNormalFishing();
        notify("Đã thu cần lại.");
        renderSpecialMapScreen();
        return null;
      }

      // Nếu cá đang cắn -> giật cần!
      if (fishPhase === "bite") {
        if (biteDeadlineTimer) { clearTimeout(biteDeadlineTimer); biteDeadlineTimer = null; }
        if (pendingIsSecret) {
          clearNormalFishing();
          return window.GAME_EXTRA.summonSecret(z.id);
        }
        const picked = pendingNormalFish || rollZoneFish(z.id);
        pendingNormalFish = null;
        startNormalReel(picked, z);
        return picked;
      }

      if (fishPhase === "reeling") return null;

      // Bắt đầu thả câu: chờ 2.0 - 4.5s mới có cá cắn
      clearNormalFishing();
      fishPhase = "waiting";
      lastCatchCardHtml = "";

      const armedNow = zwState.summonArmed && (zwState.summonTickets || 0) > 0;
      if (armedNow) {
        zwState.summonArmed = false;
        zwState.summonTickets -= 1;
        writeStore(ZW_KEY, zwState);
        pendingIsSecret = true;
        notify("✨ Đạo cụ phát sáng! Đang nhử Boss Secret...");
      } else {
        pendingIsSecret = Math.random() < 0.01;
        if (!pendingIsSecret) pendingNormalFish = rollZoneFish(z.id);
      }

      renderSpecialMapScreen();

      const waitMs = 2000 + Math.random() * 2500;
      fishTimer = setTimeout(() => {
        fishTimer = null;
        if (!zwState.inZoneId || fishPhase !== "waiting") return;
        fishPhase = "bite";
        notify(pendingIsSecret ? "⚠️ BÓNG KHỔNG LỒ CẮN CÂU! BẤM GIẬT NGAY!" : "❗ Cá cắn câu! Bấm giật ngay!");
        renderSpecialMapScreen();

        biteDeadlineTimer = setTimeout(() => {
          biteDeadlineTimer = null;
          if (fishPhase !== "bite") return;
          clearNormalFishing();
          lastCatchCardHtml = `
            <div style="padding:14px;border-radius:14px;background:rgba(127,29,29,.65);border:1px solid #f87171">
              <div style="font-size:15px;font-weight:900;color:#fecaca">⏰ Giật cần trễ quá!</div>
              <div style="font-size:12px;color:#fee2e2;margin-top:4px">Cá đã ăn mồi rồi bơi mất. Lần sau bấm nhanh hơn nhé!</div>
            </div>
          `;
          notify("Giật cần trễ! Cá bơi mất rồi.");
          renderSpecialMapScreen();
        }, 2000);
      }, waitMs);

      return { waiting: true, waitMs };
    },
    craftRod(rodId) {
      const s = ALL_SECRETS.find((x) => x.rodId === rodId);
      if (!s || zwState.rodsOwned[rodId]) return false;
      const have = zwState.shards[s.shardId] || 0;
      if (have < 3) { notify(`Cần 3 ${s.shardName} (đang có ${have}/3).`); return false; }
      zwState.shards[s.shardId] = have - 3;
      zwState.rodsOwned[rodId] = true;
      if (!zwState.equippedRod) zwState.equippedRod = rodId;
      writeStore(ZW_KEY, zwState);
      notify(`🎉 Đã ghép thành công ${s.rodName}!`);
      if (modal && modal.style.display === "flex") renderModal();
      renderSpecialMapScreen();
      return true;
    },
    equipRod(rodId) {
      if (!zwState.rodsOwned[rodId]) return false;
      zwState.equippedRod = rodId;
      writeStore(ZW_KEY, zwState);
      const s = ALL_SECRETS.find((x) => x.rodId === rodId);
      notify(`Đã trang bị ${s ? s.rodName : rodId}!`);
      if (modal && modal.style.display === "flex") renderModal();
      renderSpecialMapScreen();
      return true;
    },
    claimCheckin() {
      const today = todayKey();
      if (checkin.lastClaimDate === today) { notify("Hôm nay bạn đã điểm danh rồi!"); return false; }
      const idx = checkin.dayIndex % CHECKIN_REWARDS.length;
      const r = CHECKIN_REWARDS[idx];
      if (r.gold > 0) giveGold(r.gold);
      if (r.dia > 0) giveDia(r.dia);
      if (r.enc > 0) giveEnc(r.enc);
      checkin.lastClaimDate = today;
      checkin.dayIndex = (idx + 1) % CHECKIN_REWARDS.length;
      writeStore(CK_KEY, checkin);
      notify(`Điểm danh Ngày ${r.day}: +${r.label}!`);
      renderModal();
      return true;
    },
    redeemCode(rawCode) {
      const code = String(rawCode || "").trim().toUpperCase();
      if (!code) { notify("Hãy nhập mã Giftcode!"); return false; }
      const reward = GIFTCODES[code];
      if (!reward) { notify("Mã Giftcode không hợp lệ!"); return false; }
      if (giftStore.used[code]) { notify("Mã này bạn đã nhập rồi!"); return false; }
      giftStore.used[code] = true;
      writeStore(GC_KEY, giftStore);
      if (reward.gold > 0) giveGold(reward.gold);
      if (reward.dia > 0) giveDia(reward.dia);
      if (reward.enc > 0) giveEnc(reward.enc);
      notify(`Đổi mã ${code}: ${reward.note}!`);
      renderModal();
      return true;
    },
    resetCheckin() { checkin.lastClaimDate = ""; writeStore(CK_KEY, checkin); notify("Đã mở lại lượt Điểm danh!"); if (modal && modal.style.display === "flex") renderModal(); },
    recordCatch(isBoss = false) { weekly.catchCount += 1; if (isBoss) weekly.bossCount += 1; writeStore(WT_KEY, weekly); },
    claimWeekly(id) {
      const g = WEEKLY_GOALS.find((x) => x.id === id);
      if (!g || weekly.claimed[id] || weekly[g.field] < g.target) return false;
      weekly.claimed[id] = true; writeStore(WT_KEY, weekly); giveGold(g.rewardGold);
      notify(`Nhận thưởng tuần: +${g.rewardGold.toLocaleString("vi-VN")} vàng`);
      renderModal(); return true;
    },
    buyMarket(id) {
      const it = MARKET_ITEMS.find((x) => x.id === id);
      const used = market.bought[id] || 0;
      if (!it || used >= it.limit) return false;
      if (typeof window.spendGold !== "function") { notify("Chưa nối hàm trừ vàng!"); return false; }
      if (!window.spendGold(it.cost)) { notify("Không đủ vàng!"); return false; }
      market.bought[id] = used + 1; writeStore(BM_KEY, market);
      if (it.type === "dia") giveDia(it.amount);
      else if (it.type === "enc") giveEnc(it.amount);
      else if (it.type === "mix") { giveDia(it.dia); giveEnc(it.enc); }
      notify(`Đã mua ${it.name}!`); renderModal(); return true;
    },
    resetMarket() { market.bought = {}; writeStore(BM_KEY, market); notify("Đã reset lượt Chợ Đen!"); if (modal && modal.style.display === "flex") renderModal(); },
    open: openModal,
    openDex() { dexOpen = true; renderModal(); ensureModal().style.display = "flex"; },
    getState() { return { weekly, market, checkin, giftStore, zwState, schedule: getTimeSchedule(), secrets: ALL_SECRETS }; }
  };

  // ===== Gắn nút vào đúng menu Tiện ích (.hub-panel) =====
  const oldFloat = document.getElementById("openExtraBtn");
  if (oldFloat) oldFloat.remove();

  function injectIntoHub() {
    if (document.getElementById("hubOpenExtra")) return true;
    const panel = document.querySelector(".hub-panel");
    if (!panel) return false;
    const anchor = document.getElementById("hubOpenGuide") || document.getElementById("hubOpenP15");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hubOpenExtra";
    btn.className = "hub-item";
    btn.innerHTML = `
      <div>
        <div style="font-size:14.5px;font-weight:700;color:#facc15">4 Map Đặc Biệt &amp; Secret</div>
        <div style="font-size:12px;color:#94a3b8;margin-top:2px">Màn hình riêng, Combat 2 pha &amp; ghép cần</div>
      </div>
      <span style="font-size:18px;opacity:.7">›</span>
    `;
    btn.onclick = (e) => {
      e.stopPropagation();
      const hub = document.querySelector(".hub-overlay");
      if (hub) hub.classList.remove("open");
      openModal();
    };
    if (anchor) anchor.insertAdjacentElement("afterend", btn);
    else panel.appendChild(btn);
    return true;
  }

  // ===== Gắn nút cheat/test vào đúng Menu Dev =====
  function findDevPanel() {
    const direct = document.querySelector(".dev-menu, .dev-panel, [data-dev-menu]");
    if (direct) return direct;
    const all = document.querySelectorAll("div, section, aside");
    for (const el of all) {
      if (el.closest("#extraModalOverlay, #extraQteOverlay, #extraMapScreen")) continue;
      const txt = el.textContent || "";
      if (txt.includes("Menu Dev") && txt.includes("Reset dữ liệu") && el.scrollHeight > 120) {
        const childrenMatch = [...el.children].some((c) => {
          const ct = c.textContent || "";
          return ct.includes("Menu Dev") && ct.includes("Reset dữ liệu");
        });
        if (!childrenMatch) return el;
      }
    }
    return null;
  }

  function injectDevExtras() {
    const panel = findDevPanel();
    if (!panel) return false;
    if (panel.querySelector("#devExtraBar")) return true;
    const bar = document.createElement("div");
    bar.id = "devExtraBar";
    bar.style.cssText = "margin-top:12px;padding:10px;border-radius:12px;background:rgba(15,23,42,.85);border:1px solid rgba(250,204,21,.45)";
    bar.innerHTML = `
      <div style="font-size:12px;font-weight:800;color:#facc15;margin-bottom:7px">✨ Cheat Khu Đặc Biệt &amp; Extra</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" id="dSummonSec" style="padding:6px 9px;border-radius:7px;border:0;background:#be123c;color:#fff;font-size:11.5px;font-weight:700">👑 Triệu hồi Secret</button>
        <button type="button" id="dAddShards" style="padding:6px 9px;border-radius:7px;border:0;background:#a21caf;color:#fff;font-size:11.5px;font-weight:700">+1 Mảnh mỗi khu</button>
        <button type="button" id="dSpawnNpc" style="padding:6px 9px;border-radius:7px;border:0;background:#6d28d9;color:#fff;font-size:11.5px;font-weight:700">Gọi NPC 199 KC</button>
        <button type="button" id="dC50" style="padding:6px 9px;border-radius:7px;border:0;background:#0284c7;color:#fff;font-size:11.5px;font-weight:700">+50 cá tuần</button>
        <button type="button" id="dB5" style="padding:6px 9px;border-radius:7px;border:0;background:#dc2626;color:#fff;font-size:11.5px;font-weight:700">+5 Boss tuần</button>
        <button type="button" id="dRstCk" style="padding:6px 9px;border-radius:7px;border:0;background:#16a34a;color:#fff;font-size:11.5px;font-weight:700">Reset Điểm danh</button>
        <button type="button" id="dRst" style="padding:6px 9px;border-radius:7px;border:0;background:#475569;color:#fff;font-size:11.5px;font-weight:700">Reset Chợ</button>
        <button type="button" id="dMeteor" style="padding:6px 9px;border-radius:7px;border:0;background:#7c3aed;color:#fff;font-size:11.5px;font-weight:700">Mưa Sao Băng</button>
        <button type="button" id="dOpenExtra" style="padding:6px 9px;border-radius:7px;border:0;background:#ca8a04;color:#fff;font-size:11.5px;font-weight:700">Mở Tiện ích</button>
        <button type="button" id="dAddDia" style="padding:6px 9px;border-radius:8px;border:none;background:#0ea5e9;color:#fff;font-weight:700;font-size:12px;">+1000 KC</button>
      </div>
    `;
    bar.querySelector("#dAddDia").onclick = () => {
  if (giveDia(1000)) {
    notify("Đã cộng +1000 KC!");
  } else {
    notify("Không tìm thấy hàm cộng KC!");
  }
};
    panel.appendChild(bar);
    bar.querySelector("#dSummonSec").onclick = () => window.GAME_EXTRA.summonSecret();
    bar.querySelector("#dAddShards").onclick = () => {
      ALL_SECRETS.forEach((s) => { zwState.shards[s.shardId] = (zwState.shards[s.shardId] || 0) + 1; });
      writeStore(ZW_KEY, zwState);
      notify("Đã cộng +1 mảnh Secret cho cả 4 khu!");
      if (modal && modal.style.display === "flex") renderModal();
    };
    bar.querySelector("#dSpawnNpc").onclick = () => {
      zwState.npcActive = true;
      zwState.npcName = NPC_NAMES[Math.floor(Math.random() * NPC_NAMES.length)];
      writeStore(ZW_KEY, zwState);
      notify(`Đã gọi ${zwState.npcName} xuất hiện!`);
      renderSpecialMapScreen();
    };
    bar.querySelector("#dC50").onclick = () => { for (let i = 0; i < 50; i++) window.GAME_EXTRA.recordCatch(false); notify("Đã cộng 50 cá tuần"); };
    bar.querySelector("#dB5").onclick = () => { for (let i = 0; i < 5; i++) window.GAME_EXTRA.recordCatch(true); notify("Đã cộng 5 Boss tuần"); };
    bar.querySelector("#dRstCk").onclick = () => window.GAME_EXTRA.resetCheckin();
    bar.querySelector("#dRst").onclick = () => window.GAME_EXTRA.resetMarket();
    bar.querySelector("#dMeteor").onclick = () => window.GAME_EXTRA.setWeather("meteor_rain");
    bar.querySelector("#dOpenExtra").onclick = () => openModal();
    return true;
  }

  function hookDevMenu() {
    const devBtn = [...document.querySelectorAll("button")].find((el) => el.textContent.trim() === "DEV");
    if (devBtn && !devBtn.dataset.extraDevHooked) {
      devBtn.dataset.extraDevHooked = "1";
      devBtn.addEventListener("click", () => { setTimeout(injectDevExtras, 60); setTimeout(injectDevExtras, 250); });
    }
    return injectDevExtras();
  }

  autoRotateWeather();
  syncNpcAndKick();
  renderSpecialMapScreen();

  const hubReady = injectIntoHub();
  const devReady = hookDevMenu();
  if (!hubReady || !devReady) {
    let obsTimer = null;
    const obs = new MutationObserver(() => {
      if (obsTimer) return;
      obsTimer = setTimeout(() => { obsTimer = null; if (injectIntoHub() && hookDevMenu()) obs.disconnect(); }, 300);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  // ===== Đăng ký vào Sổ Tra Cứu (window.GAME_INDEX) =====
  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "new_weathers",
      tab: "Thời tiết",
      title: "Thời Tiết Mới & Tác Dụng",
      note: "Tự xoay vòng mỗi 10 phút hoặc đổi trực tiếp trong Tiện Ích.",
      items: NEW_WEATHERS.map((w) => ({ name: `${w.icon} ${w.name}`, badge: w.effect }))
    });
    window.GAME_INDEX.registerSection({
      id: "new_zones_fish",
      tab: "Map Đặc Biệt",
      title: "4 Map Đặc Biệt (Xoay 15p) & 4 Secret",
      note: "Mở luân phiên theo giờ thực: 00-14p, 15-29p, 30-44p, 45-59p.",
      items: [
        ...NEW_ZONES.map((z) => ({ name: `${z.icon} ${z.name} (${z.slotLabel})`, badge: `x${z.goldMult} vàng • 200 loài + 1 Secret` })),
        ...ALL_SECRETS.map((s) => ({ name: `👑 ${s.name} (SECRET 1%)`, badge: `${s.bossSkillName} • Rơi ${s.shardName}` }))
      ]
    });
    window.GAME_INDEX.registerSection({
      id: "extras",
      tab: "Chợ & Quà",
      title: "Điểm Danh, Giftcode & Chợ Đen",
      note: "Reset theo ngày/tuần giờ địa phương.",
      items: [
        ...WEEKLY_GOALS.map((g) => ({ name: g.title, badge: `+${g.rewardGold.toLocaleString("vi-VN")} vàng` })),
        ...MARKET_ITEMS.map((m) => ({ name: m.name, badge: `${m.cost.toLocaleString("vi-VN")} vàng` }))
      ]
    });
  }
})();
