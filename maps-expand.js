/* ============================================================
 * maps-expand.js (v2) — 6 Map Thường 24/7 • 120 Loài Cá (20/map)
 * Đồ họa SVG nhiều lớp • Bóng cá thật (Size 1–6) • Size Tier & Đột biến
 * Phong cách Play Together • Thay thế trực tiếp file maps-expand.js cũ
 * ============================================================ */
(function () {
  "use strict";

  const STORE_KEY = "pt_regular_maps_v1";

  // ===== 6 Map thường (mở 24/7) =====
  const REGULAR_MAPS = [
    {
      id: "camp_lake",
      name: "Ao Làng & Hồ Cắm Trại",
      icon: "🏕️",
      goldMult: 1.0,
      unlockCost: 0,
      desc: "Bờ cỏ xanh, lều trại yên bình — cá nước ngọt dễ câu & đa dạng.",
      sky: ["#38bdf8", "#bae6fd"],
      water: ["#0d9488", "#064e3b"],
      accent: "#34d399",
    },
    {
      id: "forest_waterfall",
      name: "Thác Nước Rừng Sâu",
      icon: "🌊",
      goldMult: 1.08,
      unlockCost: 5000,
      desc: "Vách đá cao, bọt trắng xóa & sương mờ — nơi cá hồi và lươn tụ tập.",
      sky: ["#0ea5e9", "#a5f3fc"],
      water: ["#0369a1", "#172554"],
      accent: "#60a5fa",
    },
    {
      id: "sunny_beach",
      name: "Bãi Biển & Cầu Cảng",
      icon: "🏖️",
      goldMult: 1.15,
      unlockCost: 15000,
      desc: "Cát vàng, dừa nghiêng & cầu gỗ — cá nhiệt đới rạn san hô rực rỡ.",
      sky: ["#0284c7", "#fde68a"],
      water: ["#06b6d4", "#0369a1"],
      accent: "#facc15",
    },
    {
      id: "lighthouse_cape",
      name: "Ngọn Hải Đăng & Mũi Đá",
      icon: "🗼",
      goldMult: 1.25,
      unlockCost: 35000,
      desc: "Sóng vỗ mạnh quanh mũi đá — lãnh địa của mực, cua lớn và cá cờ.",
      sky: ["#1d4ed8", "#93c5fd"],
      water: ["#1e40af", "#0f172a"],
      accent: "#f87171",
    },
    {
      id: "deep_sea",
      name: "Biển Sâu & Thuyền Câu",
      icon: "🚤",
      goldMult: 1.35,
      unlockCost: 80000,
      desc: "Ra khơi trên thuyền — nước xanh thẫm nhiều bạch tuộc & cá mập.",
      sky: ["#1e3a8a", "#818cf8"],
      water: ["#0f172a", "#172554"],
      accent: "#a78bfa",
    },
    {
      id: "blue_hole",
      name: "Hố Xanh Đại Dương",
      icon: "🌀",
      goldMult: 1.5,
      unlockCost: 180000,
      desc: "Hố nước xanh đen bí ẩn — nơi săn bóng 5–6 & sinh vật phát sáng.",
      sky: ["#0f172a", "#312e81"],
      water: ["#020617", "#0c4a6e"],
      accent: "#38bdf8",
    },
  ];

  // ===== 120 Loài cá kiểu Play Together (20 loài / mỗi map) =====
  // rig: round | long | shark | octopus | crab | eel | angler | flat | jelly | turtle
  const FISH_DB = [
    // --- MAP 1: Ao Làng & Hồ Cắm Trại (20 loài) ---
    { id: "crayfish", map: "camp_lake", name: "Tôm Hùm Đất (Crayfish)", rarity: "Thường", shadow: 1, baseGold: 110, cm: [8, 16], kg: [0.05, 0.25], time: "all", rig: "crab", c1: "#ef4444", c2: "#f97316" },
    { id: "bitterling", map: "camp_lake", name: "Cá Rô Đắng (Rosy Bitterling)", rarity: "Thường", shadow: 1, baseGold: 95, cm: [6, 12], kg: [0.03, 0.12], time: "day", rig: "round", c1: "#f472b6", c2: "#fbcfe8" },
    { id: "minnow", map: "camp_lake", name: "Cá Tuế (Pale Chub)", rarity: "Thường", shadow: 1, baseGold: 90, cm: [7, 14], kg: [0.02, 0.08], time: "all", rig: "long", c1: "#93c5fd", c2: "#e2e8f0" },
    { id: "guppy", map: "camp_lake", name: "Cá Bảy Màu (Guppy)", rarity: "Thường", shadow: 1, baseGold: 120, cm: [3, 6], kg: [0.01, 0.03], time: "day", rig: "round", c1: "#fb7185", c2: "#facc15" },
    { id: "neon_tetra", map: "camp_lake", name: "Cá Neon Tetra", rarity: "Hiếm", shadow: 1, baseGold: 220, cm: [3, 6], kg: [0.01, 0.04], time: "night", rig: "long", c1: "#06b6d4", c2: "#ef4444" },
    { id: "tadpole", map: "camp_lake", name: "Nòng Nọc (Tadpole)", rarity: "Thường", shadow: 1, baseGold: 85, cm: [4, 9], kg: [0.01, 0.04], time: "all", rig: "round", c1: "#475569", c2: "#1e293b" },
    { id: "bluegill", map: "camp_lake", name: "Cá Rô Xanh (Bluegill)", rarity: "Thường", shadow: 2, baseGold: 140, cm: [12, 26], kg: [0.2, 1.1], time: "all", rig: "round", c1: "#3b82f6", c2: "#22d3ee" },
    { id: "sweetfish", map: "camp_lake", name: "Cá Ngọt (Sweetfish)", rarity: "Thường", shadow: 2, baseGold: 155, cm: [15, 28], kg: [0.15, 0.7], time: "day", rig: "long", c1: "#a3e635", c2: "#fef08a" },
    { id: "crucian_carp", map: "camp_lake", name: "Cá Diếc (Crucian Carp)", rarity: "Thường", shadow: 2, baseGold: 135, cm: [14, 28], kg: [0.25, 1.2], time: "all", rig: "round", c1: "#cbd5e1", c2: "#94a3b8" },
    { id: "goldfish", map: "camp_lake", name: "Cá Vàng (Goldfish)", rarity: "Hiếm", shadow: 2, baseGold: 240, cm: [10, 22], kg: [0.1, 0.5], time: "all", rig: "round", c1: "#fb923c", c2: "#fde047" },
    { id: "perch", map: "camp_lake", name: "Cá Vược Vàng (Yellow Perch)", rarity: "Thường", shadow: 2, baseGold: 160, cm: [18, 34], kg: [0.3, 1.3], time: "noon", rig: "long", c1: "#eab308", c2: "#84cc16" },
    { id: "carp", map: "camp_lake", name: "Cá Chép (Carp)", rarity: "Hiếm", shadow: 3, baseGold: 280, cm: [30, 65], kg: [1.5, 6.5], time: "all", rig: "round", c1: "#f59e0b", c2: "#fef3c7" },
    { id: "bass", map: "camp_lake", name: "Cá Vược (Black Bass)", rarity: "Hiếm", shadow: 3, baseGold: 310, cm: [28, 58], kg: [1.2, 5.2], time: "noon", rig: "long", c1: "#16a34a", c2: "#bbf7d0" },
    { id: "tilapia", map: "camp_lake", name: "Cá Rô Phi (Tilapia)", rarity: "Thường", shadow: 3, baseGold: 195, cm: [22, 42], kg: [0.6, 2.4], time: "all", rig: "round", c1: "#64748b", c2: "#38bdf8" },
    { id: "pond_turtle", map: "camp_lake", name: "Rùa Hồ (Pond Turtle)", rarity: "Hiếm", shadow: 3, baseGold: 340, cm: [18, 36], kg: [0.8, 3.2], time: "day", rig: "turtle", c1: "#15803d", c2: "#86efac" },
    { id: "snakehead", map: "camp_lake", name: "Cá Lóc (Snakehead)", rarity: "Hiếm", shadow: 4, baseGold: 420, cm: [42, 82], kg: [1.8, 6.4], time: "night", rig: "eel", c1: "#334155", c2: "#65a30d" },
    { id: "softshell_turtle", map: "camp_lake", name: "Ba Ba (Softshell Turtle)", rarity: "Cực Hiếm", shadow: 4, baseGold: 680, cm: [28, 52], kg: [2.2, 7.5], time: "night", rig: "turtle", c1: "#78350f", c2: "#a3e635" },
    { id: "golden_koi", map: "camp_lake", name: "Cá Chép Vàng (Golden Koi)", rarity: "Cực Hiếm", shadow: 4, baseGold: 780, cm: [45, 85], kg: [3.5, 11.0], time: "all", rig: "round", c1: "#facc15", c2: "#fb923c" },
    { id: "giant_carp", map: "camp_lake", name: "Cá Chép Khổng Lồ (Giant Carp)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1050, cm: [80, 130], kg: [9.0, 24.0], time: "all", rig: "round", c1: "#ea580c", c2: "#fef08a" },
    { id: "lake_king_koi", map: "camp_lake", name: "Chúa Hồ Cẩm Lý (Emperor Koi)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 2200, cm: [110, 175], kg: [18.0, 42.0], time: "all", rig: "round", c1: "#facc15", c2: "#ef4444" },

    // --- MAP 2: Thác Nước Rừng Sâu (20 loài) ---
    { id: "stream_shrimp", map: "forest_waterfall", name: "Tép Suối (Stream Shrimp)", rarity: "Thường", shadow: 1, baseGold: 125, cm: [4, 9], kg: [0.01, 0.05], time: "all", rig: "crab", c1: "#fda4af", c2: "#fb7185" },
    { id: "dace", map: "forest_waterfall", name: "Cá Mương Suối (Dace)", rarity: "Thường", shadow: 1, baseGold: 130, cm: [10, 20], kg: [0.08, 0.3], time: "day", rig: "long", c1: "#94a3b8", c2: "#f8fafc" },
    { id: "killifish", map: "forest_waterfall", name: "Cá Sọc Ngựa (Killifish)", rarity: "Thường", shadow: 1, baseGold: 135, cm: [4, 8], kg: [0.01, 0.03], time: "all", rig: "long", c1: "#f59e0b", c2: "#38bdf8" },
    { id: "loach", map: "forest_waterfall", name: "Cá Chạch (Loach)", rarity: "Thường", shadow: 2, baseGold: 165, cm: [12, 24], kg: [0.08, 0.35], time: "night", rig: "eel", c1: "#78716c", c2: "#d6d3d1" },
    { id: "cherry_salmon", map: "forest_waterfall", name: "Cá Hồi Anh Đào (Cherry Salmon)", rarity: "Thường", shadow: 2, baseGold: 190, cm: [22, 42], kg: [0.6, 2.2], time: "day", rig: "long", c1: "#fb7185", c2: "#fecdd3" },
    { id: "brook_trout", map: "forest_waterfall", name: "Cá Hồi Suối (Brook Trout)", rarity: "Thường", shadow: 2, baseGold: 185, cm: [20, 38], kg: [0.5, 1.9], time: "all", rig: "long", c1: "#0d9488", c2: "#fde047" },
    { id: "char", map: "forest_waterfall", name: "Cá Hồi Đốm (Char)", rarity: "Thường", shadow: 2, baseGold: 195, cm: [24, 44], kg: [0.6, 2.1], time: "noon", rig: "long", c1: "#64748b", c2: "#fca5a5" },
    { id: "stone_crab", map: "forest_waterfall", name: "Cua Đá (Mountain Crab)", rarity: "Thường", shadow: 2, baseGold: 180, cm: [8, 18], kg: [0.1, 0.6], time: "night", rig: "crab", c1: "#9a3412", c2: "#fdba74" },
    { id: "rainbow_trout", map: "forest_waterfall", name: "Cá Hồi Vân (Rainbow Trout)", rarity: "Hiếm", shadow: 3, baseGold: 320, cm: [30, 60], kg: [1.4, 4.8], time: "all", rig: "long", c1: "#34d399", c2: "#f472b6" },
    { id: "catfish", map: "forest_waterfall", name: "Cá Trê (Catfish)", rarity: "Thường", shadow: 3, baseGold: 210, cm: [35, 72], kg: [1.8, 7.5], time: "night", rig: "long", c1: "#64748b", c2: "#94a3b8" },
    { id: "river_eel", map: "forest_waterfall", name: "Lươn Suối (Eel)", rarity: "Hiếm", shadow: 3, baseGold: 350, cm: [45, 95], kg: [0.8, 2.9], time: "night", rig: "eel", c1: "#334155", c2: "#a8a29e" },
    { id: "grayling", map: "forest_waterfall", name: "Cá Hồi Cờ (Grayling)", rarity: "Hiếm", shadow: 3, baseGold: 330, cm: [28, 52], kg: [0.8, 2.5], time: "day", rig: "long", c1: "#60a5fa", c2: "#c084fc" },
    { id: "mandarin_gold", map: "forest_waterfall", name: "Cá Thần Tiên Vàng (Golden Mandarin)", rarity: "Cực Hiếm", shadow: 2, baseGold: 890, cm: [18, 36], kg: [0.4, 1.5], time: "noon", rig: "round", c1: "#eab308", c2: "#f97316" },
    { id: "jade_turtle", map: "forest_waterfall", name: "Rùa Ngọc Suối (Jade Turtle)", rarity: "Hiếm", shadow: 3, baseGold: 460, cm: [22, 42], kg: [1.4, 4.8], time: "all", rig: "turtle", c1: "#10b981", c2: "#a7f3d0" },
    { id: "pike", map: "forest_waterfall", name: "Cá Măng (Northern Pike)", rarity: "Hiếm", shadow: 4, baseGold: 520, cm: [55, 110], kg: [3.2, 11.5], time: "day", rig: "shark", c1: "#166534", c2: "#bef264" },
    { id: "river_stingray", map: "forest_waterfall", name: "Cá Đuối Nước Ngọt (River Ray)", rarity: "Cực Hiếm", shadow: 4, baseGold: 860, cm: [45, 92], kg: [4.0, 14.0], time: "all", rig: "flat", c1: "#475569", c2: "#38bdf8" },
    { id: "giant_trout", map: "forest_waterfall", name: "Cá Hồi Khổng Lồ (Taimen)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1150, cm: [80, 145], kg: [9.0, 28.0], time: "all", rig: "long", c1: "#b45309", c2: "#fde047" },
    { id: "arowana", map: "forest_waterfall", name: "Cá Rồng Ngân Long (Arowana)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1320, cm: [68, 120], kg: [4.5, 12.0], time: "noon", rig: "eel", c1: "#e2e8f0", c2: "#fde047" },
    { id: "river_sturgeon", map: "forest_waterfall", name: "Cá Tầm Cổ (Sturgeon)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1280, cm: [110, 195], kg: [15.0, 46.0], time: "all", rig: "shark", c1: "#334155", c2: "#cbd5e1" },
    { id: "river_dragon", map: "forest_waterfall", name: "Thuồng Luồng Thác (Waterfall Spirit)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 2600, cm: [130, 220], kg: [18.0, 48.0], time: "night", rig: "eel", c1: "#22d3ee", c2: "#818cf8" },

    // --- MAP 3: Bãi Biển & Cầu Cảng (20 loài) ---
    { id: "clownfish", map: "sunny_beach", name: "Cá Hề (Clown Fish)", rarity: "Thường", shadow: 1, baseGold: 165, cm: [7, 14], kg: [0.05, 0.18], time: "all", rig: "round", c1: "#f97316", c2: "#ffffff" },
    { id: "starfish", map: "sunny_beach", name: "Sao Biển (Starfish)", rarity: "Thường", shadow: 1, baseGold: 180, cm: [10, 22], kg: [0.1, 0.5], time: "all", rig: "flat", c1: "#fb7185", c2: "#f59e0b" },
    { id: "seahorse", map: "sunny_beach", name: "Cá Ngựa (Seahorse)", rarity: "Hiếm", shadow: 1, baseGold: 290, cm: [8, 16], kg: [0.02, 0.08], time: "day", rig: "eel", c1: "#facc15", c2: "#fb923c" },
    { id: "damselfish", map: "sunny_beach", name: "Cá Thia Xanh (Damselfish)", rarity: "Thường", shadow: 1, baseGold: 155, cm: [6, 12], kg: [0.03, 0.1], time: "all", rig: "round", c1: "#0ea5e9", c2: "#7dd3fc" },
    { id: "blue_tang", map: "sunny_beach", name: "Cá Đuôi Gai Xanh (Blue Tang)", rarity: "Thường", shadow: 2, baseGold: 210, cm: [15, 30], kg: [0.3, 1.1], time: "day", rig: "round", c1: "#2563eb", c2: "#facc15" },
    { id: "butterflyfish", map: "sunny_beach", name: "Cá Bướm (Butterflyfish)", rarity: "Thường", shadow: 2, baseGold: 225, cm: [12, 24], kg: [0.2, 0.8], time: "noon", rig: "round", c1: "#facc15", c2: "#1e293b" },
    { id: "filefish", map: "sunny_beach", name: "Cá Bò (Filefish)", rarity: "Thường", shadow: 2, baseGold: 195, cm: [16, 32], kg: [0.3, 1.2], time: "all", rig: "flat", c1: "#a3e635", c2: "#4d7c0f" },
    { id: "pufferfish", map: "sunny_beach", name: "Cá Nóc (Pufferfish)", rarity: "Thường", shadow: 2, baseGold: 240, cm: [14, 28], kg: [0.4, 1.6], time: "all", rig: "round", c1: "#fde68a", c2: "#f59e0b" },
    { id: "hermit_crab", map: "sunny_beach", name: "Ốc Mượn Hồn (Hermit Crab)", rarity: "Thường", shadow: 2, baseGold: 205, cm: [8, 16], kg: [0.08, 0.35], time: "all", rig: "crab", c1: "#f97316", c2: "#fed7aa" },
    { id: "parrotfish", map: "sunny_beach", name: "Cá Vẹt (Parrotfish)", rarity: "Hiếm", shadow: 3, baseGold: 380, cm: [28, 52], kg: [1.5, 4.6], time: "day", rig: "round", c1: "#14b8a6", c2: "#f472b6" },
    { id: "beakfish", map: "sunny_beach", name: "Cá Hồng Vằn (Striped Beakfish)", rarity: "Hiếm", shadow: 3, baseGold: 360, cm: [26, 48], kg: [1.1, 3.8], time: "all", rig: "round", c1: "#e2e8f0", c2: "#334155" },
    { id: "lionfish", map: "sunny_beach", name: "Cá Sư Tử (Lionfish)", rarity: "Hiếm", shadow: 3, baseGold: 430, cm: [22, 42], kg: [0.6, 1.9], time: "night", rig: "round", c1: "#dc2626", c2: "#fef3c7" },
    { id: "red_snapper", map: "sunny_beach", name: "Cá Hồng (Red Snapper)", rarity: "Thường", shadow: 3, baseGold: 270, cm: [30, 56], kg: [1.4, 4.8], time: "all", rig: "round", c1: "#ef4444", c2: "#fda4af" },
    { id: "green_turtle", map: "sunny_beach", name: "Rùa Biển Xanh (Sea Turtle)", rarity: "Cực Hiếm", shadow: 4, baseGold: 890, cm: [55, 105], kg: [12.0, 42.0], time: "day", rig: "turtle", c1: "#0d9488", c2: "#5eead4" },
    { id: "queen_angel", map: "sunny_beach", name: "Cá Thái Hậu (Queen Angelfish)", rarity: "Cực Hiếm", shadow: 3, baseGold: 950, cm: [25, 45], kg: [0.9, 2.8], time: "noon", rig: "round", c1: "#0ea5e9", c2: "#fde047" },
    { id: "sea_eel", map: "sunny_beach", name: "Lươn Biển (Sea Eel)", rarity: "Hiếm", shadow: 4, baseGold: 520, cm: [65, 120], kg: [2.2, 6.8], time: "night", rig: "eel", c1: "#475569", c2: "#38bdf8" },
    { id: "lobster", map: "sunny_beach", name: "Tôm Hùm Gai (Lobster)", rarity: "Hiếm", shadow: 4, baseGold: 580, cm: [30, 58], kg: [1.2, 4.2], time: "night", rig: "crab", c1: "#b91c1c", c2: "#fb923c" },
    { id: "manta_baby", map: "sunny_beach", name: "Cá Đuối Đốm (Spotted Ray)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1240, cm: [95, 165], kg: [18.0, 48.0], time: "day", rig: "flat", c1: "#1e3a8a", c2: "#e0f2fe" },
    { id: "sunfish_jr", map: "sunny_beach", name: "Cá Mặt Trăng Nhỏ (Ocean Sunfish)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1420, cm: [110, 190], kg: [35.0, 95.0], time: "noon", rig: "round", c1: "#94a3b8", c2: "#e2e8f0" },
    { id: "golden_dolphin", map: "sunny_beach", name: "Cá Heo Hoàng Kim (Sun Dolphin)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 2750, cm: [180, 290], kg: [70.0, 160.0], time: "day", rig: "shark", c1: "#facc15", c2: "#fef9c3" },

    // --- MAP 4: Ngọn Hải Đăng & Mũi Đá (20 loài) ---
    { id: "anchovy", map: "lighthouse_cape", name: "Cá Cơm (Anchovy)", rarity: "Thường", shadow: 1, baseGold: 175, cm: [8, 16], kg: [0.03, 0.1], time: "all", rig: "long", c1: "#94a3b8", c2: "#bae6fd" },
    { id: "sardine", map: "lighthouse_cape", name: "Cá Mòi (Sardine)", rarity: "Thường", shadow: 1, baseGold: 185, cm: [12, 22], kg: [0.06, 0.18], time: "day", rig: "long", c1: "#38bdf8", c2: "#f1f5f9" },
    { id: "barnacle_crab", map: "lighthouse_cape", name: "Cua Đá Biển (Shore Crab)", rarity: "Thường", shadow: 1, baseGold: 195, cm: [9, 18], kg: [0.12, 0.45], time: "all", rig: "crab", c1: "#475569", c2: "#94a3b8" },
    { id: "squid", map: "lighthouse_cape", name: "Mực Ống (Squid)", rarity: "Thường", shadow: 2, baseGold: 260, cm: [20, 42], kg: [0.4, 1.6], time: "all", rig: "octopus", c1: "#e2e8f0", c2: "#fb7185" },
    { id: "mackerel", map: "lighthouse_cape", name: "Cá Thu (Mackerel)", rarity: "Thường", shadow: 2, baseGold: 245, cm: [25, 48], kg: [0.5, 1.8], time: "day", rig: "long", c1: "#3b82f6", c2: "#e2e8f0" },
    { id: "horse_mackerel", map: "lighthouse_cape", name: "Cá Nục (Horse Mackerel)", rarity: "Thường", shadow: 2, baseGold: 235, cm: [20, 40], kg: [0.35, 1.2], time: "all", rig: "long", c1: "#64748b", c2: "#fef08a" },
    { id: "sea_urchin", map: "lighthouse_cape", name: "Nhím Biển (Sea Urchin)", rarity: "Thường", shadow: 2, baseGold: 220, cm: [8, 16], kg: [0.15, 0.5], time: "night", rig: "flat", c1: "#312e81", c2: "#a855f7" },
    { id: "cuttlefish", map: "lighthouse_cape", name: "Mực Nang (Cuttlefish)", rarity: "Hiếm", shadow: 3, baseGold: 420, cm: [22, 46], kg: [0.7, 2.4], time: "night", rig: "octopus", c1: "#c084fc", c2: "#fde68a" },
    { id: "flatfish", map: "lighthouse_cape", name: "Cá Bơn (Flatfish)", rarity: "Thường", shadow: 3, baseGold: 290, cm: [30, 58], kg: [1.2, 4.0], time: "all", rig: "flat", c1: "#92400e", c2: "#d6d3d1" },
    { id: "rockfish", map: "lighthouse_cape", name: "Cá Mú Đá (Rockfish)", rarity: "Thường", shadow: 3, baseGold: 280, cm: [26, 48], kg: [0.9, 3.2], time: "all", rig: "round", c1: "#7f1d1d", c2: "#f97316" },
    { id: "yellowtail", map: "lighthouse_cape", name: "Cá Cam (Yellowtail)", rarity: "Hiếm", shadow: 3, baseGold: 440, cm: [42, 78], kg: [2.8, 9.2], time: "day", rig: "long", c1: "#0284c7", c2: "#fde047" },
    { id: "sea_bass", map: "lighthouse_cape", name: "Cá Chẽm (Sea Bass)", rarity: "Hiếm", shadow: 4, baseGold: 510, cm: [52, 95], kg: [3.5, 10.5], time: "all", rig: "long", c1: "#cbd5e1", c2: "#334155" },
    { id: "cutlassfish", map: "lighthouse_cape", name: "Cá Hố (Cutlassfish)", rarity: "Hiếm", shadow: 4, baseGold: 540, cm: [80, 150], kg: [1.5, 4.9], time: "night", rig: "eel", c1: "#cbd5e1", c2: "#38bdf8" },
    { id: "moray_eel", map: "lighthouse_cape", name: "Cá Chình (Moray Eel)", rarity: "Hiếm", shadow: 4, baseGold: 590, cm: [75, 145], kg: [3.0, 9.5], time: "night", rig: "eel", c1: "#4d7c0f", c2: "#fde047" },
    { id: "king_crab", map: "lighthouse_cape", name: "Cua Hoàng Đế (King Crab)", rarity: "Cực Hiếm", shadow: 4, baseGold: 1250, cm: [40, 85], kg: [3.2, 9.8], time: "all", rig: "crab", c1: "#dc2626", c2: "#fed7aa" },
    { id: "spider_crab", map: "lighthouse_cape", name: "Cua Nhện (Spider Crab)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1380, cm: [65, 125], kg: [4.5, 13.0], time: "night", rig: "crab", c1: "#ea580c", c2: "#fef2f2" },
    { id: "mahi_mahi", map: "lighthouse_cape", name: "Cá Nục Heo (Mahi-Mahi)", rarity: "Cực Hiếm", shadow: 4, baseGold: 1120, cm: [68, 125], kg: [6.0, 18.0], time: "day", rig: "long", c1: "#22d3ee", c2: "#facc15" },
    { id: "bluefin_small", map: "lighthouse_cape", name: "Cá Ngừ Vây Xanh Nhỏ", rarity: "Cực Hiếm", shadow: 5, baseGold: 1490, cm: [95, 165], kg: [18.0, 52.0], time: "all", rig: "long", c1: "#1e3a8a", c2: "#60a5fa" },
    { id: "sailfish", map: "lighthouse_cape", name: "Cá Cờ (Sailfish)", rarity: "Truyền Thuyết", shadow: 5, baseGold: 2450, cm: [160, 270], kg: [28.0, 68.0], time: "day", rig: "shark", c1: "#2563eb", c2: "#7dd3fc" },
    { id: "storm_kraken_jr", map: "lighthouse_cape", name: "Bạch Tuộc Bão (Storm Octopus)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 3050, cm: [190, 310], kg: [48.0, 115.0], time: "night", rig: "octopus", c1: "#6366f1", c2: "#38bdf8" },

    // --- MAP 5: Biển Sâu & Thuyền Câu (20 loài) ---
    { id: "lantern_minnow", map: "deep_sea", name: "Cá Đèn Nhỏ (Lanternfish)", rarity: "Thường", shadow: 1, baseGold: 230, cm: [8, 16], kg: [0.05, 0.2], time: "night", rig: "angler", c1: "#1e293b", c2: "#38bdf8" },
    { id: "flying_fish", map: "deep_sea", name: "Cá Chuồn (Flying Fish)", rarity: "Thường", shadow: 2, baseGold: 270, cm: [20, 38], kg: [0.3, 1.1], time: "day", rig: "long", c1: "#0284c7", c2: "#e0f2fe" },
    { id: "nautilus", map: "deep_sea", name: "Ốc Anh Vũ (Nautilus)", rarity: "Hiếm", shadow: 2, baseGold: 460, cm: [14, 28], kg: [0.4, 1.4], time: "all", rig: "round", c1: "#fed7aa", c2: "#b45309" },
    { id: "moon_jelly", map: "deep_sea", name: "Sứa Mặt Trăng (Moon Jelly)", rarity: "Hiếm", shadow: 2, baseGold: 490, cm: [15, 32], kg: [0.2, 0.9], time: "night", rig: "jelly", c1: "#67e8f9", c2: "#e0e7ff" },
    { id: "dumbo_octopus", map: "deep_sea", name: "Bạch Tuộc Dumbo (Dumbo Octopus)", rarity: "Cực Hiếm", shadow: 2, baseGold: 1380, cm: [18, 34], kg: [0.6, 1.9], time: "all", rig: "octopus", c1: "#f472b6", c2: "#fdf2f8" },
    { id: "octopus", map: "deep_sea", name: "Bạch Tuộc (Octopus)", rarity: "Thường", shadow: 3, baseGold: 360, cm: [35, 70], kg: [1.4, 5.2], time: "all", rig: "octopus", c1: "#f97316", c2: "#fca5a5" },
    { id: "bonito", map: "deep_sea", name: "Cá Ngừ Vằn (Bonito)", rarity: "Thường", shadow: 3, baseGold: 340, cm: [38, 68], kg: [2.2, 7.8], time: "day", rig: "long", c1: "#1d4ed8", c2: "#e2e8f0" },
    { id: "barracuda", map: "deep_sea", name: "Cá Nhồng (Barracuda)", rarity: "Hiếm", shadow: 4, baseGold: 620, cm: [65, 130], kg: [4.2, 13.5], time: "all", rig: "shark", c1: "#64748b", c2: "#93c5fd" },
    { id: "tuna", map: "deep_sea", name: "Cá Ngừ Đại Dương (Tuna)", rarity: "Hiếm", shadow: 4, baseGold: 680, cm: [80, 160], kg: [14.0, 48.0], time: "day", rig: "long", c1: "#1d4ed8", c2: "#93c5fd" },
    { id: "halibut", map: "deep_sea", name: "Cá Bơn Lớn (Halibut)", rarity: "Thường", shadow: 4, baseGold: 420, cm: [60, 120], kg: [8.0, 28.0], time: "all", rig: "flat", c1: "#78716c", c2: "#e7e5e4" },
    { id: "leatherback", map: "deep_sea", name: "Rùa Da (Leatherback Turtle)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1520, cm: [120, 200], kg: [55.0, 160.0], time: "all", rig: "turtle", c1: "#1e293b", c2: "#38bdf8" },
    { id: "swordfish", map: "deep_sea", name: "Cá Kiếm (Swordfish)", rarity: "Hiếm", shadow: 5, baseGold: 890, cm: [140, 240], kg: [26.0, 74.0], time: "day", rig: "shark", c1: "#0284c7", c2: "#bae6fd" },
    { id: "manta_ray", map: "deep_sea", name: "Cá Đuối Manta (Manta Ray)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1620, cm: [160, 290], kg: [48.0, 130.0], time: "all", rig: "flat", c1: "#0f172a", c2: "#94a3b8" },
    { id: "hammer_shark", map: "deep_sea", name: "Cá Mập Đầu Búa (Hammerhead)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1650, cm: [170, 290], kg: [40.0, 110.0], time: "all", rig: "shark", c1: "#64748b", c2: "#e2e8f0" },
    { id: "sawfish", map: "deep_sea", name: "Cá Đao (Sawfish)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1710, cm: [185, 310], kg: [52.0, 145.0], time: "night", rig: "shark", c1: "#78716c", c2: "#fde68a" },
    { id: "blue_marlin", map: "deep_sea", name: "Cá Cờ Xanh (Blue Marlin)", rarity: "Cực Hiếm", shadow: 6, baseGold: 1980, cm: [220, 360], kg: [65.0, 185.0], time: "day", rig: "shark", c1: "#1d4ed8", c2: "#38bdf8" },
    { id: "tiger_shark", map: "deep_sea", name: "Cá Mập Hổ (Tiger Shark)", rarity: "Cực Hiếm", shadow: 6, baseGold: 2150, cm: [240, 390], kg: [110.0, 280.0], time: "night", rig: "shark", c1: "#475569", c2: "#fbbf24" },
    { id: "whale_shark", map: "deep_sea", name: "Cá Mập Voi (Whale Shark)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 3100, cm: [360, 580], kg: [280.0, 620.0], time: "all", rig: "shark", c1: "#1e3a8a", c2: "#93c5fd" },
    { id: "great_white", map: "deep_sea", name: "Cá Mập Trắng (Great White)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 3200, cm: [280, 450], kg: [180.0, 420.0], time: "all", rig: "shark", c1: "#475569", c2: "#f8fafc" },
    { id: "orca", map: "deep_sea", name: "Cá Voi Sát Thủ (Orca)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 3450, cm: [390, 620], kg: [320.0, 720.0], time: "all", rig: "shark", c1: "#0f172a", c2: "#ffffff" },

    // --- MAP 6: Hố Xanh Đại Dương (20 loài) ---
    { id: "vampire_squid", map: "blue_hole", name: "Mực Ma Cà Rồng (Vampire Squid)", rarity: "Hiếm", shadow: 2, baseGold: 660, cm: [18, 34], kg: [0.4, 1.4], time: "all", rig: "octopus", c1: "#991b1b", c2: "#38bdf8" },
    { id: "glow_jelly", map: "blue_hole", name: "Sứa Phát Quang (Crystal Jelly)", rarity: "Hiếm", shadow: 2, baseGold: 640, cm: [16, 38], kg: [0.25, 1.1], time: "night", rig: "jelly", c1: "#a855f7", c2: "#22d3ee" },
    { id: "sea_angel", map: "blue_hole", name: "Thiên Thần Biển (Sea Angel)", rarity: "Cực Hiếm", shadow: 1, baseGold: 1350, cm: [6, 14], kg: [0.03, 0.12], time: "all", rig: "jelly", c1: "#e0f2fe", c2: "#f472b6" },
    { id: "hatchetfish", map: "blue_hole", name: "Cá Rìu Biển Sâu (Hatchetfish)", rarity: "Thường", shadow: 2, baseGold: 420, cm: [10, 22], kg: [0.1, 0.45], time: "all", rig: "round", c1: "#64748b", c2: "#67e8f9" },
    { id: "barreleye", map: "blue_hole", name: "Cá Đầu Trong (Barreleye)", rarity: "Hiếm", shadow: 2, baseGold: 720, cm: [14, 26], kg: [0.2, 0.7], time: "all", rig: "round", c1: "#0f766e", c2: "#a7f3d0" },
    { id: "anglerfish", map: "blue_hole", name: "Cá Đèn Lồng (Anglerfish)", rarity: "Hiếm", shadow: 3, baseGold: 690, cm: [25, 55], kg: [1.5, 6.2], time: "all", rig: "angler", c1: "#334155", c2: "#fde047" },
    { id: "viperfish", map: "blue_hole", name: "Cá Rắn Độc (Viperfish)", rarity: "Thường", shadow: 3, baseGold: 480, cm: [28, 52], kg: [0.6, 2.2], time: "all", rig: "eel", c1: "#1e293b", c2: "#22d3ee" },
    { id: "fangtooth", map: "blue_hole", name: "Cá Răng Nanh (Fangtooth)", rarity: "Thường", shadow: 3, baseGold: 495, cm: [20, 42], kg: [0.8, 2.8], time: "night", rig: "angler", c1: "#0f172a", c2: "#f87171" },
    { id: "abyss_jelly", map: "blue_hole", name: "Sứa Vực Sâu (Phantom Jelly)", rarity: "Hiếm", shadow: 3, baseGold: 780, cm: [30, 68], kg: [0.9, 3.4], time: "night", rig: "jelly", c1: "#312e81", c2: "#f472b6" },
    { id: "isopod", map: "blue_hole", name: "Bọ Biển Khổng Lồ (Giant Isopod)", rarity: "Hiếm", shadow: 3, baseGold: 740, cm: [28, 54], kg: [1.2, 3.8], time: "all", rig: "crab", c1: "#cbd5e1", c2: "#64748b" },
    { id: "blobfish", map: "blue_hole", name: "Cá Giọt Nước (Blobfish)", rarity: "Cực Hiếm", shadow: 3, baseGold: 1420, cm: [22, 42], kg: [0.9, 2.8], time: "all", rig: "round", c1: "#fda4af", c2: "#ffe4e6" },
    { id: "coelacanth", map: "blue_hole", name: "Cá Vây Tay (Coelacanth)", rarity: "Cực Hiếm", shadow: 5, baseGold: 2250, cm: [130, 210], kg: [28.0, 82.0], time: "night", rig: "round", c1: "#1e3a8a", c2: "#bae6fd" },
    { id: "frilled_shark", map: "blue_hole", name: "Cá Mập Cổ (Frilled Shark)", rarity: "Cực Hiếm", shadow: 4, baseGold: 1680, cm: [110, 190], kg: [14.0, 38.0], time: "all", rig: "eel", c1: "#475569", c2: "#fca5a5" },
    { id: "goblin_shark", map: "blue_hole", name: "Cá Mập Yêu Tinh (Goblin Shark)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1920, cm: [190, 310], kg: [48.0, 130.0], time: "night", rig: "shark", c1: "#f472b6", c2: "#cbd5e1" },
    { id: "oarfish", map: "blue_hole", name: "Cá Mái Chèo (Oarfish)", rarity: "Cực Hiếm", shadow: 5, baseGold: 1950, cm: [220, 420], kg: [32.0, 95.0], time: "all", rig: "eel", c1: "#e2e8f0", c2: "#ef4444" },
    { id: "abyss_turtle", map: "blue_hole", name: "Rùa Sao Băng (Starlight Turtle)", rarity: "Cực Hiếm", shadow: 5, baseGold: 2080, cm: [140, 230], kg: [65.0, 175.0], time: "night", rig: "turtle", c1: "#312e81", c2: "#38bdf8" },
    { id: "giant_squid", map: "blue_hole", name: "Mực Khổng Lồ (Giant Squid)", rarity: "Cực Hiếm", shadow: 6, baseGold: 2650, cm: [250, 480], kg: [65.0, 180.0], time: "night", rig: "octopus", c1: "#be123c", c2: "#fda4af" },
    { id: "mosasaurus", map: "blue_hole", name: "Thương Long Biển (Mosasaurus)", rarity: "Truyền Thuyết", shadow: 6, baseGold: 3950, cm: [380, 660], kg: [420.0, 980.0], time: "all", rig: "eel", c1: "#0f766e", c2: "#67e8f9" },
    { id: "megalodon", map: "blue_hole", name: "Megalodon Cổ Đại", rarity: "Truyền Thuyết", shadow: 6, baseGold: 4200, cm: [420, 720], kg: [520.0, 1250.0], time: "all", rig: "shark", c1: "#0f172a", c2: "#38bdf8" },
    { id: "leviathan_blue", map: "blue_hole", name: "Leviathan Hố Xanh", rarity: "Truyền Thuyết", shadow: 6, baseGold: 4800, cm: [520, 880], kg: [720.0, 1650.0], time: "night", rig: "shark", c1: "#312e81", c2: "#22d3ee" },
  ];

  const SHADOW_LABEL = {
    1: "Bóng 1 • Rất nhỏ",
    2: "Bóng 2 • Nhỏ",
    3: "Bóng 3 • Vừa",
    4: "Bóng 4 • Lớn",
    5: "Bóng 5 • Khổng lồ",
    6: "Bóng 6 • Siêu quái",
  };

  const RARITY_COLOR = {
    "Thường": "#cbd5e1",
    "Hiếm": "#38bdf8",
    "Cực Hiếm": "#c084fc",
    "Truyền Thuyết": "#facc15",
  };

  const MUTATIONS = [
    { id: "golden", name: "Ánh Kim", icon: "✨", mult: 2.2, filter: "sepia(0.85) saturate(3) hue-rotate(8deg) drop-shadow(0 0 12px #facc15)", color: "#fde047" },
    { id: "ghost", name: "Bóng Ma", icon: "👻", mult: 1.8, filter: "opacity(0.82) hue-rotate(190deg) saturate(1.8) drop-shadow(0 0 12px #38bdf8)", color: "#7dd3fc" },
    { id: "elemental", name: "Nguyên Tố", icon: "⚡", mult: 2.0, filter: "contrast(1.15) saturate(1.9) hue-rotate(285deg) drop-shadow(0 0 12px #c084fc)", color: "#e879f9" },
    { id: "giant", name: "Khổng Lồ", icon: "🦖", mult: 2.5, filter: "contrast(1.12) drop-shadow(0 0 14px #f97316)", color: "#fb923c" },
  ];

  // ===== Lưu trữ cục bộ =====
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (!s.unlocked) s.unlocked = { camp_lake: true };
        if (!s.dex) s.dex = {};
        if (!s.curMap) s.curMap = "camp_lake";
        return s;
      }
    } catch (_) {}
    return { curMap: "camp_lake", unlocked: { camp_lake: true }, dex: {} };
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(ptState)); } catch (_) {}
  }
  const ptState = loadState();

  // ===== Helpers kết nối game gốc =====
  function getGoldSafe() {
    try {
      if (typeof window.getGold === "function") return Number(window.getGold()) || 0;
      if (window.P12 && window.P12.data && typeof window.P12.data.gold === "number") return window.P12.data.gold;
    } catch (_) {}
    return null;
  }
  function addGoldSafe(amt) {
    try {
      if (typeof window.addGold === "function") { window.addGold(amt); return true; }
    } catch (_) {}
    return false;
  }
  function spendGoldSafe(amt) {
    try {
      if (typeof window.spendGold === "function") return !!window.spendGold(amt);
    } catch (_) {}
    return false;
  }
  function showToast(msg) {
    let box = document.getElementById("ptFloatToast");
    if (!box) {
      box = document.createElement("div");
      box.id = "ptFloatToast";
      box.style.cssText = "position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:999999;padding:9px 16px;border-radius:999px;background:rgba(15,23,42,.94);color:#f8fafc;border:1px solid rgba(56,189,248,.55);font-size:13px;font-weight:700;box-shadow:0 8px 24px rgba(0,0,0,.45);pointer-events:none;transition:opacity .25s;max-width:90vw;text-align:center;";
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.style.opacity = "1";
    clearTimeout(box._t);
    box._t = setTimeout(() => { box.style.opacity = "0"; }, 2200);
    if (typeof window.toast === "function") { try { window.toast(msg); } catch (_) {} }
  }

  function getTimePeriod() {
    const h = new Date().getHours();
    if (h >= 11 && h < 15) return { id: "noon", label: "☀️ Trưa" };
    if (h >= 6 && h < 18) return { id: "day", label: "🌤️ Ban ngày" };
    return { id: "night", label: "🌙 Ban đêm" };
  }

  // ===== Bối cảnh SVG riêng từng Map (nền trời + cảnh vật + sóng nước) =====
  function renderMapScenerySVG(mapId) {
    if (mapId === "camp_lake") {
      return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
        <circle cx="290" cy="36" r="22" fill="#fef08a" opacity=".9"/>
        <path d="M0 130 Q70 72 150 118 T300 100 T360 120 V160 H0 Z" fill="#15803d"/>
        <path d="M0 138 Q90 95 190 132 T360 124 V160 H0 Z" fill="#16a34a"/>
        <!-- Lều trại -->
        <polygon points="48,136 74,98 100,136" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
        <polygon points="74,98 84,136 64,136" fill="#7c2d12"/>
        <!-- Cây thông -->
        <polygon points="122,130 136,88 150,130" fill="#166534"/>
        <polygon points="248,128 264,82 280,128" fill="#14532d"/>
        <polygon points="274,134 288,96 302,134" fill="#166534"/>
        <!-- Cầu gỗ nhỏ -->
        <rect x="0" y="138" width="90" height="8" rx="2" fill="#92400e"/>
      </svg>`;
    }
    if (mapId === "forest_waterfall") {
      return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
        <path d="M0 160 V55 L95 45 L140 160 Z" fill="#334155"/>
        <path d="M360 160 V48 L255 40 L215 160 Z" fill="#475569"/>
        <!-- Dòng thác chảy -->
        <rect x="132" y="46" width="92" height="114" fill="url(#ptWfGrad)"/>
        <defs><linearGradient id="ptWfGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity=".95"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity=".75"/>
        </linearGradient></defs>
        <path class="pt-wf-line" d="M150 48 V158 M175 48 V158 M200 48 V158" stroke="#fff" stroke-width="4" stroke-dasharray="16 14" opacity=".7"/>
        <ellipse cx="178" cy="154" rx="68" ry="12" fill="#f0f9ff" opacity=".65"/>
        <polygon points="34,70 50,30 66,70" fill="#14532d"/>
        <polygon points="292,60 310,22 328,60" fill="#166534"/>
      </svg>`;
    }
    if (mapId === "sunny_beach") {
      return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
        <circle cx="80" cy="40" r="24" fill="#fde047"/>
        <path d="M0 142 Q120 112 250 138 T360 132 V160 H0 Z" fill="#fcd34d"/>
        <!-- Cây dừa -->
        <path d="M292 140 Q278 96 296 58" stroke="#92400e" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M296 58 Q265 44 248 64 M296 58 Q276 28 258 34 M296 58 Q322 34 342 52 M296 58 Q328 56 340 76" stroke="#16a34a" stroke-width="6" fill="none" stroke-linecap="round"/>
        <!-- Cầu cảng -->
        <rect x="0" y="130" width="110" height="9" fill="#b45309"/>
        <rect x="20" y="139" width="7" height="21" fill="#78350f"/>
        <rect x="64" y="139" width="7" height="21" fill="#78350f"/>
        <rect x="98" y="139" width="7" height="21" fill="#78350f"/>
      </svg>`;
    }
    if (mapId === "lighthouse_cape") {
      return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
        <path d="M0 160 Q45 100 135 128 L160 160 Z" fill="#334155"/>
        <!-- Luồng đèn xoay -->
        <polygon class="pt-beam" points="72,44 260,12 260,76" fill="#fef08a" opacity=".24"/>
        <!-- Tháp hải đăng -->
        <polygon points="56,120 66,46 78,46 88,120" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <rect x="62" y="64" width="20" height="12" fill="#ef4444"/>
        <rect x="59" y="88" width="26" height="12" fill="#ef4444"/>
        <rect x="64" y="34" width="16" height="12" fill="#fde047"/>
        <polygon points="60,34 72,20 84,34" fill="#dc2626"/>
        <circle cx="300" cy="36" r="18" fill="#e2e8f0" opacity=".8"/>
      </svg>`;
    }
    if (mapId === "deep_sea") {
      return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
        <circle cx="180" cy="118" r="46" fill="#fb923c" opacity=".55"/>
        <circle cx="180" cy="118" r="30" fill="#fde047" opacity=".85"/>
        <!-- Đảo xa -->
        <path d="M18 148 Q56 118 98 148 Z" fill="#1e293b" opacity=".8"/>
        <!-- Thuyền câu -->
        <g style="animation:ptBob 3.2s ease-in-out infinite;">
          <path d="M230 132 L306 132 L292 148 L242 148 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <rect x="252" y="114" width="26" height="18" rx="3" fill="#0ea5e9" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="260" y="119" width="10" height="7" fill="#bae6fd"/>
        </g>
      </svg>`;
    }
    // blue_hole
    return `<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMax slice" style="position:absolute;left:0;right:0;top:14%;width:100%;height:30%;pointer-events:none;">
      <circle cx="62" cy="28" r="2" fill="#e0f2fe"/><circle cx="120" cy="48" r="1.5" fill="#bae6fd"/>
      <circle cx="250" cy="24" r="2.2" fill="#e0f2fe"/><circle cx="315" cy="44" r="1.6" fill="#38bdf8"/>
      <circle cx="180" cy="34" r="24" fill="#38bdf8" opacity=".18"/>
      <circle cx="180" cy="34" r="13" fill="#e0f2fe" opacity=".85"/>
      <ellipse cx="180" cy="152" rx="135" ry="18" fill="#020617" opacity=".85"/>
      <ellipse cx="180" cy="152" rx="112" ry="12" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="18 10" opacity=".65"/>
    </svg>`;
  }

  // ===== Bóng cá hình dáng thật dưới mặt nước (SVG) =====
  function renderShadowSVG(rig, sizePx, isBiting) {
    const h = Math.round(sizePx * 0.56);
    const fill = isBiting ? "rgba(15,23,42,.82)" : "rgba(2,6,23,.58)";
    let d = "M12 28 Q38 8 82 28 Q38 48 12 28 Z M16 28 L2 16 L6 28 L2 40 Z";
    if (rig === "shark") d = "M14 30 Q44 10 92 30 Q44 50 14 30 Z M46 18 L58 2 L64 20 Z M18 30 L2 14 L8 30 L2 46 Z";
    else if (rig === "octopus") d = "M50 8 Q74 8 74 28 Q74 40 50 40 Q26 40 26 28 Q26 8 50 8 Z M34 36 L26 52 M46 38 L44 54 M58 38 L62 54 M70 36 L78 52";
    else if (rig === "eel") d = "M6 34 Q26 10 50 30 T94 26";
    const isStrokeOnly = rig === "eel";
    return `<svg viewBox="0 0 100 56" width="${sizePx}" height="${h}" style="filter:blur(1px);">
      <path d="${d}" fill="${isStrokeOnly ? "none" : fill}" stroke="${fill}" stroke-width="${isStrokeOnly || rig === "octopus" ? 10 : 2}" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  // ===== Vẽ model SVG tròn nét kiểu Play Together (10 khung xương) =====
  function renderFishSVG(fish, size = 112, mutation = null, isCrown = false) {
    const { rig, c1, c2 } = fish;
    const gid = `ptg_${fish.id}_${Math.floor(Math.random() * 99999)}`;
    let body = "";
    if (rig === "shark") {
      body = `
        <path d="M18 52 Q52 22 96 48 Q106 54 96 60 Q52 82 18 52 Z" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <path d="M48 34 L62 10 L68 35 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M22 52 L6 32 L12 52 L6 72 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M44 64 L36 79 L54 68 Z" fill="${c2}" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="64" cy="40" rx="14" ry="4" fill="#fff" opacity=".25"/>
        <circle cx="80" cy="48" r="5" fill="#fff"/><circle cx="81" cy="48" r="2.4" fill="#0f172a"/>
        <path d="M84 60 Q92 58 96 60" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    } else if (rig === "octopus") {
      body = `
        <path d="M32 62 Q24 84 18 86 M44 64 Q42 88 36 92 M58 66 Q58 90 62 94 M72 64 Q78 86 88 86" stroke="${c1}" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="56" cy="45" rx="29" ry="26" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <ellipse cx="48" cy="30" rx="10" ry="5" fill="#fff" opacity=".32"/>
        <circle cx="46" cy="47" r="6" fill="#fff"/><circle cx="47" cy="47" r="3" fill="#0f172a"/><circle cx="48.5" cy="45" r="1.2" fill="#fff"/>
        <circle cx="66" cy="47" r="6" fill="#fff"/><circle cx="67" cy="47" r="3" fill="#0f172a"/><circle cx="68.5" cy="45" r="1.2" fill="#fff"/>
        <circle cx="40" cy="57" r="3.8" fill="#fb7185" opacity=".65"/><circle cx="72" cy="57" r="3.8" fill="#fb7185" opacity=".65"/>`;
    } else if (rig === "crab") {
      body = `
        <path d="M26 52 L8 38 M30 60 L10 64 M84 52 L102 38 M80 60 L100 64" stroke="${c1}" stroke-width="6.5" stroke-linecap="round"/>
        <ellipse cx="55" cy="58" rx="31" ry="20" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <ellipse cx="50" cy="48" rx="12" ry="4" fill="#fff" opacity=".28"/>
        <circle cx="24" cy="30" r="11" fill="${c1}" stroke="#0f172a" stroke-width="2.4"/>
        <circle cx="86" cy="30" r="11" fill="${c1}" stroke="#0f172a" stroke-width="2.4"/>
        <circle cx="45" cy="50" r="4.8" fill="#fff"/><circle cx="45" cy="50" r="2.3" fill="#0f172a"/>
        <circle cx="65" cy="50" r="4.8" fill="#fff"/><circle cx="65" cy="50" r="2.3" fill="#0f172a"/>`;
    } else if (rig === "eel") {
      body = `
        <path d="M12 60 Q28 26 50 56 T96 48" stroke="url(#${gid})" stroke-width="21" stroke-linecap="round" fill="none"/>
        <path d="M12 60 Q28 26 50 56 T96 48" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".28"/>
        <circle cx="90" cy="45" r="5" fill="#fff"/><circle cx="91" cy="45" r="2.4" fill="#0f172a"/>`;
    } else if (rig === "angler") {
      body = `
        <path d="M68 28 Q84 10 96 28" stroke="#fde047" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <circle cx="96" cy="30" r="8" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>
        <ellipse cx="52" cy="56" rx="31" ry="25" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <path d="M24 56 L8 42 L8 70 Z" fill="${c1}" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="68" cy="48" r="5.5" fill="#fef08a"/><circle cx="69" cy="48" r="2.4" fill="#0f172a"/>
        <path d="M60 66 Q72 62 80 68" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    } else if (rig === "jelly") {
      body = `
        <path d="M38 58 Q34 80 40 90 M54 58 Q58 82 52 94 M70 58 Q76 80 68 90" stroke="${c2}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        <path d="M24 58 Q24 20 55 20 Q86 20 86 58 Z" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.4"/>
        <ellipse cx="48" cy="34" rx="12" ry="5" fill="#fff" opacity=".35"/>
        <circle cx="46" cy="44" r="4.2" fill="#fff"/><circle cx="64" cy="44" r="4.2" fill="#fff"/>`;
    } else if (rig === "flat") {
      body = `
        <polygon points="55,12 66,42 98,44 72,62 80,92 55,74 30,92 38,62 12,44 44,42" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="47" cy="52" r="4" fill="#0f172a"/><circle cx="63" cy="52" r="4" fill="#0f172a"/>`;
    } else if (rig === "turtle") {
      body = `
        <ellipse cx="26" cy="46" rx="12" ry="7" fill="${c2}" stroke="#0f172a" stroke-width="2.2" transform="rotate(-25 26 46)"/>
        <ellipse cx="82" cy="46" rx="12" ry="7" fill="${c2}" stroke="#0f172a" stroke-width="2.2" transform="rotate(25 82 46)"/>
        <ellipse cx="32" cy="70" rx="9" ry="6" fill="${c2}" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="76" cy="70" rx="9" ry="6" fill="${c2}" stroke="#0f172a" stroke-width="2"/>
        <circle cx="54" cy="28" r="13" fill="${c2}" stroke="#0f172a" stroke-width="2.4"/>
        <circle cx="49" cy="24" r="2.6" fill="#0f172a"/><circle cx="59" cy="24" r="2.6" fill="#0f172a"/>
        <ellipse cx="54" cy="56" rx="26" ry="22" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <path d="M40 50 L54 42 L68 50 L62 66 L46 66 Z" fill="none" stroke="#0f172a" stroke-width="1.8" opacity=".45"/>`;
    } else if (rig === "long") {
      body = `
        <path d="M24 52 L8 34 L12 52 L8 70 Z" fill="${c2}" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
        <ellipse cx="58" cy="52" rx="37" ry="19" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <ellipse cx="56" cy="42" rx="18" ry="4" fill="#fff" opacity=".28"/>
        <circle cx="80" cy="48" r="5.5" fill="#fff"/><circle cx="81" cy="48" r="2.6" fill="#0f172a"/><circle cx="82.2" cy="46.2" r="1.1" fill="#fff"/>
        <path d="M50 34 Q60 20 70 36" fill="${c2}" stroke="#0f172a" stroke-width="2.1"/>`;
    } else {
      body = `
        <path d="M26 52 L8 32 L14 52 L8 72 Z" fill="${c2}" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round"/>
        <ellipse cx="56" cy="52" rx="31" ry="25" fill="url(#${gid})" stroke="#0f172a" stroke-width="2.6"/>
        <ellipse cx="50" cy="36" rx="14" ry="5" fill="#fff" opacity=".32"/>
        <path d="M46 28 Q58 13 70 30" fill="${c2}" stroke="#0f172a" stroke-width="2.1"/>
        <circle cx="72" cy="47" r="6.2" fill="#fff"/><circle cx="74" cy="47" r="3" fill="#0f172a"/><circle cx="75.2" cy="45" r="1.2" fill="#fff"/>
        <circle cx="68" cy="57" r="3.6" fill="#fb7185" opacity=".55"/>`;
    }
    const crown = isCrown ? `<path d="M40 16 L46 4 L55 12 L64 4 L70 16 Z" fill="#facc15" stroke="#92400e" stroke-width="2"/>` : "";
    const filterCss = mutation ? mutation.filter : "drop-shadow(0 6px 10px rgba(0,0,0,.35))";
    return `<svg viewBox="0 0 110 100" width="${size}" height="${size}" style="filter:${filterCss};overflow:visible;">
      <defs><linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
      </linearGradient></defs>${body}${crown}</svg>`;
  }

  // ===== Roll cá, Size Tier & Đột biến =====
  function pickFishForMap(mapId) {
    const period = getTimePeriod().id;
    const pool = FISH_DB.filter((f) => f.map === mapId);
    const weighted = pool.map((f) => {
      let w = f.rarity === "Thường" ? 50 : f.rarity === "Hiếm" ? 26 : f.rarity === "Cực Hiếm" ? 10 : 3.2;
      if (f.time === period) w *= 1.6;
      else if (f.time !== "all") w *= 0.45;
      return { f, w };
    });
    const total = weighted.reduce((a, b) => a + b.w, 0);
    let r = Math.random() * total;
    for (const item of weighted) {
      r -= item.w;
      if (r <= 0) return item.f;
    }
    return pool[0];
  }

  function rollSizeTier() {
    const r = Math.random();
    if (r < 0.03) return { label: "👑 Vương Miện", crown: true, mult: 1.8, scale: 1.28 };
    if (r < 0.12) return { label: "XXL", crown: false, mult: 1.45, scale: 1.18 };
    if (r < 0.28) return { label: "XL", crown: false, mult: 1.25, scale: 1.1 };
    if (r < 0.50) return { label: "L", crown: false, mult: 1.12, scale: 1.04 };
    return { label: "Thường", crown: false, mult: 1.0, scale: 1.0 };
  }

  function rollMutation() {
    const r = Math.random();
    if (r < 0.006) return MUTATIONS[3]; // giant 0.6%
    if (r < 0.018) return MUTATIONS[2]; // elemental 1.2%
    if (r < 0.036) return MUTATIONS[1]; // ghost 1.8%
    if (r < 0.070) return MUTATIONS[0]; // golden 3.4%
    return null;
  }

  // ===== CSS Animation =====
  function ensureCSS() {
    if (document.getElementById("ptMapsStyle")) return;
    const s = document.createElement("style");
    s.id = "ptMapsStyle";
    s.textContent = `
      @keyframes ptBob { 0%,100% { transform:translateY(0); } 50% { transform:translateY(6px); } }
      @keyframes ptSwim { 0% { transform:translate(-110px, 14px) scale(.85); opacity:.15; } 55% { opacity:.78; } 100% { transform:translate(-12px, 0) scale(1); opacity:.9; } }
      @keyframes ptRipple { 0% { transform:scale(.4); opacity:.85; } 100% { transform:scale(2.1); opacity:0; } }
      @keyframes ptWave { 0% { transform:translateX(0); } 100% { transform:translateX(-50%); } }
      @keyframes ptWf { 0% { stroke-dashoffset:0; } 100% { stroke-dashoffset:-30; } }
      @keyframes ptBeam { 0%,100% { opacity:.12; transform:rotate(-4deg); } 50% { opacity:.32; transform:rotate(4deg); } }
      @keyframes ptPop { 0% { transform:scale(.7); opacity:0; } 100% { transform:scale(1); opacity:1; } }
      @keyframes ptBite { 0%,100% { transform:translateY(0) scale(1); } 50% { transform:translateY(14px) scale(1.12); } }
      .pt-wf-line { animation:ptWf .6s linear infinite; }
      .pt-beam { transform-origin:72px 44px; animation:ptBeam 4s ease-in-out infinite; }
      .pt-overlay { position:fixed; inset:0; z-index:99990; display:flex; flex-direction:column; color:#f8fafc; font-family:system-ui,-apple-system,sans-serif; overflow:hidden; }
      .pt-btn { border:none; border-radius:12px; font-weight:800; cursor:pointer; padding:10px 14px; color:#fff; }
      .pt-btn:active { transform:scale(.96); }
      .pt-chip { padding:6px 11px; border-radius:999px; font-size:12px; font-weight:700; border:1px solid rgba(255,255,255,.22); background:rgba(15,23,42,.58); color:#f8fafc; cursor:pointer; white-space:nowrap; }
      .pt-chip.active { background:#0ea5e9; border-color:#bae6fd; box-shadow:0 0 10px rgba(56,189,248,.5); }
    `;
    document.head.appendChild(s);
  }

  // ===== State phiên câu =====
  let phase = "idle"; // idle | waiting | biting
  let waitTimer = null;
  let biteTimer = null;
  let pendingFish = null;
  let lastCatchHtml = "";
  let dexOpen = false;
  let dexFilterMap = "all";

  function clearTimers() {
    clearTimeout(waitTimer);
    clearTimeout(biteTimer);
    waitTimer = null;
    biteTimer = null;
  }

  function getOverlay() {
    return document.getElementById("ptMapOverlay");
  }

  function openRegularMaps() {
    ensureCSS();
    let el = getOverlay();
    if (!el) {
      el = document.createElement("div");
      el.id = "ptMapOverlay";
      el.className = "pt-overlay";
      document.body.appendChild(el);
    }
    el.style.display = "flex";
    render();
  }

  function closeRegularMaps() {
    clearTimers();
    phase = "idle";
    pendingFish = null;
    const el = getOverlay();
    if (el) el.style.display = "none";
  }

  function startCast() {
    if (phase === "waiting") {
      clearTimers();
      phase = "idle";
      pendingFish = null;
      showToast("Đã thu cần!");
      render();
      return;
    }
    if (phase === "biting" && pendingFish) {
      catchFish(pendingFish);
      return;
    }
    lastCatchHtml = "";
    pendingFish = pickFishForMap(ptState.curMap);
    phase = "waiting";
    render();

    const waitMs = 1900 + Math.random() * 2300;
    waitTimer = setTimeout(() => {
      phase = "biting";
      try { if (navigator.vibrate) navigator.vibrate([80, 40, 80]); } catch (_) {}
      render();
      biteTimer = setTimeout(() => {
        if (phase === "biting") {
          phase = "idle";
          pendingFish = null;
          showToast("Ôi chậm rồi! Cá chạy mất tiêu.");
          render();
        }
      }, 2600);
    }, waitMs);
  }

  function catchFish(fish) {
    clearTimers();
    phase = "idle";
    pendingFish = null;
    const map = REGULAR_MAPS.find((m) => m.id === ptState.curMap) || REGULAR_MAPS[0];
    const sizeTier = rollSizeTier();
    const mutation = rollMutation();

    const baseKg = fish.kg[0] + Math.random() * (fish.kg[1] - fish.kg[0]);
    const kg = +(baseKg * sizeTier.scale * (mutation && mutation.id === "giant" ? 1.5 : 1)).toFixed(2);
    const cm = Math.round((fish.cm[0] + Math.random() * (fish.cm[1] - fish.cm[0])) * sizeTier.scale);
    const mutMult = mutation ? mutation.mult : 1;
    const gold = Math.round(fish.baseGold * map.goldMult * sizeTier.mult * mutMult * (0.9 + Math.random() * 0.2));

    addGoldSafe(gold);
    const prev = ptState.dex[fish.id] || { count: 0, maxKg: 0, maxCm: 0, crown: false };
    const isNew = prev.count === 0;
    const isRecord = kg > prev.maxKg;
    ptState.dex[fish.id] = {
      count: prev.count + 1,
      maxKg: Math.max(prev.maxKg, kg),
      maxCm: Math.max(prev.maxCm, cm),
      crown: prev.crown || sizeTier.crown,
    };
    saveState();

    const rc = mutation ? mutation.color : (RARITY_COLOR[fish.rarity] || "#fff");
    const badge = [fish.rarity.toUpperCase(), SHADOW_LABEL[fish.shadow]];
    if (sizeTier.label !== "Thường") badge.push(sizeTier.label);
    if (mutation) badge.push(`${mutation.icon} ${mutation.name}`);
    const svgSz = Math.round(98 * (mutation && mutation.id === "giant" ? 1.18 : 1));

    lastCatchHtml = `
      <div style="animation:ptPop .25s ease-out;background:rgba(15,23,42,.9);border:2px solid ${rc};border-radius:20px;padding:14px 18px;text-align:center;max-width:320px;margin:0 auto;box-shadow:0 12px 32px rgba(0,0,0,.55);">
        <div style="font-size:11px;font-weight:800;color:${rc};letter-spacing:.3px;">${badge.join(" • ")}${isNew ? " • MỚI!" : isRecord ? " • KỶ LỤC!" : ""}</div>
        <div style="margin:8px 0;">${renderFishSVG(fish, svgSz, mutation, sizeTier.crown)}</div>
        <div style="font-size:15.5px;font-weight:900;color:#fff;">${fish.name}</div>
        <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">${cm} cm • ${kg} kg • <b style="color:#facc15;">+${gold.toLocaleString("vi-VN")} vàng</b></div>
      </div>`;
    showToast(`Câu trúng ${mutation ? `${mutation.icon} ` : ""}${fish.name} (+${gold.toLocaleString("vi-VN")} vàng)!`);
    render();
  }

  function selectMap(mapId) {
    const m = REGULAR_MAPS.find((x) => x.id === mapId);
    if (!m) return;
    if (!ptState.unlocked[mapId]) {
      if (spendGoldSafe(m.unlockCost)) {
        ptState.unlocked[mapId] = true;
        ptState.curMap = mapId;
        saveState();
        showToast(`Đã mở khóa ${m.icon} ${m.name}!`);
      } else {
        showToast(`Cần ${m.unlockCost.toLocaleString("vi-VN")} vàng để mở ${m.name}!`);
        return;
      }
    } else {
      clearTimers();
      phase = "idle";
      pendingFish = null;
      lastCatchHtml = "";
      ptState.curMap = mapId;
      saveState();
    }
    render();
  }

  function render() {
    const el = getOverlay();
    if (!el) return;
    const map = REGULAR_MAPS.find((m) => m.id === ptState.curMap) || REGULAR_MAPS[0];
    const period = getTimePeriod();
    const curGold = getGoldSafe();
    const mapFish = FISH_DB.filter((f) => f.map === map.id);
    const caughtCount = mapFish.filter((f) => ptState.dex[f.id] && ptState.dex[f.id].count > 0).length;
    const totalCaught = FISH_DB.filter((f) => ptState.dex[f.id] && ptState.dex[f.id].count > 0).length;

    const shadowSizePx = pendingFish ? [46, 62, 82, 106, 132, 162][pendingFish.shadow - 1] : 0;
    const lineColor = phase === "biting" ? "#facc15" : "#f8fafc";

    const chipsHtml = REGULAR_MAPS.map((m) => {
      const ok = !!ptState.unlocked[m.id];
      const act = m.id === map.id ? "active" : "";
      const label = ok ? `${m.icon} ${m.name.split("&")[0].trim()}` : `🔒 ${m.name.split("&")[0].trim()} (${(m.unlockCost / 1000).toFixed(0)}k)`;
      return `<button type="button" class="pt-chip ${act}" data-map="${m.id}">${label}</button>`;
    }).join("");

    const dexMaps = dexFilterMap === "all" ? REGULAR_MAPS : REGULAR_MAPS.filter((m) => m.id === dexFilterMap);
    const dexHtml = dexOpen
      ? `<div style="position:absolute;inset:0;z-index:20;background:rgba(2,6,23,.96);padding:14px;overflow-y:auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <div style="font-size:15.5px;font-weight:900;">📖 Sổ Tay (${totalCaught}/${FISH_DB.length} loài)</div>
            <button type="button" id="ptDexClose" class="pt-btn" style="background:#ef4444;padding:6px 12px;font-size:12px;">Đóng</button>
          </div>
          <div style="display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;scrollbar-width:none;">
            <button type="button" class="pt-chip ${dexFilterMap === "all" ? "active" : ""}" data-df="all">Tất cả (120)</button>
            ${REGULAR_MAPS.map((m) => `<button type="button" class="pt-chip ${dexFilterMap === m.id ? "active" : ""}" data-df="${m.id}">${m.icon} ${m.name.split("&")[0].trim()}</button>`).join("")}
          </div>
          ${dexMaps.map((m) => {
            const list = FISH_DB.filter((f) => f.map === m.id);
            return `<div style="margin-bottom:14px;">
              <div style="font-size:13px;font-weight:800;color:${m.accent};margin-bottom:6px;">${m.icon} ${m.name} (x${m.goldMult} • ${list.length} loài)</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(142px,1fr));gap:8px;">
                ${list.map((f) => {
                  const rec = ptState.dex[f.id];
                  const rc = RARITY_COLOR[f.rarity];
                  return `<div style="background:rgba(30,41,59,.88);border:1px solid ${rec ? rc : "rgba(255,255,255,.1)"};border-radius:12px;padding:8px;text-align:center;">
                    <div style="opacity:${rec ? 1 : 0.22};">${renderFishSVG(f, 52, null, !!(rec && rec.crown))}</div>
                    <div style="font-size:11px;font-weight:800;color:${rec ? "#fff" : "#64748b"};">${rec ? f.name : "???"}</div>
                    <div style="font-size:10px;color:${rc};">${SHADOW_LABEL[f.shadow]}</div>
                    <div style="font-size:9.8px;color:#94a3b8;">${rec ? `Câu: ${rec.count} • Max: ${rec.maxKg}kg` : "Chưa câu"}</div>
                  </div>`;
                }).join("")}
              </div>
            </div>`;
          }).join("")}
        </div>`
      : "";

    el.innerHTML = `
      <div style="position:relative;flex:1;display:flex;flex-direction:column;background:linear-gradient(180deg, ${map.sky[0]} 0%, ${map.sky[1]} 42%, ${map.water[0]} 42%, ${map.water[1]} 100%);">
        <!-- Bối cảnh SVG riêng từng Map -->
        ${renderMapScenerySVG(map.id)}

        <!-- Sóng nước chuyển động nhẹ -->
        <div style="position:absolute;left:0;right:0;top:41%;height:26px;overflow:hidden;pointer-events:none;z-index:2;">
          <svg viewBox="0 0 720 26" style="width:200%;height:26px;animation:ptWave 9s linear infinite;">
            <path d="M0 14 Q45 2 90 14 T180 14 T270 14 T360 14 T450 14 T540 14 T630 14 T720 14 V26 H0 Z" fill="rgba(255,255,255,.22)"/>
          </svg>
        </div>

        <!-- Header -->
        <div style="position:relative;z-index:5;padding:12px 14px 8px;background:rgba(15,23,42,.52);backdrop-filter:blur(6px);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <div>
              <div style="font-size:15px;font-weight:900;">${map.icon} ${map.name}</div>
              <div style="font-size:11.5px;color:#e2e8f0;">${period.label} • x${map.goldMult} vàng • Sổ: ${caughtCount}/${mapFish.length}${curGold !== null ? ` • 🪙 ${curGold.toLocaleString("vi-VN")}` : ""}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" id="ptDexBtn" class="pt-btn" style="background:#334155;padding:7px 11px;font-size:12px;">📖 Sổ</button>
              <button type="button" id="ptCloseBtn" class="pt-btn" style="background:#dc2626;padding:7px 11px;font-size:12px;">Rời</button>
            </div>
          </div>
          <div style="display:flex;gap:6px;overflow-x:auto;padding-top:8px;scrollbar-width:none;">${chipsHtml}</div>
        </div>

        <!-- Khu vực mặt nước, cần câu, gợn sóng & bóng cá -->
        <div style="position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;z-index:4;">
          <svg viewBox="0 0 360 220" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <!-- Cần câu -->
            <path d="M 18 220 Q 86 92 180 54" stroke="#78350f" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M 18 220 Q 86 92 180 54" stroke="#d97706" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <!-- Dây câu -->
            ${phase !== "idle" ? `<path d="M 180 54 Q ${phase === "biting" ? 180 : 188} ${phase === "biting" ? 95 : 98} 180 128" stroke="${lineColor}" stroke-width="${phase === "biting" ? 2.6 : 1.7}" fill="none"/>` : ""}
          </svg>

          ${phase !== "idle" ? `
            <div style="position:relative;width:190px;height:165px;display:flex;align-items:center;justify-content:center;">
              <!-- Gợn sóng tròn quanh phao -->
              <div style="position:absolute;top:46px;width:54px;height:20px;border-radius:999px;border:2px solid rgba(255,255,255,.65);animation:ptRipple 1.6s ease-out infinite;"></div>
              ${phase === "biting" ? `<div style="position:absolute;top:44px;width:62px;height:24px;border-radius:999px;border:2.5px solid #fde047;animation:ptRipple .7s ease-out infinite;"></div>` : ""}
              <!-- Phao -->
              <div style="position:absolute;top:16px;font-size:32px;animation:${phase === "biting" ? "ptBite .26s infinite" : "ptBob 1.4s infinite"};">
                ${phase === "biting" ? "❗" : "🔴"}
              </div>
              <!-- Bóng cá hình dáng thật -->
              <div style="margin-top:52px;animation:${phase === "waiting" ? "ptSwim 2.2s ease-out forwards" : "none"};">
                ${pendingFish ? renderShadowSVG(pendingFish.rig, shadowSizePx, phase === "biting") : ""}
              </div>
              <div style="position:absolute;bottom:2px;font-size:12px;font-weight:800;padding:3px 11px;border-radius:999px;background:rgba(15,23,42,.78);color:#fde047;border:1px solid rgba(250,204,21,.4);">
                ${pendingFish ? SHADOW_LABEL[pendingFish.shadow] : ""}
              </div>
            </div>
          ` : (lastCatchHtml || `
            <div style="text-align:center;background:rgba(15,23,42,.52);backdrop-filter:blur(4px);padding:13px 18px;border-radius:16px;max-width:295px;border:1px solid rgba(255,255,255,.15);">
              <div style="font-size:13px;font-weight:800;">${map.desc}</div>
              <div style="font-size:11.5px;color:#cbd5e1;margin-top:6px;"><b>${mapFish.length} loài cá</b> • Bấm <b>THẢ CÂU</b> để canh bóng (Size 1–6)</div>
            </div>
          `)}
        </div>

        <!-- Nút điều khiển dưới cùng -->
        <div style="position:relative;z-index:5;padding:12px 16px 18px;background:rgba(15,23,42,.68);">
          <button type="button" id="ptCastBtn" class="pt-btn" style="width:100%;padding:15px;font-size:16px;background:${phase === "biting" ? "linear-gradient(90deg,#f59e0b,#ef4444)" : phase === "waiting" ? "#475569" : "linear-gradient(90deg,#0ea5e9,#2563eb)"};box-shadow:0 6px 20px rgba(0,0,0,.35);">
            ${phase === "biting" ? "⚡ GIẬT CẦN NGAY!" : phase === "waiting" ? "⏳ ĐANG CHỜ CÁ CẮN... (Bấm thu cần)" : "🎣 THẢ CÂU"}
          </button>
        </div>

        ${dexHtml}
      </div>`;

    el.querySelector("#ptCloseBtn").onclick = closeRegularMaps;
    el.querySelector("#ptCastBtn").onclick = startCast;
    el.querySelector("#ptDexBtn").onclick = () => { dexOpen = true; render(); };
    const dc = el.querySelector("#ptDexClose");
    if (dc) dc.onclick = () => { dexOpen = false; render(); };
    el.querySelectorAll("[data-map]").forEach((btn) => {
      btn.onclick = () => selectMap(btn.getAttribute("data-map"));
    });
    el.querySelectorAll("[data-df]").forEach((btn) => {
      btn.onclick = () => { dexFilterMap = btn.getAttribute("data-df"); render(); };
    });
  }

  function injectHubBtn() {
    if (document.getElementById("hubOpenPTMaps")) return true;
    const panel = document.querySelector(".hub-panel");
    if (!panel) return false;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "hubOpenPTMaps";
    btn.className = "hub-item";
    btn.innerHTML = `<span class="hub-ico">🗺️</span><span>6 Map Thường (Bóng Cá)</span>`;
    btn.onclick = () => {
      panel.classList.remove("open");
      openRegularMaps();
    };
    panel.appendChild(btn);
    return true;
  }

  function boot() {
    injectHubBtn();
    setInterval(injectHubBtn, 1500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.PT_MAPS = {
    open: openRegularMaps,
    close: closeRegularMaps,
    maps: REGULAR_MAPS,
    fish: FISH_DB,
    unlockAll() {
      REGULAR_MAPS.forEach((m) => { ptState.unlocked[m.id] = true; });
      saveState();
      showToast("Đã mở khóa đủ 6 Map thường!");
      if (getOverlay() && getOverlay().style.display === "flex") render();
    },
  };
})();
