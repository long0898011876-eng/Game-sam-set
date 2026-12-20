/* =========================================================
 * fish-real.js — Đời Thực (Play Together) (520 loài)
 * - Tự động nối vào window.FISH_EXP.EXPANDED_POOL (nếu có)
 * - Có thể tra cứu qua window.FISH_REAL_DB
 * ========================================================= */
(() => {
  if (window.__FISH_REAL_DB_LOADED__) return;
  window.__FISH_REAL_DB_LOADED__ = true;

  const LIST = [
  {
    "name": "Cá Rô Đồng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 120
  },
  {
    "name": "Cá Rô Đồng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Rô Đồng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 140
  },
  {
    "name": "Cá Rô Đồng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Rô Đồng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Rô Đồng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 140
  },
  {
    "name": "Cá Rô Đồng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 150
  },
  {
    "name": "Cá Rô Đồng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Rô Đồng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Rô Đồng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 140
  },
  {
    "name": "Cá Rô Đồng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Rô Đồng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Rô Đồng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 150
  },
  {
    "name": "Cá Chép Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Chép Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Chép Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Chép Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Chép Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Chép Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Chép Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Chép Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Chép Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Chép Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Chép Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Chép Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Chép Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Lóc Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Lóc Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Lóc Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Cá Lóc Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 270
  },
  {
    "name": "Cá Lóc Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Lóc Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Cá Lóc Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 300
  },
  {
    "name": "Cá Lóc Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Cá Lóc Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 320
  },
  {
    "name": "Cá Lóc Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Cá Lóc Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Lóc Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 350
  },
  {
    "name": "Cá Lóc Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Cá Trê Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Trê Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Trê Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Trê Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Trê Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Trê Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Trê Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Trê Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Trê Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Trê Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Trê Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Trê Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Trê Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Diêu Hồng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Diêu Hồng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Diêu Hồng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Diêu Hồng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Diêu Hồng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Diêu Hồng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Diêu Hồng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Diêu Hồng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Diêu Hồng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Diêu Hồng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Diêu Hồng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Diêu Hồng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Cá Diêu Hồng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Mè Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Mè Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Mè Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Mè Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Mè Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Mè Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Mè Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Mè Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 270
  },
  {
    "name": "Cá Mè Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Cá Mè Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Mè Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Mè Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 300
  },
  {
    "name": "Cá Mè Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Trắm Cỏ Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Trắm Cỏ Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Cá Trắm Cỏ Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 300
  },
  {
    "name": "Cá Trắm Cỏ Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Cá Trắm Cỏ Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Cá Trắm Cỏ Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Cá Trắm Cỏ Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 320
  },
  {
    "name": "Cá Trắm Cỏ Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 340
  },
  {
    "name": "Cá Trắm Cỏ Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 350
  },
  {
    "name": "Cá Trắm Cỏ Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Cá Trắm Cỏ Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 270
  },
  {
    "name": "Cá Trắm Cỏ Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Thường",
    "baseGold": 380
  },
  {
    "name": "Cá Trắm Cỏ Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 320
  },
  {
    "name": "Cá Ngừ Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Ngừ Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Ngừ Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Ngừ Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Ngừ Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Ngừ Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 530
  },
  {
    "name": "Cá Ngừ Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 560
  },
  {
    "name": "Cá Ngừ Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 580
  },
  {
    "name": "Cá Ngừ Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 610
  },
  {
    "name": "Cá Ngừ Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 540
  },
  {
    "name": "Cá Ngừ Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Ngừ Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 650
  },
  {
    "name": "Cá Ngừ Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 550
  },
  {
    "name": "Cá Thu Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 380
  },
  {
    "name": "Cá Thu Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Thu Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Thu Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Thu Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Thu Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Thu Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Thu Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Thu Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 510
  },
  {
    "name": "Cá Thu Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Thu Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Thu Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 550
  },
  {
    "name": "Cá Thu Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Hồi Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Hồi Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Hồi Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Hồi Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Hồi Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Hồi Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Hồi Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Hồi Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 550
  },
  {
    "name": "Cá Hồi Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 570
  },
  {
    "name": "Cá Hồi Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Hồi Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Hồi Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 610
  },
  {
    "name": "Cá Hồi Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 510
  },
  {
    "name": "Cá Cam Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Cam Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Cam Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Cam Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Cam Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Cam Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Cam Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Cam Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 510
  },
  {
    "name": "Cá Cam Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 530
  },
  {
    "name": "Cá Cam Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Cam Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Cam Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 570
  },
  {
    "name": "Cá Cam Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Nục Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 110
  },
  {
    "name": "Cá Nục Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 120
  },
  {
    "name": "Cá Nục Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Nục Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 120
  },
  {
    "name": "Cá Nục Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 120
  },
  {
    "name": "Cá Nục Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Nục Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 140
  },
  {
    "name": "Cá Nục Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 140
  },
  {
    "name": "Cá Nục Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 150
  },
  {
    "name": "Cá Nục Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Nục Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 120
  },
  {
    "name": "Cá Nục Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Nục Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 130
  },
  {
    "name": "Cá Bớp Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Bớp Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 560
  },
  {
    "name": "Cá Bớp Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 600
  },
  {
    "name": "Cá Bớp Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 580
  },
  {
    "name": "Cá Bớp Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 570
  },
  {
    "name": "Cá Bớp Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 610
  },
  {
    "name": "Cá Bớp Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 650
  },
  {
    "name": "Cá Bớp Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 680
  },
  {
    "name": "Cá Bớp Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 700
  },
  {
    "name": "Cá Bớp Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 620
  },
  {
    "name": "Cá Bớp Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 550
  },
  {
    "name": "Cá Bớp Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 750
  },
  {
    "name": "Cá Bớp Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 630
  },
  {
    "name": "Cá Mú Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 780
  },
  {
    "name": "Cá Mú Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 840
  },
  {
    "name": "Cá Mú Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 900
  },
  {
    "name": "Cá Mú Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 870
  },
  {
    "name": "Cá Mú Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 860
  },
  {
    "name": "Cá Mú Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 920
  },
  {
    "name": "Cá Mú Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 980
  },
  {
    "name": "Cá Mú Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1010
  },
  {
    "name": "Cá Mú Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1050
  },
  {
    "name": "Cá Mú Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 940
  },
  {
    "name": "Cá Mú Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 820
  },
  {
    "name": "Cá Mú Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1130
  },
  {
    "name": "Cá Mú Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 950
  },
  {
    "name": "Cá Hồng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Hồng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Hồng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Hồng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Hồng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Hồng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Hồng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Hồng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Hồng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 540
  },
  {
    "name": "Cá Hồng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Hồng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Hồng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 580
  },
  {
    "name": "Cá Hồng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Chình Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 690
  },
  {
    "name": "Cá Chình Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 750
  },
  {
    "name": "Cá Chình Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 790
  },
  {
    "name": "Cá Chình Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 770
  },
  {
    "name": "Cá Chình Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 760
  },
  {
    "name": "Cá Chình Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 810
  },
  {
    "name": "Cá Chình Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 860
  },
  {
    "name": "Cá Chình Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 900
  },
  {
    "name": "Cá Chình Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 930
  },
  {
    "name": "Cá Chình Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 830
  },
  {
    "name": "Cá Chình Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 720
  },
  {
    "name": "Cá Chình Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1000
  },
  {
    "name": "Cá Chình Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 840
  },
  {
    "name": "Cá Đuối Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 980
  },
  {
    "name": "Cá Đuối Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1060
  },
  {
    "name": "Cá Đuối Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1130
  },
  {
    "name": "Cá Đuối Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1100
  },
  {
    "name": "Cá Đuối Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1080
  },
  {
    "name": "Cá Đuối Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1160
  },
  {
    "name": "Cá Đuối Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1220
  },
  {
    "name": "Cá Đuối Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1270
  },
  {
    "name": "Cá Đuối Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Hiếm",
    "baseGold": 1320
  },
  {
    "name": "Cá Đuối Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1180
  },
  {
    "name": "Cá Đuối Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1030
  },
  {
    "name": "Cá Đuối Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Cá Đuối Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1200
  },
  {
    "name": "Cá Mập Trắng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 4600
  },
  {
    "name": "Cá Mập Trắng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 4970
  },
  {
    "name": "Cá Mập Trắng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5290
  },
  {
    "name": "Cá Mập Trắng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5150
  },
  {
    "name": "Cá Mập Trắng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5060
  },
  {
    "name": "Cá Mập Trắng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5430
  },
  {
    "name": "Cá Mập Trắng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5750
  },
  {
    "name": "Cá Mập Trắng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5980
  },
  {
    "name": "Cá Mập Trắng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6210
  },
  {
    "name": "Cá Mập Trắng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5520
  },
  {
    "name": "Cá Mập Trắng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 4830
  },
  {
    "name": "Cá Mập Trắng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6670
  },
  {
    "name": "Cá Mập Trắng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5610
  },
  {
    "name": "Cá Mập Đầu Búa Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2400
  },
  {
    "name": "Cá Mập Đầu Búa Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2590
  },
  {
    "name": "Cá Mập Đầu Búa Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2760
  },
  {
    "name": "Cá Mập Đầu Búa Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2690
  },
  {
    "name": "Cá Mập Đầu Búa Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2640
  },
  {
    "name": "Cá Mập Đầu Búa Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2830
  },
  {
    "name": "Cá Mập Đầu Búa Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3000
  },
  {
    "name": "Cá Mập Đầu Búa Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3120
  },
  {
    "name": "Cá Mập Đầu Búa Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3240
  },
  {
    "name": "Cá Mập Đầu Búa Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2880
  },
  {
    "name": "Cá Mập Đầu Búa Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2520
  },
  {
    "name": "Cá Mập Đầu Búa Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3480
  },
  {
    "name": "Cá Mập Đầu Búa Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2930
  },
  {
    "name": "Cá Mập Hổ Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2900
  },
  {
    "name": "Cá Mập Hổ Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3130
  },
  {
    "name": "Cá Mập Hổ Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3330
  },
  {
    "name": "Cá Mập Hổ Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3250
  },
  {
    "name": "Cá Mập Hổ Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3190
  },
  {
    "name": "Cá Mập Hổ Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3420
  },
  {
    "name": "Cá Mập Hổ Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3620
  },
  {
    "name": "Cá Mập Hổ Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3770
  },
  {
    "name": "Cá Mập Hổ Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3920
  },
  {
    "name": "Cá Mập Hổ Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3480
  },
  {
    "name": "Cá Mập Hổ Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3040
  },
  {
    "name": "Cá Mập Hổ Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4200
  },
  {
    "name": "Cá Mập Hổ Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3540
  },
  {
    "name": "Cá Kiếm Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2100
  },
  {
    "name": "Cá Kiếm Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2270
  },
  {
    "name": "Cá Kiếm Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2420
  },
  {
    "name": "Cá Kiếm Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2350
  },
  {
    "name": "Cá Kiếm Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2310
  },
  {
    "name": "Cá Kiếm Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2480
  },
  {
    "name": "Cá Kiếm Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2620
  },
  {
    "name": "Cá Kiếm Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2730
  },
  {
    "name": "Cá Kiếm Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2840
  },
  {
    "name": "Cá Kiếm Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2520
  },
  {
    "name": "Cá Kiếm Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2200
  },
  {
    "name": "Cá Kiếm Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3040
  },
  {
    "name": "Cá Kiếm Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2560
  },
  {
    "name": "Cá Buồm Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1350
  },
  {
    "name": "Cá Buồm Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1460
  },
  {
    "name": "Cá Buồm Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1550
  },
  {
    "name": "Cá Buồm Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1510
  },
  {
    "name": "Cá Buồm Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1490
  },
  {
    "name": "Cá Buồm Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1590
  },
  {
    "name": "Cá Buồm Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1690
  },
  {
    "name": "Cá Buồm Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1760
  },
  {
    "name": "Cá Buồm Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Hiếm",
    "baseGold": 1820
  },
  {
    "name": "Cá Buồm Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1620
  },
  {
    "name": "Cá Buồm Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Cá Buồm Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Hiếm",
    "baseGold": 1960
  },
  {
    "name": "Cá Buồm Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1650
  },
  {
    "name": "Cá Voi Xanh Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 11500
  },
  {
    "name": "Cá Voi Xanh Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12420
  },
  {
    "name": "Cá Voi Xanh Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13220
  },
  {
    "name": "Cá Voi Xanh Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12880
  },
  {
    "name": "Cá Voi Xanh Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12650
  },
  {
    "name": "Cá Voi Xanh Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13570
  },
  {
    "name": "Cá Voi Xanh Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14380
  },
  {
    "name": "Cá Voi Xanh Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14950
  },
  {
    "name": "Cá Voi Xanh Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15530
  },
  {
    "name": "Cá Voi Xanh Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13800
  },
  {
    "name": "Cá Voi Xanh Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12080
  },
  {
    "name": "Cá Voi Xanh Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16680
  },
  {
    "name": "Cá Voi Xanh Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14030
  },
  {
    "name": "Cá Voi Sát Thủ Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5400
  },
  {
    "name": "Cá Voi Sát Thủ Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5830
  },
  {
    "name": "Cá Voi Sát Thủ Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6210
  },
  {
    "name": "Cá Voi Sát Thủ Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6050
  },
  {
    "name": "Cá Voi Sát Thủ Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5940
  },
  {
    "name": "Cá Voi Sát Thủ Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6370
  },
  {
    "name": "Cá Voi Sát Thủ Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6750
  },
  {
    "name": "Cá Voi Sát Thủ Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7020
  },
  {
    "name": "Cá Voi Sát Thủ Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7290
  },
  {
    "name": "Cá Voi Sát Thủ Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6480
  },
  {
    "name": "Cá Voi Sát Thủ Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5670
  },
  {
    "name": "Cá Voi Sát Thủ Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7830
  },
  {
    "name": "Cá Voi Sát Thủ Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6590
  },
  {
    "name": "Cá Heo Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1100
  },
  {
    "name": "Cá Heo Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1190
  },
  {
    "name": "Cá Heo Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1260
  },
  {
    "name": "Cá Heo Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1230
  },
  {
    "name": "Cá Heo Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1210
  },
  {
    "name": "Cá Heo Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1300
  },
  {
    "name": "Cá Heo Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1380
  },
  {
    "name": "Cá Heo Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1430
  },
  {
    "name": "Cá Heo Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Cá Heo Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1320
  },
  {
    "name": "Cá Heo Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1160
  },
  {
    "name": "Cá Heo Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Cá Heo Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1340
  },
  {
    "name": "Cá Hải Tượng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 1850
  },
  {
    "name": "Cá Hải Tượng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2000
  },
  {
    "name": "Cá Hải Tượng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2130
  },
  {
    "name": "Cá Hải Tượng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2070
  },
  {
    "name": "Cá Hải Tượng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2040
  },
  {
    "name": "Cá Hải Tượng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2180
  },
  {
    "name": "Cá Hải Tượng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2310
  },
  {
    "name": "Cá Hải Tượng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2400
  },
  {
    "name": "Cá Hải Tượng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2500
  },
  {
    "name": "Cá Hải Tượng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2220
  },
  {
    "name": "Cá Hải Tượng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 1940
  },
  {
    "name": "Cá Hải Tượng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2680
  },
  {
    "name": "Cá Hải Tượng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2260
  },
  {
    "name": "Cá Tầm Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 960
  },
  {
    "name": "Cá Tầm Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1040
  },
  {
    "name": "Cá Tầm Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1100
  },
  {
    "name": "Cá Tầm Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1080
  },
  {
    "name": "Cá Tầm Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1060
  },
  {
    "name": "Cá Tầm Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1130
  },
  {
    "name": "Cá Tầm Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1200
  },
  {
    "name": "Cá Tầm Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1250
  },
  {
    "name": "Cá Tầm Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1300
  },
  {
    "name": "Cá Tầm Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1150
  },
  {
    "name": "Cá Tầm Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1010
  },
  {
    "name": "Cá Tầm Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1390
  },
  {
    "name": "Cá Tầm Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1170
  },
  {
    "name": "Cá Mặt Trời Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2750
  },
  {
    "name": "Cá Mặt Trời Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2970
  },
  {
    "name": "Cá Mặt Trời Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3160
  },
  {
    "name": "Cá Mặt Trời Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3080
  },
  {
    "name": "Cá Mặt Trời Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3030
  },
  {
    "name": "Cá Mặt Trời Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3240
  },
  {
    "name": "Cá Mặt Trời Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3440
  },
  {
    "name": "Cá Mặt Trời Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3580
  },
  {
    "name": "Cá Mặt Trời Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3710
  },
  {
    "name": "Cá Mặt Trời Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3300
  },
  {
    "name": "Cá Mặt Trời Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 2890
  },
  {
    "name": "Cá Mặt Trời Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3990
  },
  {
    "name": "Cá Mặt Trời Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3360
  },
  {
    "name": "Cá Bơn Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Bơn Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Bơn Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Bơn Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Bơn Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Bơn Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Bơn Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Bơn Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Bơn Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Bơn Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Bơn Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Bơn Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Bơn Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Ngựa Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 360
  },
  {
    "name": "Cá Ngựa Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Ngựa Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Ngựa Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Ngựa Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Ngựa Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Ngựa Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Ngựa Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Ngựa Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Ngựa Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Ngựa Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 380
  },
  {
    "name": "Cá Ngựa Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Ngựa Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Hề Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 340
  },
  {
    "name": "Cá Hề Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 370
  },
  {
    "name": "Cá Hề Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Hề Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 380
  },
  {
    "name": "Cá Hề Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 370
  },
  {
    "name": "Cá Hề Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Hề Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Hề Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Hề Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Hề Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Hề Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 360
  },
  {
    "name": "Cá Hề Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 490
  },
  {
    "name": "Cá Hề Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Phượng Vĩ Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 720
  },
  {
    "name": "Cá Phượng Vĩ Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 780
  },
  {
    "name": "Cá Phượng Vĩ Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 830
  },
  {
    "name": "Cá Phượng Vĩ Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 810
  },
  {
    "name": "Cá Phượng Vĩ Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 790
  },
  {
    "name": "Cá Phượng Vĩ Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 850
  },
  {
    "name": "Cá Phượng Vĩ Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 900
  },
  {
    "name": "Cá Phượng Vĩ Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 940
  },
  {
    "name": "Cá Phượng Vĩ Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 970
  },
  {
    "name": "Cá Phượng Vĩ Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 860
  },
  {
    "name": "Cá Phượng Vĩ Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 760
  },
  {
    "name": "Cá Phượng Vĩ Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1040
  },
  {
    "name": "Cá Phượng Vĩ Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 880
  },
  {
    "name": "Cá Koi Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Koi Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 520
  },
  {
    "name": "Cá Koi Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 550
  },
  {
    "name": "Cá Koi Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 540
  },
  {
    "name": "Cá Koi Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 530
  },
  {
    "name": "Cá Koi Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 570
  },
  {
    "name": "Cá Koi Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 600
  },
  {
    "name": "Cá Koi Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 620
  },
  {
    "name": "Cá Koi Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 650
  },
  {
    "name": "Cá Koi Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 580
  },
  {
    "name": "Cá Koi Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Koi Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 700
  },
  {
    "name": "Cá Koi Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 590
  },
  {
    "name": "Cá Vàng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 150
  },
  {
    "name": "Cá Vàng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Vàng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Vàng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 170
  },
  {
    "name": "Cá Vàng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Vàng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Vàng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 190
  },
  {
    "name": "Cá Vàng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Vàng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Vàng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Vàng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 160
  },
  {
    "name": "Cá Vàng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Vàng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 180
  },
  {
    "name": "Cá Betta Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 350
  },
  {
    "name": "Cá Betta Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 380
  },
  {
    "name": "Cá Betta Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Betta Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Betta Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Betta Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Betta Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Betta Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Betta Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 470
  },
  {
    "name": "Cá Betta Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 420
  },
  {
    "name": "Cá Betta Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 370
  },
  {
    "name": "Cá Betta Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 510
  },
  {
    "name": "Cá Betta Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 1,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Rồng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4100
  },
  {
    "name": "Cá Rồng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4430
  },
  {
    "name": "Cá Rồng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4720
  },
  {
    "name": "Cá Rồng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4590
  },
  {
    "name": "Cá Rồng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4510
  },
  {
    "name": "Cá Rồng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4840
  },
  {
    "name": "Cá Rồng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5120
  },
  {
    "name": "Cá Rồng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5330
  },
  {
    "name": "Cá Rồng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5540
  },
  {
    "name": "Cá Rồng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4920
  },
  {
    "name": "Cá Rồng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 4300
  },
  {
    "name": "Cá Rồng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5940
  },
  {
    "name": "Cá Rồng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5000
  },
  {
    "name": "Cá Nóc Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 370
  },
  {
    "name": "Cá Nóc Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 400
  },
  {
    "name": "Cá Nóc Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 430
  },
  {
    "name": "Cá Nóc Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Nóc Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 410
  },
  {
    "name": "Cá Nóc Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Nóc Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 460
  },
  {
    "name": "Cá Nóc Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 480
  },
  {
    "name": "Cá Nóc Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 500
  },
  {
    "name": "Cá Nóc Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 440
  },
  {
    "name": "Cá Nóc Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 390
  },
  {
    "name": "Cá Nóc Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 540
  },
  {
    "name": "Cá Nóc Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 450
  },
  {
    "name": "Cá Mao Tiên Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 740
  },
  {
    "name": "Cá Mao Tiên Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 800
  },
  {
    "name": "Cá Mao Tiên Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 850
  },
  {
    "name": "Cá Mao Tiên Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 830
  },
  {
    "name": "Cá Mao Tiên Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 810
  },
  {
    "name": "Cá Mao Tiên Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 870
  },
  {
    "name": "Cá Mao Tiên Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 920
  },
  {
    "name": "Cá Mao Tiên Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 960
  },
  {
    "name": "Cá Mao Tiên Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1000
  },
  {
    "name": "Cá Mao Tiên Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 890
  },
  {
    "name": "Cá Mao Tiên Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 780
  },
  {
    "name": "Cá Mao Tiên Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1070
  },
  {
    "name": "Cá Mao Tiên Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 900
  },
  {
    "name": "Cá Chim Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 200
  },
  {
    "name": "Cá Chim Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Chim Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 230
  },
  {
    "name": "Cá Chim Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Chim Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 220
  },
  {
    "name": "Cá Chim Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Chim Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 250
  },
  {
    "name": "Cá Chim Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Cá Chim Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 270
  },
  {
    "name": "Cá Chim Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Chim Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 210
  },
  {
    "name": "Cá Chim Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Cá Chim Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 240
  },
  {
    "name": "Cá Đèn Lồng Vùng Sông Quê",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 880
  },
  {
    "name": "Cá Đèn Lồng Hồ Sương Mù",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 950
  },
  {
    "name": "Cá Đèn Lồng Vịnh San Hô",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1010
  },
  {
    "name": "Cá Đèn Lồng Biển Xanh",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 990
  },
  {
    "name": "Cá Đèn Lồng Rừng Ngập Mặn",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 970
  },
  {
    "name": "Cá Đèn Lồng Dòng Chảy Xiết",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1040
  },
  {
    "name": "Cá Đèn Lồng Vực Đá Ngầm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1100
  },
  {
    "name": "Cá Đèn Lồng Biển Đêm",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1140
  },
  {
    "name": "Cá Đèn Lồng Bắc Cực",
    "group": "real",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1190
  },
  {
    "name": "Cá Đèn Lồng Nhiệt Đới",
    "group": "real",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1060
  },
  {
    "name": "Cá Đèn Lồng Cửa Biển",
    "group": "real",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 920
  },
  {
    "name": "Cá Đèn Lồng Biển Sâu",
    "group": "real",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1280
  },
  {
    "name": "Cá Đèn Lồng Hoàng Hôn",
    "group": "real",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1070
  }
];

  window.FISH_REAL_DB = LIST;

  if (window.FISH_EXP && Array.isArray(window.FISH_EXP.EXPANDED_POOL)) {
    window.FISH_EXP.EXPANDED_POOL.push(...LIST);
  } else {
    window.__PENDING_FISH_LISTS__ = window.__PENDING_FISH_LISTS__ || [];
    window.__PENDING_FISH_LISTS__.push(...LIST);
  }

  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "db_real",
      tab: "Đời",
      title: "Đời Thực (Play Together) (520 loài)",
      note: "Danh mục cá sông, hồ, biển & đại dương đời thực.",
      items: LIST.slice(0, 60).map((f) => ({
        name: f.name,
        badge: f.rarity + " • Bóng " + f.shadow,
        color: f.rarity === "Secret" ? "#f472b6" : f.rarity === "Huyền thoại" ? "#facc15" : f.rarity === "Sử thi" ? "#c084fc" : f.rarity === "Hiếm" ? "#38bdf8" : f.rarity === "Khá" ? "#4ade80" : "#cbd5e1",
        desc: "Giá gốc: " + f.baseGold.toLocaleString("vi-VN") + "v • Giờ: " + (f.time === "all" ? "Cả ngày" : f.time === "day" ? "Ngày" : "Đêm")
      }))
    });
  }
})();
