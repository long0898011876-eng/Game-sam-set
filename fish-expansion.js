/* =========================================================
 * fish-expansion.js — Đột Biến Mở Rộng (x1.5 → x8),
 * Chu Kỳ Ngày/Đêm Dịu Mắt & Danh Mục Cá Đời Thực/Tiền Sử/Giả Tưởng
 * ========================================================= */
(() => {
  if (window.__FISH_EXPANSION_LOADED__) return;
  window.__FISH_EXPANSION_LOADED__ = true;

  // Mở rộng đột biến (hệ số giá trị bán, cân bằng trọng số)
  const EXTRA_MUTATIONS = [
    { id: "silver", name: "Bạc Ánh", mul: 1.5, weight: 32, color: "#e2e8f0" },
    { id: "pearl", name: "Ngọc Trai", mul: 2.0, weight: 24, color: "#f9a8d4" },
    { id: "primal", name: "Hồng Hoang", mul: 3.0, weight: 16, color: "#fb923c" },
    { id: "thunder", name: "Lôi Điện", mul: 4.0, weight: 11, color: "#facc15" },
    { id: "frost", name: "Băng Giá", mul: 5.0, weight: 8, color: "#38bdf8" },
    { id: "abyss", name: "Hắc Ám", mul: 6.0, weight: 6, color: "#a855f7" },
    { id: "divine", name: "Thần Quang", mul: 8.0, weight: 3, color: "#f472b6" }
  ];

  // Mẫu nhóm cá theo 3 chủ đề (bạn có thể bổ sung thêm loài mới ngay trong mảng này)
  const EXPANDED_POOL = [
    // Đời thực & Play Together
    { name: "Cá Hải Tượng Long", group: "real", time: "all", shadow: 5, rarity: "Sử thi", baseGold: 1600 },
    { name: "Cá Tầm Trắng", group: "real", time: "day", shadow: 4, rarity: "Hiếm", baseGold: 950 },
    { name: "Cá Mập Voi", group: "real", time: "all", shadow: 6, rarity: "Huyền thoại", baseGold: 4200 },
    { name: "Cá Mặt Trời (Mola Mola)", group: "real", time: "day", shadow: 6, rarity: "Sử thi", baseGold: 2800 },
    { name: "Cá Nhà Táng", group: "real", time: "night", shadow: 6, rarity: "Huyền thoại", baseGold: 5200 },
    // Tiền sử
    { name: "Dunkleosteus (Cá Bọc Giáp)", group: "prehistoric", time: "all", shadow: 5, rarity: "Sử thi", baseGold: 3200 },
    { name: "Helicoprion (Hàm Cưa)", group: "prehistoric", time: "night", shadow: 5, rarity: "Huyền thoại", baseGold: 4900 },
    { name: "Coelacanth (Cá Vây Tay Cổ)", group: "prehistoric", time: "night", shadow: 4, rarity: "Hiếm", baseGold: 1900 },
    { name: "Megalodon Cổ Đại", group: "prehistoric", time: "all", shadow: 6, rarity: "Secret", baseGold: 12000 },
    // Giả tưởng & Thủy quái
    { name: "Cá Rồng Tinh Vân", group: "fantasy", time: "night", shadow: 5, rarity: "Huyền thoại", baseGold: 5600 },
    { name: "Cá Phượng Hoàng Lửa", group: "fantasy", time: "day", shadow: 5, rarity: "Huyền thoại", baseGold: 5800 },
    { name: "Cá Ma Dạ Quang", group: "fantasy", time: "night", shadow: 3, rarity: "Hiếm", baseGold: 1400 },
    { name: "Leviathan Hư Không", group: "fantasy", time: "night", shadow: 6, rarity: "Secret", baseGold: 14500 }
  ];

  // Chu kỳ Ngày / Đêm nhẹ nhàng (theo giờ thực thiết bị)
  function isNightTime() {
    const h = new Date().getHours();
    return h >= 18 || h < 6;
  }

  function applyDayNightTint() {
    const id = "day-night-soft-tint";
    let tint = document.getElementById(id);
    if (!tint) {
      tint = document.createElement("div");
      tint.id = id;
      tint.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:1;transition:background .8s ease";
      document.body.appendChild(tint);
    }
    tint.style.background = isNightTime()
      ? "linear-gradient(180deg, rgba(15,23,42,0.30), rgba(2,6,23,0.42))"
      : "transparent";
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

  // Đăng ký vào Sổ Tra Cứu
  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "mutations_ext",
      tab: "✨ Đột biến+",
      title: "Bảng Đột Biến Mở Rộng (x1.5 → x8)",
      note: "Dùng kèm với kích thước bóng 1–6 & giờ Ngày/Đêm (đêm: 18:00–06:00).",
      items: EXTRA_MUTATIONS.map((m) => ({
        name: m.name,
        badge: `x${m.mul}`,
        color: m.color,
        desc: `Trọng số xuất hiện: ${m.weight}% trong nhóm đột biến mở rộng.`
      }))
    });
  }

  window.FISH_EXP = {
    EXTRA_MUTATIONS,
    EXPANDED_POOL,
    isNightTime,
    rollMutation() { return pickWeighted(EXTRA_MUTATIONS); }
  };

  applyDayNightTint();
  setInterval(applyDayNightTint, 60000);
})();
