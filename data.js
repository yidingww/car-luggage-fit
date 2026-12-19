window.LUGGAGE_DATA = {
  suitcases: [
    {
      id: "jean",
      owner: "Jean",
      tagEn: 'XL Trunk (~30")',
      tagZh: "30寸加厚胖胖箱",
      dims: "42W × 37D × 80H cm",
      w: 42, d: 37, h: 80, liters: 124,
      noteEn: "124 L outer box · Extra thick (37 cm) & 80 cm tall",
      noteZh: "外廓 124 L · 厚度 37 cm、高度 80 cm",
      color: "#9b4dca", stroke: "#e2c2ff"
    },
    {
      id: "yiding",
      owner: "Yiding Wang",
      tagEn: 'Large (~27")',
      tagZh: "27寸宽体大箱",
      dims: "52W × 33D × 68H cm",
      w: 52, d: 33, h: 68, liters: 117,
      noteEn: "117 L outer box · Wide 52 cm shell",
      noteZh: "外廓 117 L · 52 cm 宽体大箱",
      color: "#179b6b", stroke: "#9ef0cd"
    },
    {
      id: "mingwei",
      owner: "Ming Wei",
      tagEn: 'Medium (~25")',
      tagZh: "25寸中型托运箱",
      dims: "46W × 28D × 68H cm",
      w: 46, d: 28, h: 68, liters: 88,
      noteEn: "88 L outer box · Standard medium check-in",
      noteZh: "外廓 88 L · 标准中型托运箱",
      color: "#0077ed", stroke: "#a8d8ff"
    },
    {
      id: "jel",
      owner: "Jel Lim",
      tagEn: 'Compact Med (~23")',
      tagZh: "23-24寸紧凑托运箱",
      dims: "44W × 28D × 61H cm",
      w: 44, d: 28, h: 61, liters: 75,
      noteEn: "75 L outer box · Compact check-in",
      noteZh: "外廓 75 L · 紧凑型托运箱",
      color: "#e02d4b", stroke: "#ffb3c1"
    }
  ],

  scenarios: {
    raize_up: {
      state: "fail",
      btnEn: "1. Toyota Raize (4 Seats Up)",
      btnZh: "1. Toyota Raize（4人正常坐）",
      badgeEn: "Won't Fit",
      badgeZh: "装不下",
      subEn: "3 bags max squeezed in; 4th bag (+26 cm) overflows trunk",
      subZh: "最多塞3个箱子；第4个超宽 +26 cm 完全露在车外",
      titleEn: "Toyota Raize — Rear Seats Upright for 4 Passengers",
      titleZh: "Toyota Raize — 后排立起坐满4人（空间不足）",
      descEn: "Trunk: 100W × 75.5D (51.5 upper) × 74H cm. Standing Jean, Yiding, and Ming Wei side-by-side uses 98 cm of the 100 cm width—pushing Jel Lim's bag (+26 cm) outside the wheel arch, while Jean's 80 cm trunk hits the 74 cm Hybrid/4WD roof.",
      descZh: "尾箱仅 100宽 × 75.5深（上沿51.5深）× 74高 cm。Jean + Yiding + Ming Wei 侧立已占 98 cm，Jel Lim 的箱子超宽 +26 cm 被挤在车外；且 Jean 的 80 cm 胖胖箱会顶到四驱/混动 74 cm 顶棚。",
      trunk: { w: 100, dFloor: 75.5, dTop: 51.5, h: 74, label: "Toyota Raize Trunk (100W × 75.5D × 74H cm)" },
      seatFold: false,
      okBox: false,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 0, z: 12, y: 0, w: 37, d: 42, h: 80, color: "#8944ab" },
        { name: "Yiding Wang", dims: "52×33×68", x: 38, z: 10, y: 0, w: 33, d: 52, h: 68, color: "#179b6b" },
        { name: "Ming Wei", dims: "46×28×68", x: 72, z: 12, y: 0, w: 28, d: 46, h: 68, color: "#0077ed" },
        { name: "Jel Lim (OUT!)", dims: "44×28×61", x: 103, z: 14, y: 0, w: 28, d: 44, h: 61, color: "#e02d4b", overflow: true }
      ]
    },
    raize_fold: {
      state: "warn",
      btnEn: '2. Raize "60:40 Fold" Trap',
      btnZh: "2. Raize 放倒一侧后座陷阱",
      badgeEn: "Unsafe / Cramped",
      badgeZh: "极挤且危险",
      subEn: "How FB posts fit 4+ bags: jams 2 adults onto tiny 60% bench",
      subZh: "网帖硬塞法：后排2人挤在60%窄座+中间凸起，紧贴硬箱",
      titleEn: "Toyota Raize — Folding 40% Rear Seat (Not Recommended)",
      titleZh: "Toyota Raize — 放倒 40% 后座硬塞（拥挤且有急刹隐患）",
      descEn: "Owner posts claiming '4 pax + 5 bags' fold down the 40% seat—forcing 2 rear adults shoulder-to-shoulder onto 60% of a narrow 1.69m car (one stuck on the raised middle hump) right beside unrestrained stacked luggage.",
      descZh: "部分网帖称能塞4人+多箱，实际是放倒了40%后座，迫使后排2名成人挤在1.69米小车的60%座椅上（1人坐中间凸起窄位），头肩紧挨未固定硬壳箱，超半小时极难受且不安全。",
      trunk: { w: 100, dFloor: 75.5, dTop: 51.5, h: 74, label: "Raize w/ 40% Seat Folded (Cramped & Unsafe)" },
      seatFold: true,
      okBox: false,
      bags: [
        { name: "Jean (Flat)", dims: "80×42×37", x: 58, z: -55, y: 0, w: 40, d: 80, h: 37, color: "#8944ab" },
        { name: "Jel Lim", dims: "44×28×61", x: 60, z: 26, y: 0, w: 38, d: 44, h: 28, color: "#e02d4b" },
        { name: "Yiding Wang", dims: "52×33×68", x: 2, z: 14, y: 0, w: 52, d: 33, h: 68, color: "#179b6b" },
        { name: "Ming Wei", dims: "46×28×68", x: 55, z: 26, y: 28, w: 44, d: 46, h: 28, color: "#0077ed" }
      ]
    },
    sienta: {
      state: "ok",
      btnEn: "3. Toyota Sienta / Honda Freed",
      btnZh: "3. Toyota Sienta / Honda Freed",
      badgeEn: "#1 Best Value",
      badgeZh: "首选高性价比",
      subEn: "3rd row stowed flat · Same narrow 1.69m width · Huge boot",
      subZh: "收起第3排变超大平底尾箱 · 同样1.69m窄车身好开好停",
      titleEn: "Toyota Sienta / Honda Freed (6/7-Seater, 3rd Row Stowed)",
      titleZh: "Toyota Sienta / Honda Freed（收起第3排 — 4人4箱最佳解）",
      descEn: "Boot w/ 3rd row stowed: 126W × 120D × 108.5H cm. Jean, Yiding Wang, Ming Wei, and Jel Lim's suitcases all stand upright with +28.5 cm headroom above Jean's 80 cm trunk AND plenty of room for 4 backpacks!",
      descZh: "收起第3排后尾箱达 126宽 × 120深 × 108.5高 cm。Jean、Yiding Wang、Ming Wei、Jel Lim 四个箱子全部轻松竖放，80 cm 胖胖箱上方还剩 28.5 cm 净空，还能再放4个背包和伴手礼！",
      trunk: { w: 126, dFloor: 120, dTop: 105, h: 108.5, label: "Sienta / Freed Boot (126W × 120D × 108.5H cm)" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 6, z: 10, y: 0, w: 42, d: 37, h: 80, color: "#8944ab" },
        { name: "Yiding Wang", dims: "52×33×68", x: 54, z: 10, y: 0, w: 52, d: 33, h: 68, color: "#179b6b" },
        { name: "Ming Wei", dims: "46×28×68", x: 6, z: 54, y: 0, w: 46, d: 28, h: 68, color: "#0077ed" },
        { name: "Jel Lim", dims: "44×28×61", x: 58, z: 54, y: 0, w: 44, d: 28, h: 61, color: "#e02d4b" }
      ]
    },
    rav4: {
      state: "ok",
      btnEn: "4. Toyota RAV4 / X-Trail",
      btnZh: "4. Toyota RAV4 / 奇骏 X-Trail",
      badgeEn: "Best SUV (Snow)",
      badgeZh: "雪地/山路SUV首选",
      subEn: "101.5 cm deep floor fits Jean's 80 cm trunk lengthwise",
      subZh: "101.5 cm 纵深可纵向平放 80 cm 胖胖箱 · 四驱动力强",
      titleEn: "Toyota RAV4 / Nissan X-Trail (SUV3 Midsize SUV)",
      titleZh: "Toyota RAV4 / 日产奇骏（中型 SUV — 北海道/山路首选）",
      descEn: "Boot: 115W × 101.5D (80 upper) × 82H cm. The 101.5 cm floor lets Jean's 80 cm trunk lie front-to-back, while Yiding Wang, Ming Wei, and Jel Lim's bags fit neatly beside it (remove retractable tonneau cover).",
      descZh: "尾箱 115宽 × 101.5深 × 82高 cm（580L）。101.5 cm 纵深让 Jean 的 80 cm 胖胖箱纵向平躺，Yiding Wang、Ming Wei、Jel Lim 三箱并排放置（取下遮物帘更宽裕）。",
      trunk: { w: 115, dFloor: 101.5, dTop: 80, h: 82, label: "Toyota RAV4 Boot (115W × 101.5D × 82H cm)" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean (Lengthwise)", dims: "42×80×37", x: 4, z: 10, y: 0, w: 42, d: 80, h: 37, color: "#8944ab" },
        { name: "Jel Lim", dims: "44×61×28", x: 4, z: 16, y: 37, w: 44, d: 61, h: 28, color: "#e02d4b" },
        { name: "Yiding Wang", dims: "33×52×68", x: 50, z: 22, y: 0, w: 33, d: 52, h: 68, color: "#179b6b" },
        { name: "Ming Wei", dims: "28×46×68", x: 85, z: 25, y: 0, w: 28, d: 46, h: 68, color: "#0077ed" }
      ]
    },
    noah: {
      state: "ok",
      btnEn: "5. Toyota Noah / Voxy / Serena",
      btnZh: "5. Toyota Noah / Voxy / Serena",
      badgeEn: "Max Comfort",
      badgeZh: "最舒适零压力",
      subEn: "Captain chairs + massive tall cargo bay + effortless uphill",
      subZh: "二排独立航空椅 + 125cm 超高尾箱 + 满载爬坡最轻松",
      titleEn: "Toyota Noah / Voxy / Nissan Serena (W2 Standard Minivan)",
      titleZh: "Toyota Noah / Voxy / Serena（中型 MPV — 舒适度满分）",
      descEn: "Boot w/ 3rd row folded up: 120W × 118D × 125H cm. Zero luggage Tetris—all 4 bags sit upright on a single layer with ~40% open floor & massive ceiling height left for winter coats, ski gear, or shopping.",
      descZh: "收起第3排后尾箱高 125 cm，4个大箱单层平铺还剩约 40% 空间放滑雪装备、冬衣和购物袋；二排空间宽敞久坐不累，1.73m 车宽依然好停标准车位。",
      trunk: { w: 120, dFloor: 118, dTop: 108, h: 125, label: "Toyota Noah / Voxy Boot (120W × 118D × 125H cm)" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean", dims: "37×42×80", x: 5, z: 12, y: 0, w: 37, d: 42, h: 80, color: "#8944ab" },
        { name: "Yiding Wang", dims: "33×52×68", x: 45, z: 12, y: 0, w: 33, d: 52, h: 68, color: "#179b6b" },
        { name: "Ming Wei", dims: "28×46×68", x: 81, z: 12, y: 0, w: 28, d: 46, h: 68, color: "#0077ed" },
        { name: "Jel Lim", dims: "44×28×61", x: 12, z: 68, y: 0, w: 44, d: 28, h: 61, color: "#e02d4b" }
      ]
    }
  }
};
