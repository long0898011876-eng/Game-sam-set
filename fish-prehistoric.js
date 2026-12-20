/* =========================================================
 * fish-prehistoric.js — Tiền Sử (Hóa Thạch) (520 loài)
 * - Tự động nối vào window.FISH_EXP.EXPANDED_POOL (nếu có)
 * - Có thể tra cứu qua window.FISH_PREHISTORIC_DB
 * ========================================================= */
(() => {
  if (window.__FISH_PREHISTORIC_DB_LOADED__) return;
  window.__FISH_PREHISTORIC_DB_LOADED__ = true;

  const LIST = [
  {
    "name": "Dunkleosteus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3200
  },
  {
    "name": "Dunkleosteus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3580
  },
  {
    "name": "Dunkleosteus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3780
  },
  {
    "name": "Dunkleosteus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3900
  },
  {
    "name": "Dunkleosteus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3680
  },
  {
    "name": "Dunkleosteus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3840
  },
  {
    "name": "Dunkleosteus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3520
  },
  {
    "name": "Dunkleosteus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4220
  },
  {
    "name": "Dunkleosteus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 4030
  },
  {
    "name": "Dunkleosteus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4420
  },
  {
    "name": "Dunkleosteus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4640
  },
  {
    "name": "Dunkleosteus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4800
  },
  {
    "name": "Dunkleosteus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3460
  },
  {
    "name": "Helicoprion Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 4900
  },
  {
    "name": "Helicoprion Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5490
  },
  {
    "name": "Helicoprion Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5780
  },
  {
    "name": "Helicoprion Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5980
  },
  {
    "name": "Helicoprion Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5640
  },
  {
    "name": "Helicoprion Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5880
  },
  {
    "name": "Helicoprion Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5390
  },
  {
    "name": "Helicoprion Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6470
  },
  {
    "name": "Helicoprion Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 6170
  },
  {
    "name": "Helicoprion Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6760
  },
  {
    "name": "Helicoprion Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7100
  },
  {
    "name": "Helicoprion Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7350
  },
  {
    "name": "Helicoprion Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Huyền thoại",
    "baseGold": 5290
  },
  {
    "name": "Coelacanth Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1900
  },
  {
    "name": "Coelacanth Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2130
  },
  {
    "name": "Coelacanth Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2240
  },
  {
    "name": "Coelacanth Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2320
  },
  {
    "name": "Coelacanth Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2180
  },
  {
    "name": "Coelacanth Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2280
  },
  {
    "name": "Coelacanth Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2090
  },
  {
    "name": "Coelacanth Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2510
  },
  {
    "name": "Coelacanth Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2390
  },
  {
    "name": "Coelacanth Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2620
  },
  {
    "name": "Coelacanth Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2760
  },
  {
    "name": "Coelacanth Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2850
  },
  {
    "name": "Coelacanth Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2050
  },
  {
    "name": "Megalodon Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12200
  },
  {
    "name": "Megalodon Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13660
  },
  {
    "name": "Megalodon Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14400
  },
  {
    "name": "Megalodon Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14880
  },
  {
    "name": "Megalodon Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14030
  },
  {
    "name": "Megalodon Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14640
  },
  {
    "name": "Megalodon Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13420
  },
  {
    "name": "Megalodon Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16100
  },
  {
    "name": "Megalodon Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15370
  },
  {
    "name": "Megalodon Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16840
  },
  {
    "name": "Megalodon Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17690
  },
  {
    "name": "Megalodon Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18300
  },
  {
    "name": "Megalodon Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13180
  },
  {
    "name": "Leedsichthys Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5800
  },
  {
    "name": "Leedsichthys Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6500
  },
  {
    "name": "Leedsichthys Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6840
  },
  {
    "name": "Leedsichthys Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7080
  },
  {
    "name": "Leedsichthys Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6670
  },
  {
    "name": "Leedsichthys Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6960
  },
  {
    "name": "Leedsichthys Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6380
  },
  {
    "name": "Leedsichthys Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7660
  },
  {
    "name": "Leedsichthys Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7310
  },
  {
    "name": "Leedsichthys Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8000
  },
  {
    "name": "Leedsichthys Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8410
  },
  {
    "name": "Leedsichthys Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8700
  },
  {
    "name": "Leedsichthys Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6260
  },
  {
    "name": "Xiphactinus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2650
  },
  {
    "name": "Xiphactinus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2970
  },
  {
    "name": "Xiphactinus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3130
  },
  {
    "name": "Xiphactinus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3230
  },
  {
    "name": "Xiphactinus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3050
  },
  {
    "name": "Xiphactinus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3180
  },
  {
    "name": "Xiphactinus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2920
  },
  {
    "name": "Xiphactinus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3500
  },
  {
    "name": "Xiphactinus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3340
  },
  {
    "name": "Xiphactinus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3660
  },
  {
    "name": "Xiphactinus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3840
  },
  {
    "name": "Xiphactinus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3980
  },
  {
    "name": "Xiphactinus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2860
  },
  {
    "name": "Cretoxyrhina Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2800
  },
  {
    "name": "Cretoxyrhina Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3140
  },
  {
    "name": "Cretoxyrhina Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3300
  },
  {
    "name": "Cretoxyrhina Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3420
  },
  {
    "name": "Cretoxyrhina Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3220
  },
  {
    "name": "Cretoxyrhina Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3360
  },
  {
    "name": "Cretoxyrhina Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3080
  },
  {
    "name": "Cretoxyrhina Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3700
  },
  {
    "name": "Cretoxyrhina Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3530
  },
  {
    "name": "Cretoxyrhina Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3860
  },
  {
    "name": "Cretoxyrhina Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4060
  },
  {
    "name": "Cretoxyrhina Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4200
  },
  {
    "name": "Cretoxyrhina Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3020
  },
  {
    "name": "Stethacanthus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1550
  },
  {
    "name": "Stethacanthus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Stethacanthus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1830
  },
  {
    "name": "Stethacanthus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1890
  },
  {
    "name": "Stethacanthus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Stethacanthus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1860
  },
  {
    "name": "Stethacanthus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1710
  },
  {
    "name": "Stethacanthus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2050
  },
  {
    "name": "Stethacanthus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1950
  },
  {
    "name": "Stethacanthus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2140
  },
  {
    "name": "Stethacanthus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2250
  },
  {
    "name": "Stethacanthus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2320
  },
  {
    "name": "Stethacanthus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1670
  },
  {
    "name": "Cladoselache Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 760
  },
  {
    "name": "Cladoselache Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 850
  },
  {
    "name": "Cladoselache Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 900
  },
  {
    "name": "Cladoselache Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 930
  },
  {
    "name": "Cladoselache Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 870
  },
  {
    "name": "Cladoselache Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 910
  },
  {
    "name": "Cladoselache Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 840
  },
  {
    "name": "Cladoselache Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1000
  },
  {
    "name": "Cladoselache Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 960
  },
  {
    "name": "Cladoselache Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1050
  },
  {
    "name": "Cladoselache Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1100
  },
  {
    "name": "Cladoselache Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1140
  },
  {
    "name": "Cladoselache Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 820
  },
  {
    "name": "Orthacanthus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Orthacanthus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1660
  },
  {
    "name": "Orthacanthus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1750
  },
  {
    "name": "Orthacanthus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1810
  },
  {
    "name": "Orthacanthus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Orthacanthus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1780
  },
  {
    "name": "Orthacanthus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1630
  },
  {
    "name": "Orthacanthus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1950
  },
  {
    "name": "Orthacanthus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1860
  },
  {
    "name": "Orthacanthus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2040
  },
  {
    "name": "Orthacanthus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2150
  },
  {
    "name": "Orthacanthus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2220
  },
  {
    "name": "Orthacanthus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Hybodus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1320
  },
  {
    "name": "Hybodus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Hybodus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Hybodus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1610
  },
  {
    "name": "Hybodus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1520
  },
  {
    "name": "Hybodus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1580
  },
  {
    "name": "Hybodus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1450
  },
  {
    "name": "Hybodus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Hybodus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1660
  },
  {
    "name": "Hybodus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1820
  },
  {
    "name": "Hybodus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1910
  },
  {
    "name": "Hybodus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1980
  },
  {
    "name": "Hybodus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1430
  },
  {
    "name": "Edestus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2700
  },
  {
    "name": "Edestus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3020
  },
  {
    "name": "Edestus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3190
  },
  {
    "name": "Edestus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3290
  },
  {
    "name": "Edestus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3100
  },
  {
    "name": "Edestus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3240
  },
  {
    "name": "Edestus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2970
  },
  {
    "name": "Edestus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3560
  },
  {
    "name": "Edestus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3400
  },
  {
    "name": "Edestus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3730
  },
  {
    "name": "Edestus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3920
  },
  {
    "name": "Edestus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4050
  },
  {
    "name": "Edestus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2920
  },
  {
    "name": "Mosasaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 12800
  },
  {
    "name": "Mosasaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14340
  },
  {
    "name": "Mosasaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15100
  },
  {
    "name": "Mosasaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15620
  },
  {
    "name": "Mosasaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14720
  },
  {
    "name": "Mosasaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 15360
  },
  {
    "name": "Mosasaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 14080
  },
  {
    "name": "Mosasaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16900
  },
  {
    "name": "Mosasaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 16130
  },
  {
    "name": "Mosasaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 17660
  },
  {
    "name": "Mosasaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 18560
  },
  {
    "name": "Mosasaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 19200
  },
  {
    "name": "Mosasaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Secret",
    "baseGold": 13820
  },
  {
    "name": "Plesiosaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5600
  },
  {
    "name": "Plesiosaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6270
  },
  {
    "name": "Plesiosaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6610
  },
  {
    "name": "Plesiosaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6830
  },
  {
    "name": "Plesiosaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6440
  },
  {
    "name": "Plesiosaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6720
  },
  {
    "name": "Plesiosaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6160
  },
  {
    "name": "Plesiosaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7390
  },
  {
    "name": "Plesiosaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7060
  },
  {
    "name": "Plesiosaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7730
  },
  {
    "name": "Plesiosaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8120
  },
  {
    "name": "Plesiosaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8400
  },
  {
    "name": "Plesiosaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6050
  },
  {
    "name": "Elasmosaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5400
  },
  {
    "name": "Elasmosaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6050
  },
  {
    "name": "Elasmosaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6370
  },
  {
    "name": "Elasmosaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6590
  },
  {
    "name": "Elasmosaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6210
  },
  {
    "name": "Elasmosaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6480
  },
  {
    "name": "Elasmosaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5940
  },
  {
    "name": "Elasmosaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7130
  },
  {
    "name": "Elasmosaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6800
  },
  {
    "name": "Elasmosaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7450
  },
  {
    "name": "Elasmosaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7830
  },
  {
    "name": "Elasmosaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8100
  },
  {
    "name": "Elasmosaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5830
  },
  {
    "name": "Ichthyosaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2300
  },
  {
    "name": "Ichthyosaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2580
  },
  {
    "name": "Ichthyosaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2710
  },
  {
    "name": "Ichthyosaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2810
  },
  {
    "name": "Ichthyosaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2640
  },
  {
    "name": "Ichthyosaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2760
  },
  {
    "name": "Ichthyosaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2530
  },
  {
    "name": "Ichthyosaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3040
  },
  {
    "name": "Ichthyosaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2900
  },
  {
    "name": "Ichthyosaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3170
  },
  {
    "name": "Ichthyosaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3340
  },
  {
    "name": "Ichthyosaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3450
  },
  {
    "name": "Ichthyosaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2480
  },
  {
    "name": "Liopleurodon Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6100
  },
  {
    "name": "Liopleurodon Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6830
  },
  {
    "name": "Liopleurodon Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7200
  },
  {
    "name": "Liopleurodon Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7440
  },
  {
    "name": "Liopleurodon Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7010
  },
  {
    "name": "Liopleurodon Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7320
  },
  {
    "name": "Liopleurodon Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6710
  },
  {
    "name": "Liopleurodon Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8050
  },
  {
    "name": "Liopleurodon Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7690
  },
  {
    "name": "Liopleurodon Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8420
  },
  {
    "name": "Liopleurodon Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8840
  },
  {
    "name": "Liopleurodon Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 9150
  },
  {
    "name": "Liopleurodon Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6590
  },
  {
    "name": "Kronosaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5900
  },
  {
    "name": "Kronosaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6610
  },
  {
    "name": "Kronosaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6960
  },
  {
    "name": "Kronosaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7200
  },
  {
    "name": "Kronosaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6780
  },
  {
    "name": "Kronosaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7080
  },
  {
    "name": "Kronosaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6490
  },
  {
    "name": "Kronosaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7790
  },
  {
    "name": "Kronosaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7430
  },
  {
    "name": "Kronosaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8140
  },
  {
    "name": "Kronosaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8560
  },
  {
    "name": "Kronosaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8850
  },
  {
    "name": "Kronosaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6370
  },
  {
    "name": "Pliosaurus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3400
  },
  {
    "name": "Pliosaurus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3810
  },
  {
    "name": "Pliosaurus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4010
  },
  {
    "name": "Pliosaurus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4150
  },
  {
    "name": "Pliosaurus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3910
  },
  {
    "name": "Pliosaurus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4080
  },
  {
    "name": "Pliosaurus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3740
  },
  {
    "name": "Pliosaurus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4490
  },
  {
    "name": "Pliosaurus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4280
  },
  {
    "name": "Pliosaurus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4690
  },
  {
    "name": "Pliosaurus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4930
  },
  {
    "name": "Pliosaurus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 5100
  },
  {
    "name": "Pliosaurus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3670
  },
  {
    "name": "Ammonite Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 620
  },
  {
    "name": "Ammonite Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 690
  },
  {
    "name": "Ammonite Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 730
  },
  {
    "name": "Ammonite Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 760
  },
  {
    "name": "Ammonite Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 710
  },
  {
    "name": "Ammonite Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 740
  },
  {
    "name": "Ammonite Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 680
  },
  {
    "name": "Ammonite Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 820
  },
  {
    "name": "Ammonite Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 780
  },
  {
    "name": "Ammonite Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 860
  },
  {
    "name": "Ammonite Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 900
  },
  {
    "name": "Ammonite Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 930
  },
  {
    "name": "Ammonite Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 670
  },
  {
    "name": "Trilobite Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 260
  },
  {
    "name": "Trilobite Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Trilobite Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Trilobite Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 320
  },
  {
    "name": "Trilobite Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 300
  },
  {
    "name": "Trilobite Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Trilobite Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 290
  },
  {
    "name": "Trilobite Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 340
  },
  {
    "name": "Trilobite Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 330
  },
  {
    "name": "Trilobite Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 360
  },
  {
    "name": "Trilobite Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 380
  },
  {
    "name": "Trilobite Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 390
  },
  {
    "name": "Trilobite Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 1,
    "rarity": "Thường",
    "baseGold": 280
  },
  {
    "name": "Anomalocaris Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1120
  },
  {
    "name": "Anomalocaris Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1250
  },
  {
    "name": "Anomalocaris Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1320
  },
  {
    "name": "Anomalocaris Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1370
  },
  {
    "name": "Anomalocaris Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1290
  },
  {
    "name": "Anomalocaris Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1340
  },
  {
    "name": "Anomalocaris Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1230
  },
  {
    "name": "Anomalocaris Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1480
  },
  {
    "name": "Anomalocaris Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1410
  },
  {
    "name": "Anomalocaris Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1550
  },
  {
    "name": "Anomalocaris Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1620
  },
  {
    "name": "Anomalocaris Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Anomalocaris Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1210
  },
  {
    "name": "Cameroceras Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2500
  },
  {
    "name": "Cameroceras Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2800
  },
  {
    "name": "Cameroceras Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2950
  },
  {
    "name": "Cameroceras Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3050
  },
  {
    "name": "Cameroceras Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2880
  },
  {
    "name": "Cameroceras Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3000
  },
  {
    "name": "Cameroceras Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2750
  },
  {
    "name": "Cameroceras Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3300
  },
  {
    "name": "Cameroceras Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3150
  },
  {
    "name": "Cameroceras Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3450
  },
  {
    "name": "Cameroceras Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3620
  },
  {
    "name": "Cameroceras Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3750
  },
  {
    "name": "Cameroceras Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2700
  },
  {
    "name": "Eurypterid Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Eurypterid Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1590
  },
  {
    "name": "Eurypterid Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1680
  },
  {
    "name": "Eurypterid Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1730
  },
  {
    "name": "Eurypterid Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1630
  },
  {
    "name": "Eurypterid Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Eurypterid Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Eurypterid Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1870
  },
  {
    "name": "Eurypterid Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1790
  },
  {
    "name": "Eurypterid Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1960
  },
  {
    "name": "Eurypterid Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2060
  },
  {
    "name": "Eurypterid Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2130
  },
  {
    "name": "Eurypterid Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1530
  },
  {
    "name": "Archelon Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2950
  },
  {
    "name": "Archelon Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3300
  },
  {
    "name": "Archelon Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3480
  },
  {
    "name": "Archelon Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3600
  },
  {
    "name": "Archelon Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3390
  },
  {
    "name": "Archelon Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3540
  },
  {
    "name": "Archelon Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3250
  },
  {
    "name": "Archelon Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3890
  },
  {
    "name": "Archelon Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3720
  },
  {
    "name": "Archelon Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4070
  },
  {
    "name": "Archelon Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4280
  },
  {
    "name": "Archelon Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4420
  },
  {
    "name": "Archelon Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3190
  },
  {
    "name": "Sarcosuchus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5100
  },
  {
    "name": "Sarcosuchus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5710
  },
  {
    "name": "Sarcosuchus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6020
  },
  {
    "name": "Sarcosuchus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6220
  },
  {
    "name": "Sarcosuchus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5860
  },
  {
    "name": "Sarcosuchus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6120
  },
  {
    "name": "Sarcosuchus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5610
  },
  {
    "name": "Sarcosuchus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6730
  },
  {
    "name": "Sarcosuchus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6430
  },
  {
    "name": "Sarcosuchus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7040
  },
  {
    "name": "Sarcosuchus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7400
  },
  {
    "name": "Sarcosuchus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7650
  },
  {
    "name": "Sarcosuchus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5510
  },
  {
    "name": "Deinosuchus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5250
  },
  {
    "name": "Deinosuchus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5880
  },
  {
    "name": "Deinosuchus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6200
  },
  {
    "name": "Deinosuchus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6400
  },
  {
    "name": "Deinosuchus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6040
  },
  {
    "name": "Deinosuchus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6300
  },
  {
    "name": "Deinosuchus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5780
  },
  {
    "name": "Deinosuchus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6930
  },
  {
    "name": "Deinosuchus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6620
  },
  {
    "name": "Deinosuchus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7240
  },
  {
    "name": "Deinosuchus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7610
  },
  {
    "name": "Deinosuchus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7880
  },
  {
    "name": "Deinosuchus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5670
  },
  {
    "name": "Tullimonstrum Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 590
  },
  {
    "name": "Tullimonstrum Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 660
  },
  {
    "name": "Tullimonstrum Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 700
  },
  {
    "name": "Tullimonstrum Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 720
  },
  {
    "name": "Tullimonstrum Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 680
  },
  {
    "name": "Tullimonstrum Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 710
  },
  {
    "name": "Tullimonstrum Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 650
  },
  {
    "name": "Tullimonstrum Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 780
  },
  {
    "name": "Tullimonstrum Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 740
  },
  {
    "name": "Tullimonstrum Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 810
  },
  {
    "name": "Tullimonstrum Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 860
  },
  {
    "name": "Tullimonstrum Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 880
  },
  {
    "name": "Tullimonstrum Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Khá",
    "baseGold": 640
  },
  {
    "name": "Cephalaspis Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 310
  },
  {
    "name": "Cephalaspis Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 350
  },
  {
    "name": "Cephalaspis Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 370
  },
  {
    "name": "Cephalaspis Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 380
  },
  {
    "name": "Cephalaspis Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 360
  },
  {
    "name": "Cephalaspis Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 370
  },
  {
    "name": "Cephalaspis Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 340
  },
  {
    "name": "Cephalaspis Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 410
  },
  {
    "name": "Cephalaspis Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 390
  },
  {
    "name": "Cephalaspis Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 430
  },
  {
    "name": "Cephalaspis Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 450
  },
  {
    "name": "Cephalaspis Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 460
  },
  {
    "name": "Cephalaspis Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 330
  },
  {
    "name": "Bothriolepis Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 330
  },
  {
    "name": "Bothriolepis Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 370
  },
  {
    "name": "Bothriolepis Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 390
  },
  {
    "name": "Bothriolepis Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 400
  },
  {
    "name": "Bothriolepis Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 380
  },
  {
    "name": "Bothriolepis Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 400
  },
  {
    "name": "Bothriolepis Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 360
  },
  {
    "name": "Bothriolepis Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 440
  },
  {
    "name": "Bothriolepis Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 420
  },
  {
    "name": "Bothriolepis Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 460
  },
  {
    "name": "Bothriolepis Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 480
  },
  {
    "name": "Bothriolepis Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Thường",
    "baseGold": 500
  },
  {
    "name": "Bothriolepis Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 2,
    "rarity": "Thường",
    "baseGold": 360
  },
  {
    "name": "Tiktaalik Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 680
  },
  {
    "name": "Tiktaalik Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 760
  },
  {
    "name": "Tiktaalik Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 800
  },
  {
    "name": "Tiktaalik Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 830
  },
  {
    "name": "Tiktaalik Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 780
  },
  {
    "name": "Tiktaalik Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 820
  },
  {
    "name": "Tiktaalik Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 750
  },
  {
    "name": "Tiktaalik Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 900
  },
  {
    "name": "Tiktaalik Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 860
  },
  {
    "name": "Tiktaalik Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 940
  },
  {
    "name": "Tiktaalik Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 990
  },
  {
    "name": "Tiktaalik Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1020
  },
  {
    "name": "Tiktaalik Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 730
  },
  {
    "name": "Eusthenopteron Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 700
  },
  {
    "name": "Eusthenopteron Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 780
  },
  {
    "name": "Eusthenopteron Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 830
  },
  {
    "name": "Eusthenopteron Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 850
  },
  {
    "name": "Eusthenopteron Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 800
  },
  {
    "name": "Eusthenopteron Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 840
  },
  {
    "name": "Eusthenopteron Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 770
  },
  {
    "name": "Eusthenopteron Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 920
  },
  {
    "name": "Eusthenopteron Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 880
  },
  {
    "name": "Eusthenopteron Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 970
  },
  {
    "name": "Eusthenopteron Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1020
  },
  {
    "name": "Eusthenopteron Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1050
  },
  {
    "name": "Eusthenopteron Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 760
  },
  {
    "name": "Acanthostega Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 980
  },
  {
    "name": "Acanthostega Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1100
  },
  {
    "name": "Acanthostega Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1160
  },
  {
    "name": "Acanthostega Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1200
  },
  {
    "name": "Acanthostega Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1130
  },
  {
    "name": "Acanthostega Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1180
  },
  {
    "name": "Acanthostega Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1080
  },
  {
    "name": "Acanthostega Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1290
  },
  {
    "name": "Acanthostega Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1230
  },
  {
    "name": "Acanthostega Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1350
  },
  {
    "name": "Acanthostega Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1420
  },
  {
    "name": "Acanthostega Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1470
  },
  {
    "name": "Acanthostega Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Hiếm",
    "baseGold": 1060
  },
  {
    "name": "Rhizodus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 2880
  },
  {
    "name": "Rhizodus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3230
  },
  {
    "name": "Rhizodus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3400
  },
  {
    "name": "Rhizodus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3510
  },
  {
    "name": "Rhizodus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3310
  },
  {
    "name": "Rhizodus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3460
  },
  {
    "name": "Rhizodus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3170
  },
  {
    "name": "Rhizodus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3800
  },
  {
    "name": "Rhizodus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3630
  },
  {
    "name": "Rhizodus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 3970
  },
  {
    "name": "Rhizodus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4180
  },
  {
    "name": "Rhizodus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Sử thi",
    "baseGold": 4320
  },
  {
    "name": "Rhizodus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Sử thi",
    "baseGold": 3110
  },
  {
    "name": "Mawsonia Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Mawsonia Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1790
  },
  {
    "name": "Mawsonia Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1890
  },
  {
    "name": "Mawsonia Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1950
  },
  {
    "name": "Mawsonia Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1840
  },
  {
    "name": "Mawsonia Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1920
  },
  {
    "name": "Mawsonia Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1760
  },
  {
    "name": "Mawsonia Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2110
  },
  {
    "name": "Mawsonia Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 2020
  },
  {
    "name": "Mawsonia Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2210
  },
  {
    "name": "Mawsonia Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2320
  },
  {
    "name": "Mawsonia Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2400
  },
  {
    "name": "Mawsonia Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1730
  },
  {
    "name": "Otodus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 5700
  },
  {
    "name": "Otodus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6380
  },
  {
    "name": "Otodus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6730
  },
  {
    "name": "Otodus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6950
  },
  {
    "name": "Otodus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6550
  },
  {
    "name": "Otodus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6840
  },
  {
    "name": "Otodus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6270
  },
  {
    "name": "Otodus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7520
  },
  {
    "name": "Otodus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7180
  },
  {
    "name": "Otodus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 7870
  },
  {
    "name": "Otodus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8260
  },
  {
    "name": "Otodus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 8550
  },
  {
    "name": "Otodus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 6,
    "rarity": "Huyền thoại",
    "baseGold": 6160
  },
  {
    "name": "Squalicorax Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1390
  },
  {
    "name": "Squalicorax Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1560
  },
  {
    "name": "Squalicorax Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1640
  },
  {
    "name": "Squalicorax Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1700
  },
  {
    "name": "Squalicorax Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Squalicorax Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1670
  },
  {
    "name": "Squalicorax Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1530
  },
  {
    "name": "Squalicorax Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1830
  },
  {
    "name": "Squalicorax Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1750
  },
  {
    "name": "Squalicorax Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 1920
  },
  {
    "name": "Squalicorax Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2020
  },
  {
    "name": "Squalicorax Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2080
  },
  {
    "name": "Squalicorax Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1500
  },
  {
    "name": "Ptychodus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 840
  },
  {
    "name": "Ptychodus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 940
  },
  {
    "name": "Ptychodus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 990
  },
  {
    "name": "Ptychodus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1020
  },
  {
    "name": "Ptychodus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 970
  },
  {
    "name": "Ptychodus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1010
  },
  {
    "name": "Ptychodus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 920
  },
  {
    "name": "Ptychodus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1110
  },
  {
    "name": "Ptychodus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1060
  },
  {
    "name": "Ptychodus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1160
  },
  {
    "name": "Ptychodus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1220
  },
  {
    "name": "Ptychodus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Khá",
    "baseGold": 1260
  },
  {
    "name": "Ptychodus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 910
  },
  {
    "name": "Enchodus Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 740
  },
  {
    "name": "Enchodus Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 830
  },
  {
    "name": "Enchodus Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 870
  },
  {
    "name": "Enchodus Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 900
  },
  {
    "name": "Enchodus Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 850
  },
  {
    "name": "Enchodus Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 890
  },
  {
    "name": "Enchodus Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 810
  },
  {
    "name": "Enchodus Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 980
  },
  {
    "name": "Enchodus Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 930
  },
  {
    "name": "Enchodus Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1020
  },
  {
    "name": "Enchodus Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1070
  },
  {
    "name": "Enchodus Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Khá",
    "baseGold": 1110
  },
  {
    "name": "Enchodus Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 3,
    "rarity": "Khá",
    "baseGold": 800
  },
  {
    "name": "Protosphyraena Cổ Đại",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1450
  },
  {
    "name": "Protosphyraena Kỷ Devon",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1620
  },
  {
    "name": "Protosphyraena Kỷ Jura",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1710
  },
  {
    "name": "Protosphyraena Kỷ Phấn Trắng",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1770
  },
  {
    "name": "Protosphyraena Kỷ Tam Điệp",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1670
  },
  {
    "name": "Protosphyraena Kỷ Permi",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1740
  },
  {
    "name": "Protosphyraena Kỷ Cambri",
    "group": "prehistoric",
    "time": "night",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1600
  },
  {
    "name": "Protosphyraena Băng Hà",
    "group": "prehistoric",
    "time": "day",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1910
  },
  {
    "name": "Protosphyraena Hóa Thạch",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1830
  },
  {
    "name": "Protosphyraena Núi Lửa Ngầm",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2000
  },
  {
    "name": "Protosphyraena Hố Sâu Tiền Sử",
    "group": "prehistoric",
    "time": "night",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2100
  },
  {
    "name": "Protosphyraena Hoàng Đế Cổ",
    "group": "prehistoric",
    "time": "all",
    "shadow": 5,
    "rarity": "Hiếm",
    "baseGold": 2180
  },
  {
    "name": "Protosphyraena Nguyên Thủy",
    "group": "prehistoric",
    "time": "all",
    "shadow": 4,
    "rarity": "Hiếm",
    "baseGold": 1570
  }
];

  window.FISH_PREHISTORIC_DB = LIST;

  if (window.FISH_EXP && Array.isArray(window.FISH_EXP.EXPANDED_POOL)) {
    window.FISH_EXP.EXPANDED_POOL.push(...LIST);
  } else {
    window.__PENDING_FISH_LISTS__ = window.__PENDING_FISH_LISTS__ || [];
    window.__PENDING_FISH_LISTS__.push(...LIST);
  }

  if (window.GAME_INDEX && typeof window.GAME_INDEX.registerSection === "function") {
    window.GAME_INDEX.registerSection({
      id: "db_prehistoric",
      tab: "Tiền",
      title: "Tiền Sử (Hóa Thạch) (520 loài)",
      note: "Sinh vật thủy sinh cổ đại & hóa thạch sống.",
      items: LIST.slice(0, 60).map((f) => ({
        name: f.name,
        badge: f.rarity + " • Bóng " + f.shadow,
        color: f.rarity === "Secret" ? "#f472b6" : f.rarity === "Huyền thoại" ? "#facc15" : f.rarity === "Sử thi" ? "#c084fc" : f.rarity === "Hiếm" ? "#38bdf8" : f.rarity === "Khá" ? "#4ade80" : "#cbd5e1",
        desc: "Giá gốc: " + f.baseGold.toLocaleString("vi-VN") + "v • Giờ: " + (f.time === "all" ? "Cả ngày" : f.time === "day" ? "Ngày" : "Đêm")
      }))
    });
  }
})();
