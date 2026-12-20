/* =========================================================
 * fish-fantasy.js — Giả Tưởng & Thủy Quái (520 loài)
 * - Tự động nối vào window.FISH_EXP.EXPANDED_POOL (nếu có)
 * - Có thể tra cứu qua window.FISH_FANTASY_DB
 * ========================================================= */
(() => {
  if (window.__FISH_FANTASY_DB_LOADED__) return;
  window.__FISH_FANTASY_DB_LOADED__ = true;

  const LIST = [
  {
    "name": "Cá Rồng Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5980
  },
  {
    "name": "Cá Rồng Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6140
  },
  {
    "name": "Cá Rồng Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6340
  },
  {
    "name": "Cá Rồng Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6760
  },
  {
    "name": "Cá Rồng Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7380
  },
  {
    "name": "Cá Rồng Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7540
  },
  {
    "name": "Cá Rồng Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7020
  },
  {
    "name": "Cá Rồng Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6660
  },
  {
    "name": "Cá Rồng U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6500
  },
  {
    "name": "Cá Rồng Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7180
  },
  {
    "name": "Cá Rồng Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6860
  },
  {
    "name": "Cá Rồng Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7070
  },
  {
    "name": "Cá Rồng Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7800
  },
  {
    "name": "Cá Phượng Hoàng Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6210
  },
  {
    "name": "Cá Phượng Hoàng Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6370
  },
  {
    "name": "Cá Phượng Hoàng Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6590
  },
  {
    "name": "Cá Phượng Hoàng Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7020
  },
  {
    "name": "Cá Phượng Hoàng Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7670
  },
  {
    "name": "Cá Phượng Hoàng Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7830
  },
  {
    "name": "Cá Phượng Hoàng Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7290
  },
  {
    "name": "Cá Phượng Hoàng Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6910
  },
  {
    "name": "Cá Phượng Hoàng U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6750
  },
  {
    "name": "Cá Phượng Hoàng Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7450
  },
  {
    "name": "Cá Phượng Hoàng Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7130
  },
  {
    "name": "Cá Phượng Hoàng Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7340
  },
  {
    "name": "Cá Phượng Hoàng Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8100
  },
  {
    "name": "Leviathan Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16680
  },
  {
    "name": "Leviathan Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17110
  },
  {
    "name": "Leviathan Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17690
  },
  {
    "name": "Leviathan Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18850
  },
  {
    "name": "Leviathan Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20590
  },
  {
    "name": "Leviathan Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 21020
  },
  {
    "name": "Leviathan Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19580
  },
  {
    "name": "Leviathan Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18560
  },
  {
    "name": "Leviathan U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18120
  },
  {
    "name": "Leviathan Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20010
  },
  {
    "name": "Leviathan Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19140
  },
  {
    "name": "Leviathan Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19720
  },
  {
    "name": "Leviathan Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 21750
  },
  {
    "name": "Kraken Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16330
  },
  {
    "name": "Kraken Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16760
  },
  {
    "name": "Kraken Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17320
  },
  {
    "name": "Kraken Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18460
  },
  {
    "name": "Kraken Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20160
  },
  {
    "name": "Kraken Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20590
  },
  {
    "name": "Kraken Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19170
  },
  {
    "name": "Kraken Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18180
  },
  {
    "name": "Kraken U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17750
  },
  {
    "name": "Kraken Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19600
  },
  {
    "name": "Kraken Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18740
  },
  {
    "name": "Kraken Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19310
  },
  {
    "name": "Kraken Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 21300
  },
  {
    "name": "Cá Ma Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1440
  },
  {
    "name": "Cá Ma Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Cá Ma Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1520
  },
  {
    "name": "Cá Ma Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1620
  },
  {
    "name": "Cá Ma Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Cá Ma Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1810
  },
  {
    "name": "Cá Ma Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1690
  },
  {
    "name": "Cá Ma Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Cá Ma U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Cá Ma Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1720
  },
  {
    "name": "Cá Ma Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1650
  },
  {
    "name": "Cá Ma Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Cá Ma Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1880
  },
  {
    "name": "Cá Tiên Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 740
  },
  {
    "name": "Cá Tiên Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 760
  },
  {
    "name": "Cá Tiên Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 780
  },
  {
    "name": "Cá Tiên Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 830
  },
  {
    "name": "Cá Tiên Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 910
  },
  {
    "name": "Cá Tiên Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 930
  },
  {
    "name": "Cá Tiên Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 860
  },
  {
    "name": "Cá Tiên Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 820
  },
  {
    "name": "Cá Tiên U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 800
  },
  {
    "name": "Cá Tiên Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 880
  },
  {
    "name": "Cá Tiên Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 840
  },
  {
    "name": "Cá Tiên Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 870
  },
  {
    "name": "Cá Tiên Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 960
  },
  {
    "name": "Cá Kỳ Lân Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 2990
  },
  {
    "name": "Cá Kỳ Lân Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3070
  },
  {
    "name": "Cá Kỳ Lân Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3170
  },
  {
    "name": "Cá Kỳ Lân Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3380
  },
  {
    "name": "Cá Kỳ Lân Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3690
  },
  {
    "name": "Cá Kỳ Lân Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3770
  },
  {
    "name": "Cá Kỳ Lân Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3510
  },
  {
    "name": "Cá Kỳ Lân Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3330
  },
  {
    "name": "Cá Kỳ Lân U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3250
  },
  {
    "name": "Cá Kỳ Lân Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3590
  },
  {
    "name": "Cá Kỳ Lân Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3430
  },
  {
    "name": "Cá Kỳ Lân Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3540
  },
  {
    "name": "Cá Kỳ Lân Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3900
  },
  {
    "name": "Cá Hồ Ly Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3160
  },
  {
    "name": "Cá Hồ Ly Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3240
  },
  {
    "name": "Cá Hồ Ly Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3360
  },
  {
    "name": "Cá Hồ Ly Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3580
  },
  {
    "name": "Cá Hồ Ly Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3900
  },
  {
    "name": "Cá Hồ Ly Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3990
  },
  {
    "name": "Cá Hồ Ly Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3710
  },
  {
    "name": "Cá Hồ Ly Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3520
  },
  {
    "name": "Cá Hồ Ly U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3440
  },
  {
    "name": "Cá Hồ Ly Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3790
  },
  {
    "name": "Cá Hồ Ly Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3630
  },
  {
    "name": "Cá Hồ Ly Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3740
  },
  {
    "name": "Cá Hồ Ly Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4120
  },
  {
    "name": "Cá Sứa Tinh Vân Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1590
  },
  {
    "name": "Cá Sứa Tinh Vân Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1630
  },
  {
    "name": "Cá Sứa Tinh Vân Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Cá Sứa Tinh Vân Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1790
  },
  {
    "name": "Cá Sứa Tinh Vân Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1960
  },
  {
    "name": "Cá Sứa Tinh Vân Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2000
  },
  {
    "name": "Cá Sứa Tinh Vân Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1860
  },
  {
    "name": "Cá Sứa Tinh Vân Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1770
  },
  {
    "name": "Cá Sứa Tinh Vân U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1720
  },
  {
    "name": "Cá Sứa Tinh Vân Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1900
  },
  {
    "name": "Cá Sứa Tinh Vân Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1820
  },
  {
    "name": "Cá Sứa Tinh Vân Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1880
  },
  {
    "name": "Cá Sứa Tinh Vân Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2070
  },
  {
    "name": "Cá Kiếm Ánh Sáng Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3280
  },
  {
    "name": "Cá Kiếm Ánh Sáng Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3360
  },
  {
    "name": "Cá Kiếm Ánh Sáng Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3480
  },
  {
    "name": "Cá Kiếm Ánh Sáng Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3700
  },
  {
    "name": "Cá Kiếm Ánh Sáng Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4050
  },
  {
    "name": "Cá Kiếm Ánh Sáng Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4130
  },
  {
    "name": "Cá Kiếm Ánh Sáng Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3850
  },
  {
    "name": "Cá Kiếm Ánh Sáng Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3650
  },
  {
    "name": "Cá Kiếm Ánh Sáng U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3560
  },
  {
    "name": "Cá Kiếm Ánh Sáng Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3930
  },
  {
    "name": "Cá Kiếm Ánh Sáng Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3760
  },
  {
    "name": "Cá Kiếm Ánh Sáng Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3880
  },
  {
    "name": "Cá Kiếm Ánh Sáng Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4280
  },
  {
    "name": "Cá Đuối Hư Không Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5690
  },
  {
    "name": "Cá Đuối Hư Không Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5840
  },
  {
    "name": "Cá Đuối Hư Không Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6040
  },
  {
    "name": "Cá Đuối Hư Không Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6440
  },
  {
    "name": "Cá Đuối Hư Không Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7030
  },
  {
    "name": "Cá Đuối Hư Không Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7180
  },
  {
    "name": "Cá Đuối Hư Không Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6680
  },
  {
    "name": "Cá Đuối Hư Không Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6340
  },
  {
    "name": "Cá Đuối Hư Không U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6190
  },
  {
    "name": "Cá Đuối Hư Không Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6830
  },
  {
    "name": "Cá Đuối Hư Không Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6530
  },
  {
    "name": "Cá Đuối Hư Không Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6730
  },
  {
    "name": "Cá Đuối Hư Không Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7420
  },
  {
    "name": "Cá Mập Lôi Điện Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3790
  },
  {
    "name": "Cá Mập Lôi Điện Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3890
  },
  {
    "name": "Cá Mập Lôi Điện Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4030
  },
  {
    "name": "Cá Mập Lôi Điện Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4290
  },
  {
    "name": "Cá Mập Lôi Điện Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4690
  },
  {
    "name": "Cá Mập Lôi Điện Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4780
  },
  {
    "name": "Cá Mập Lôi Điện Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4460
  },
  {
    "name": "Cá Mập Lôi Điện Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4220
  },
  {
    "name": "Cá Mập Lôi Điện U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4120
  },
  {
    "name": "Cá Mập Lôi Điện Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4550
  },
  {
    "name": "Cá Mập Lôi Điện Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4360
  },
  {
    "name": "Cá Mập Lôi Điện Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4490
  },
  {
    "name": "Cá Mập Lôi Điện Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4950
  },
  {
    "name": "Cá Voi Tinh Tú Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15870
  },
  {
    "name": "Cá Voi Tinh Tú Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16280
  },
  {
    "name": "Cá Voi Tinh Tú Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16840
  },
  {
    "name": "Cá Voi Tinh Tú Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17940
  },
  {
    "name": "Cá Voi Tinh Tú Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19600
  },
  {
    "name": "Cá Voi Tinh Tú Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20010
  },
  {
    "name": "Cá Voi Tinh Tú Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18630
  },
  {
    "name": "Cá Voi Tinh Tú Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17660
  },
  {
    "name": "Cá Voi Tinh Tú U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17250
  },
  {
    "name": "Cá Voi Tinh Tú Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19040
  },
  {
    "name": "Cá Voi Tinh Tú Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18220
  },
  {
    "name": "Cá Voi Tinh Tú Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18770
  },
  {
    "name": "Cá Voi Tinh Tú Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20700
  },
  {
    "name": "Cá Chép Hóa Rồng Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6440
  },
  {
    "name": "Cá Chép Hóa Rồng Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6610
  },
  {
    "name": "Cá Chép Hóa Rồng Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6830
  },
  {
    "name": "Cá Chép Hóa Rồng Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7280
  },
  {
    "name": "Cá Chép Hóa Rồng Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7950
  },
  {
    "name": "Cá Chép Hóa Rồng Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8120
  },
  {
    "name": "Cá Chép Hóa Rồng Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7560
  },
  {
    "name": "Cá Chép Hóa Rồng Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7170
  },
  {
    "name": "Cá Chép Hóa Rồng U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7000
  },
  {
    "name": "Cá Chép Hóa Rồng Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7730
  },
  {
    "name": "Cá Chép Hóa Rồng Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7390
  },
  {
    "name": "Cá Chép Hóa Rồng Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7620
  },
  {
    "name": "Cá Chép Hóa Rồng Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8400
  },
  {
    "name": "Cá Ngọc Bích Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 910
  },
  {
    "name": "Cá Ngọc Bích Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 930
  },
  {
    "name": "Cá Ngọc Bích Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 960
  },
  {
    "name": "Cá Ngọc Bích Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1030
  },
  {
    "name": "Cá Ngọc Bích Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1120
  },
  {
    "name": "Cá Ngọc Bích Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1150
  },
  {
    "name": "Cá Ngọc Bích Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1070
  },
  {
    "name": "Cá Ngọc Bích Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1010
  },
  {
    "name": "Cá Ngọc Bích U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 990
  },
  {
    "name": "Cá Ngọc Bích Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1090
  },
  {
    "name": "Cá Ngọc Bích Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1040
  },
  {
    "name": "Cá Ngọc Bích Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1070
  },
  {
    "name": "Cá Ngọc Bích Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1180
  },
  {
    "name": "Cá Pha Lê Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1360
  },
  {
    "name": "Cá Pha Lê Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1390
  },
  {
    "name": "Cá Pha Lê Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1440
  },
  {
    "name": "Cá Pha Lê Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1530
  },
  {
    "name": "Cá Pha Lê Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Cá Pha Lê Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1710
  },
  {
    "name": "Cá Pha Lê Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1590
  },
  {
    "name": "Cá Pha Lê Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1510
  },
  {
    "name": "Cá Pha Lê U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Cá Pha Lê Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1630
  },
  {
    "name": "Cá Pha Lê Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Cá Pha Lê Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Cá Pha Lê Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1770
  },
  {
    "name": "Cá Dung Nham Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3330
  },
  {
    "name": "Cá Dung Nham Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3420
  },
  {
    "name": "Cá Dung Nham Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3540
  },
  {
    "name": "Cá Dung Nham Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3770
  },
  {
    "name": "Cá Dung Nham Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4120
  },
  {
    "name": "Cá Dung Nham Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4200
  },
  {
    "name": "Cá Dung Nham Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3920
  },
  {
    "name": "Cá Dung Nham Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3710
  },
  {
    "name": "Cá Dung Nham U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3620
  },
  {
    "name": "Cá Dung Nham Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4000
  },
  {
    "name": "Cá Dung Nham Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3830
  },
  {
    "name": "Cá Dung Nham Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3940
  },
  {
    "name": "Cá Dung Nham Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4350
  },
  {
    "name": "Cá Băng Tinh Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1860
  },
  {
    "name": "Cá Băng Tinh Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1910
  },
  {
    "name": "Cá Băng Tinh Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1980
  },
  {
    "name": "Cá Băng Tinh Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2110
  },
  {
    "name": "Cá Băng Tinh Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2300
  },
  {
    "name": "Cá Băng Tinh Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2350
  },
  {
    "name": "Cá Băng Tinh Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2190
  },
  {
    "name": "Cá Băng Tinh Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2070
  },
  {
    "name": "Cá Băng Tinh U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2020
  },
  {
    "name": "Cá Băng Tinh Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2240
  },
  {
    "name": "Cá Băng Tinh Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2140
  },
  {
    "name": "Cá Băng Tinh Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2200
  },
  {
    "name": "Cá Băng Tinh Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2430
  },
  {
    "name": "Cá Phong Ba Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1010
  },
  {
    "name": "Cá Phong Ba Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1040
  },
  {
    "name": "Cá Phong Ba Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1070
  },
  {
    "name": "Cá Phong Ba Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1140
  },
  {
    "name": "Cá Phong Ba Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1250
  },
  {
    "name": "Cá Phong Ba Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1280
  },
  {
    "name": "Cá Phong Ba Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1190
  },
  {
    "name": "Cá Phong Ba Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1130
  },
  {
    "name": "Cá Phong Ba U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1100
  },
  {
    "name": "Cá Phong Ba Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1210
  },
  {
    "name": "Cá Phong Ba Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1160
  },
  {
    "name": "Cá Phong Ba Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1200
  },
  {
    "name": "Cá Phong Ba Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1320
  },
  {
    "name": "Cá Huyết Nguyệt Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5860
  },
  {
    "name": "Cá Huyết Nguyệt Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6020
  },
  {
    "name": "Cá Huyết Nguyệt Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6220
  },
  {
    "name": "Cá Huyết Nguyệt Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6630
  },
  {
    "name": "Cá Huyết Nguyệt Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7240
  },
  {
    "name": "Cá Huyết Nguyệt Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7400
  },
  {
    "name": "Cá Huyết Nguyệt Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6880
  },
  {
    "name": "Cá Huyết Nguyệt Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6530
  },
  {
    "name": "Cá Huyết Nguyệt U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6380
  },
  {
    "name": "Cá Huyết Nguyệt Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7040
  },
  {
    "name": "Cá Huyết Nguyệt Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6730
  },
  {
    "name": "Cá Huyết Nguyệt Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6940
  },
  {
    "name": "Cá Huyết Nguyệt Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7650
  },
  {
    "name": "Cá Thần Quang Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 14490
  },
  {
    "name": "Cá Thần Quang Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 14870
  },
  {
    "name": "Cá Thần Quang Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 15370
  },
  {
    "name": "Cá Thần Quang Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 16380
  },
  {
    "name": "Cá Thần Quang Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17890
  },
  {
    "name": "Cá Thần Quang Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18270
  },
  {
    "name": "Cá Thần Quang Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 17010
  },
  {
    "name": "Cá Thần Quang Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 16130
  },
  {
    "name": "Cá Thần Quang U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 15750
  },
  {
    "name": "Cá Thần Quang Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17390
  },
  {
    "name": "Cá Thần Quang Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 16630
  },
  {
    "name": "Cá Thần Quang Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Secret",
    "baseGold": 17140
  },
  {
    "name": "Cá Thần Quang Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18900
  },
  {
    "name": "Cá Hắc Ám Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3390
  },
  {
    "name": "Cá Hắc Ám Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3480
  },
  {
    "name": "Cá Hắc Ám Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3600
  },
  {
    "name": "Cá Hắc Ám Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3840
  },
  {
    "name": "Cá Hắc Ám Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4190
  },
  {
    "name": "Cá Hắc Ám Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4280
  },
  {
    "name": "Cá Hắc Ám Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3980
  },
  {
    "name": "Cá Hắc Ám Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3780
  },
  {
    "name": "Cá Hắc Ám U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3690
  },
  {
    "name": "Cá Hắc Ám Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4070
  },
  {
    "name": "Cá Hắc Ám Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3890
  },
  {
    "name": "Cá Hắc Ám Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4010
  },
  {
    "name": "Cá Hắc Ám Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4420
  },
  {
    "name": "Cá Thời Không Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17020
  },
  {
    "name": "Cá Thời Không Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17460
  },
  {
    "name": "Cá Thời Không Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18060
  },
  {
    "name": "Cá Thời Không Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19240
  },
  {
    "name": "Cá Thời Không Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 21020
  },
  {
    "name": "Cá Thời Không Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 21460
  },
  {
    "name": "Cá Thời Không Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19980
  },
  {
    "name": "Cá Thời Không Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18940
  },
  {
    "name": "Cá Thời Không U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18500
  },
  {
    "name": "Cá Thời Không Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20420
  },
  {
    "name": "Cá Thời Không Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19540
  },
  {
    "name": "Cá Thời Không Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 20130
  },
  {
    "name": "Cá Thời Không Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 22200
  },
  {
    "name": "Cá Nhật Thực Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6090
  },
  {
    "name": "Cá Nhật Thực Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6250
  },
  {
    "name": "Cá Nhật Thực Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6470
  },
  {
    "name": "Cá Nhật Thực Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6890
  },
  {
    "name": "Cá Nhật Thực Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7530
  },
  {
    "name": "Cá Nhật Thực Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7680
  },
  {
    "name": "Cá Nhật Thực Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7160
  },
  {
    "name": "Cá Nhật Thực Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6780
  },
  {
    "name": "Cá Nhật Thực U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6620
  },
  {
    "name": "Cá Nhật Thực Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7310
  },
  {
    "name": "Cá Nhật Thực Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7000
  },
  {
    "name": "Cá Nhật Thực Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7210
  },
  {
    "name": "Cá Nhật Thực Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7950
  },
  {
    "name": "Cá Nguyệt Thực Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6040
  },
  {
    "name": "Cá Nguyệt Thực Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6200
  },
  {
    "name": "Cá Nguyệt Thực Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6400
  },
  {
    "name": "Cá Nguyệt Thực Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6820
  },
  {
    "name": "Cá Nguyệt Thực Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7460
  },
  {
    "name": "Cá Nguyệt Thực Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7610
  },
  {
    "name": "Cá Nguyệt Thực Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7090
  },
  {
    "name": "Cá Nguyệt Thực Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6720
  },
  {
    "name": "Cá Nguyệt Thực U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6560
  },
  {
    "name": "Cá Nguyệt Thực Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7240
  },
  {
    "name": "Cá Nguyệt Thực Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6930
  },
  {
    "name": "Cá Nguyệt Thực Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7140
  },
  {
    "name": "Cá Nguyệt Thực Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7880
  },
  {
    "name": "Cá Cầu Vồng Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 980
  },
  {
    "name": "Cá Cầu Vồng Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1000
  },
  {
    "name": "Cá Cầu Vồng Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1040
  },
  {
    "name": "Cá Cầu Vồng Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1100
  },
  {
    "name": "Cá Cầu Vồng Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1210
  },
  {
    "name": "Cá Cầu Vồng Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1230
  },
  {
    "name": "Cá Cầu Vồng Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1150
  },
  {
    "name": "Cá Cầu Vồng Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1090
  },
  {
    "name": "Cá Cầu Vồng U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1060
  },
  {
    "name": "Cá Cầu Vồng Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1170
  },
  {
    "name": "Cá Cầu Vồng Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1120
  },
  {
    "name": "Cá Cầu Vồng Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1160
  },
  {
    "name": "Cá Cầu Vồng Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1280
  },
  {
    "name": "Cá Bướm Ngân Hà Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1250
  },
  {
    "name": "Cá Bướm Ngân Hà Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1290
  },
  {
    "name": "Cá Bướm Ngân Hà Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1330
  },
  {
    "name": "Cá Bướm Ngân Hà Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Cá Bướm Ngân Hà Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1550
  },
  {
    "name": "Cá Bướm Ngân Hà Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1580
  },
  {
    "name": "Cá Bướm Ngân Hà Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1470
  },
  {
    "name": "Cá Bướm Ngân Hà Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1400
  },
  {
    "name": "Cá Bướm Ngân Hà U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1360
  },
  {
    "name": "Cá Bướm Ngân Hà Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1500
  },
  {
    "name": "Cá Bướm Ngân Hà Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1440
  },
  {
    "name": "Cá Bướm Ngân Hà Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 2,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Cá Bướm Ngân Hà Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1640
  },
  {
    "name": "Cá Đèn Hồn Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1380
  },
  {
    "name": "Cá Đèn Hồn Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Cá Đèn Hồn Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1460
  },
  {
    "name": "Cá Đèn Hồn Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Cá Đèn Hồn Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Cá Đèn Hồn Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Cá Đèn Hồn Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1620
  },
  {
    "name": "Cá Đèn Hồn Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1540
  },
  {
    "name": "Cá Đèn Hồn U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1500
  },
  {
    "name": "Cá Đèn Hồn Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1660
  },
  {
    "name": "Cá Đèn Hồn Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1580
  },
  {
    "name": "Cá Đèn Hồn Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1630
  },
  {
    "name": "Cá Đèn Hồn Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1800
  },
  {
    "name": "Cá Xích Quỷ Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3970
  },
  {
    "name": "Cá Xích Quỷ Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4070
  },
  {
    "name": "Cá Xích Quỷ Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4210
  },
  {
    "name": "Cá Xích Quỷ Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4480
  },
  {
    "name": "Cá Xích Quỷ Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4900
  },
  {
    "name": "Cá Xích Quỷ Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 5000
  },
  {
    "name": "Cá Xích Quỷ Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4660
  },
  {
    "name": "Cá Xích Quỷ Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4420
  },
  {
    "name": "Cá Xích Quỷ U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4310
  },
  {
    "name": "Cá Xích Quỷ Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4760
  },
  {
    "name": "Cá Xích Quỷ Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4550
  },
  {
    "name": "Cá Xích Quỷ Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4690
  },
  {
    "name": "Cá Xích Quỷ Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 5180
  },
  {
    "name": "Cá Linh Hồn Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1520
  },
  {
    "name": "Cá Linh Hồn Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Cá Linh Hồn Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1610
  },
  {
    "name": "Cá Linh Hồn Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1720
  },
  {
    "name": "Cá Linh Hồn Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1870
  },
  {
    "name": "Cá Linh Hồn Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1910
  },
  {
    "name": "Cá Linh Hồn Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Cá Linh Hồn Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1690
  },
  {
    "name": "Cá Linh Hồn U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1650
  },
  {
    "name": "Cá Linh Hồn Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1820
  },
  {
    "name": "Cá Linh Hồn Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Cá Linh Hồn Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1800
  },
  {
    "name": "Cá Linh Hồn Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1980
  },
  {
    "name": "Cá Kim Cương Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5400
  },
  {
    "name": "Cá Kim Cương Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5550
  },
  {
    "name": "Cá Kim Cương Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5730
  },
  {
    "name": "Cá Kim Cương Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6110
  },
  {
    "name": "Cá Kim Cương Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6670
  },
  {
    "name": "Cá Kim Cương Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6820
  },
  {
    "name": "Cá Kim Cương Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6340
  },
  {
    "name": "Cá Kim Cương Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6020
  },
  {
    "name": "Cá Kim Cương U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5880
  },
  {
    "name": "Cá Kim Cương Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6490
  },
  {
    "name": "Cá Kim Cương Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6200
  },
  {
    "name": "Cá Kim Cương Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6390
  },
  {
    "name": "Cá Kim Cương Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7050
  },
  {
    "name": "Cá Hoàng Kim Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3560
  },
  {
    "name": "Cá Hoàng Kim Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3660
  },
  {
    "name": "Cá Hoàng Kim Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3780
  },
  {
    "name": "Cá Hoàng Kim Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4030
  },
  {
    "name": "Cá Hoàng Kim Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4400
  },
  {
    "name": "Cá Hoàng Kim Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4500
  },
  {
    "name": "Cá Hoàng Kim Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4180
  },
  {
    "name": "Cá Hoàng Kim Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3970
  },
  {
    "name": "Cá Hoàng Kim U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3880
  },
  {
    "name": "Cá Hoàng Kim Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4280
  },
  {
    "name": "Cá Hoàng Kim Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4090
  },
  {
    "name": "Cá Hoàng Kim Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4220
  },
  {
    "name": "Cá Hoàng Kim Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4650
  },
  {
    "name": "Cá Lục Bảo Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Cá Lục Bảo Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1520
  },
  {
    "name": "Cá Lục Bảo Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1570
  },
  {
    "name": "Cá Lục Bảo Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Cá Lục Bảo Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1830
  },
  {
    "name": "Cá Lục Bảo Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1870
  },
  {
    "name": "Cá Lục Bảo Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Cá Lục Bảo Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1650
  },
  {
    "name": "Cá Lục Bảo U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1610
  },
  {
    "name": "Cá Lục Bảo Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Cá Lục Bảo Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Cá Lục Bảo Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1750
  },
  {
    "name": "Cá Lục Bảo Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1940
  },
  {
    "name": "Cá Hồng Ngọc Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1510
  },
  {
    "name": "Cá Hồng Ngọc Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1550
  },
  {
    "name": "Cá Hồng Ngọc Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Cá Hồng Ngọc Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Cá Hồng Ngọc Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1860
  },
  {
    "name": "Cá Hồng Ngọc Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1900
  },
  {
    "name": "Cá Hồng Ngọc Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1770
  },
  {
    "name": "Cá Hồng Ngọc Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Cá Hồng Ngọc U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1640
  },
  {
    "name": "Cá Hồng Ngọc Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1810
  },
  {
    "name": "Cá Hồng Ngọc Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1730
  },
  {
    "name": "Cá Hồng Ngọc Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Cá Hồng Ngọc Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1960
  },
  {
    "name": "Cá Thiên Thần Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5580
  },
  {
    "name": "Cá Thiên Thần Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5720
  },
  {
    "name": "Cá Thiên Thần Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 5920
  },
  {
    "name": "Cá Thiên Thần Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6300
  },
  {
    "name": "Cá Thiên Thần Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6890
  },
  {
    "name": "Cá Thiên Thần Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7030
  },
  {
    "name": "Cá Thiên Thần Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6550
  },
  {
    "name": "Cá Thiên Thần Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6210
  },
  {
    "name": "Cá Thiên Thần U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6060
  },
  {
    "name": "Cá Thiên Thần Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6690
  },
  {
    "name": "Cá Thiên Thần Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6400
  },
  {
    "name": "Cá Thiên Thần Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Huyền thoại",
    "baseGold": 6600
  },
  {
    "name": "Cá Thiên Thần Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 7280
  },
  {
    "name": "Cá Ác Ma Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5810
  },
  {
    "name": "Cá Ác Ma Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5960
  },
  {
    "name": "Cá Ác Ma Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6160
  },
  {
    "name": "Cá Ác Ma Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6560
  },
  {
    "name": "Cá Ác Ma Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7170
  },
  {
    "name": "Cá Ác Ma Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7320
  },
  {
    "name": "Cá Ác Ma Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6820
  },
  {
    "name": "Cá Ác Ma Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6460
  },
  {
    "name": "Cá Ác Ma U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6310
  },
  {
    "name": "Cá Ác Ma Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6970
  },
  {
    "name": "Cá Ác Ma Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6670
  },
  {
    "name": "Cá Ác Ma Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6870
  },
  {
    "name": "Cá Ác Ma Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7580
  },
  {
    "name": "Cá Sấm Sét Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3100
  },
  {
    "name": "Cá Sấm Sét Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3190
  },
  {
    "name": "Cá Sấm Sét Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3290
  },
  {
    "name": "Cá Sấm Sét Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3510
  },
  {
    "name": "Cá Sấm Sét Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3830
  },
  {
    "name": "Cá Sấm Sét Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3920
  },
  {
    "name": "Cá Sấm Sét Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3650
  },
  {
    "name": "Cá Sấm Sét Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3460
  },
  {
    "name": "Cá Sấm Sét U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3380
  },
  {
    "name": "Cá Sấm Sét Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3730
  },
  {
    "name": "Cá Sấm Sét Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3560
  },
  {
    "name": "Cá Sấm Sét Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3670
  },
  {
    "name": "Cá Sấm Sét Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4050
  },
  {
    "name": "Cá Mưa Sao Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1660
  },
  {
    "name": "Cá Mưa Sao Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Cá Mưa Sao Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1760
  },
  {
    "name": "Cá Mưa Sao Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1870
  },
  {
    "name": "Cá Mưa Sao Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2040
  },
  {
    "name": "Cá Mưa Sao Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2090
  },
  {
    "name": "Cá Mưa Sao Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1940
  },
  {
    "name": "Cá Mưa Sao Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1840
  },
  {
    "name": "Cá Mưa Sao U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1800
  },
  {
    "name": "Cá Mưa Sao Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1990
  },
  {
    "name": "Cá Mưa Sao Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1900
  },
  {
    "name": "Cá Mưa Sao Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1960
  },
  {
    "name": "Cá Mưa Sao Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2160
  },
  {
    "name": "Cá Cổ Ngữ Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3450
  },
  {
    "name": "Cá Cổ Ngữ Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3540
  },
  {
    "name": "Cá Cổ Ngữ Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3660
  },
  {
    "name": "Cá Cổ Ngữ Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3900
  },
  {
    "name": "Cá Cổ Ngữ Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4260
  },
  {
    "name": "Cá Cổ Ngữ Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4350
  },
  {
    "name": "Cá Cổ Ngữ Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4050
  },
  {
    "name": "Cá Cổ Ngữ Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3840
  },
  {
    "name": "Cá Cổ Ngữ U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3750
  },
  {
    "name": "Cá Cổ Ngữ Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4140
  },
  {
    "name": "Cá Cổ Ngữ Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 3960
  },
  {
    "name": "Cá Cổ Ngữ Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Sử thi",
    "baseGold": 4080
  },
  {
    "name": "Cá Cổ Ngữ Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4500
  },
  {
    "name": "Cá Mộng Cảnh Hỏa Diễm",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1050
  },
  {
    "name": "Cá Mộng Cảnh Băng Giá",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1070
  },
  {
    "name": "Cá Mộng Cảnh Lôi Đình",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1110
  },
  {
    "name": "Cá Mộng Cảnh Tinh Vân",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1180
  },
  {
    "name": "Cá Mộng Cảnh Hư Không",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1290
  },
  {
    "name": "Cá Mộng Cảnh Thần Thánh",
    "group": "fantasy",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1320
  },
  {
    "name": "Cá Mộng Cảnh Huyết Ảnh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1230
  },
  {
    "name": "Cá Mộng Cảnh Hoàng Gia",
    "group": "fantasy",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1160
  },
  {
    "name": "Cá Mộng Cảnh U Linh",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1140
  },
  {
    "name": "Cá Mộng Cảnh Ngân Hà",
    "group": "fantasy",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1260
  },
  {
    "name": "Cá Mộng Cảnh Thiên Hà",
    "group": "fantasy",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1200
  },
  {
    "name": "Cá Mộng Cảnh Cực Quang",
    "group": "fantasy",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 1240
  },
  {
    "name": "Cá Mộng Cảnh Hỗn Nguyên",
    "group": "fantasy",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1360
  }
];

  window.FISH_FANTASY_DB = LIST;

  if (window.FISH_EXP && Array.isArray(window.FISH_EXP.EXPANDED_POOL)) {
    window.FISH_EXP.EXPANDED_POOL.push(...LIST);
  } else {
    window.__PENDING_FISH_LISTS__ = window.__PENDING_FISH_LISTS__ || [];
    window.__PENDING_FISH_LISTS__.push(...LIST);
  }

  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "db_fantasy",
      tab: "Giả",
      title: "Giả Tưởng & Thủy Quái (520 loài)",
      note: "Cá nguyên tố, ngân hà, thần thoại & boss.",
      items: LIST.slice(0, 60).map((f) => ({
        name: f.name,
        badge: f.rarity + " • Bóng " + f.shadow,
        color: f.rarity === "Secret" ? "#f472b6" : f.rarity === "Huyền thoại" ? "#facc15" : f.rarity === "Sử thi" ? "#c084fc" : f.rarity === "Hiếm" ? "#38bdf8" : f.rarity === "Khá" ? "#4ade80" : "#cbd5e1",
        desc: "Giá gốc: " + f.baseGold.toLocaleString("vi-VN") + "v • Giờ: " + (f.time === "all" ? "Cả ngày" : f.time === "day" ? "Ngày" : "Đêm")
      }))
    });
  }
})();
