/* Cohesive Titanium-Slate Suitcase Palette + Single Collision Red */
window.LUGGAGE_DATA = {
  suitcases: [
    {
      id: "jean",
      owner: "Jean",
      dims: "42W × 37D × 80H cm",
      w: 42, d: 37, h: 80,
      meta: '30" Trunk · 124 L',
      color: "#2c3e55"
    },
    {
      id: "yiding",
      owner: "Yiding Wang",
      dims: "52W × 33D × 68H cm",
      w: 52, d: 33, h: 68,
      meta: '27" Large · 117 L',
      color: "#3f5573"
    },
    {
      id: "mingwei",
      owner: "Ming Wei",
      dims: "46W × 28D × 68H cm",
      w: 46, d: 28, h: 68,
      meta: '25" Medium · 88 L',
      color: "#556e8f"
    },
    {
      id: "jel",
      owner: "Jel Lim",
      dims: "44W × 28D × 61H cm",
      w: 44, d: 28, h: 61,
      meta: '23" Compact · 75 L',
      color: "#6d85a6"
    }
  ],

  scenarios: {
    raize_up: {
      state: "fail",
      btn: "Toyota Raize (4 Seats Up)",
      badge: "Won't Fit",
      sub: "3 bags max; 4th bag (+26 cm) overflows trunk",
      title: "Toyota Raize — Rear Seats Upright",
      desc: "Standing 3 bags uses 98 cm of the 100 cm width—pushing Jel Lim's bag (+26 cm) outside, while Jean's 80 cm trunk exceeds the 74 cm Hybrid/4WD roof.",
      trunk: { w: 100, dFloor: 75.5, dTop: 51.5, h: 74, label: "Toyota Raize · 100W × 75.5D × 74H cm" },
      seatFold: false,
      okBox: false,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 0, z: 12, y: 0, w: 37, d: 42, h: 80, color: "#2c3e55" },
        { name: "Yiding", dims: "52×33×68", x: 38, z: 10, y: 0, w: 33, d: 52, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 72, z: 12, y: 0, w: 28, d: 46, h: 68, color: "#556e8f" },
        { name: "Jel Lim (Out)", dims: "44×28×61", x: 103, z: 14, y: 0, w: 28, d: 44, h: 61, color: "#d92d20", overflow: true }
      ]
    },
    raize_fold: {
      state: "fail",
      btn: 'Raize "60:40 Fold" Workaround',
      badge: "Cramped",
      sub: "Jams 2 rear adults onto narrow 60% bench",
      title: "Toyota Raize — 40% Rear Seat Folded",
      desc: "Folding one seat fits the 4th bag, but squeezes 2 rear passengers onto 60% of a 1.69m cabin (including the middle hump) next to loose hard luggage.",
      trunk: { w: 100, dFloor: 75.5, dTop: 51.5, h: 74, label: "Raize · 40% Rear Seat Folded" },
      seatFold: true,
      okBox: false,
      bags: [
        { name: "Jean", dims: "80×42×37", x: 58, z: -55, y: 0, w: 40, d: 80, h: 37, color: "#2c3e55" },
        { name: "Jel Lim", dims: "44×28×61", x: 60, z: 26, y: 0, w: 38, d: 44, h: 28, color: "#6d85a6" },
        { name: "Yiding", dims: "52×33×68", x: 2, z: 14, y: 0, w: 52, d: 33, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 55, z: 26, y: 28, w: 44, d: 46, h: 28, color: "#556e8f" }
      ]
    },
    sienta: {
      state: "ok",
      btn: "Toyota Sienta / Honda Freed",
      badge: "Best Value",
      sub: "3rd row stowed · Same narrow 1.69m width",
      title: "Toyota Sienta / Freed — 3rd Row Stowed",
      desc: "All 4 suitcases stand upright easily with +28.5 cm headroom above Jean's 80 cm trunk and extra floor room for 4 backpacks.",
      trunk: { w: 126, dFloor: 120, dTop: 105, h: 108.5, label: "Sienta / Freed · 126W × 120D × 108.5H cm" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 6, z: 10, y: 0, w: 42, d: 37, h: 80, color: "#2c3e55" },
        { name: "Yiding", dims: "52×33×68", x: 54, z: 10, y: 0, w: 52, d: 33, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 6, z: 54, y: 0, w: 46, d: 28, h: 68, color: "#556e8f" },
        { name: "Jel Lim", dims: "44×28×61", x: 58, z: 54, y: 0, w: 44, d: 28, h: 61, color: "#6d85a6" }
      ]
    },
    rav4: {
      state: "ok",
      btn: "Toyota RAV4 / Nissan X-Trail",
      badge: "Best SUV",
      sub: "101.5 cm deep floor · Ideal for snow/AWD",
      title: "Toyota RAV4 / X-Trail — Midsize SUV",
      desc: "The 101.5 cm floor fits Jean's 80 cm trunk front-to-back, while Yiding, Ming Wei, and Jel Lim's bags fit cleanly alongside it.",
      trunk: { w: 115, dFloor: 101.5, dTop: 80, h: 82, label: "Toyota RAV4 · 115W × 101.5D × 82H cm" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean", dims: "42×80×37", x: 4, z: 10, y: 0, w: 42, d: 80, h: 37, color: "#2c3e55" },
        { name: "Jel Lim", dims: "44×61×28", x: 4, z: 16, y: 37, w: 44, d: 61, h: 28, color: "#6d85a6" },
        { name: "Yiding", dims: "33×52×68", x: 50, z: 22, y: 0, w: 33, d: 52, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "28×46×68", x: 85, z: 25, y: 0, w: 28, d: 46, h: 68, color: "#556e8f" }
      ]
    },
    noah: {
      state: "ok",
      btn: "Toyota Noah / Voxy / Serena",
      badge: "Most Spacious",
      sub: "Captain chairs + single-layer tall cargo bay",
      title: "Toyota Noah / Voxy — Standard Minivan",
      desc: "With the 3rd row folded up, all 4 bags sit upright on one layer with ~40% open space left for coats, ski gear, or shopping.",
      trunk: { w: 120, dFloor: 118, dTop: 108, h: 125, label: "Noah / Voxy · 120W × 118D × 125H cm" },
      seatFold: false,
      okBox: true,
      bags: [
        { name: "Jean", dims: "37×42×80", x: 5, z: 12, y: 0, w: 37, d: 42, h: 80, color: "#2c3e55" },
        { name: "Yiding", dims: "33×52×68", x: 45, z: 12, y: 0, w: 33, d: 52, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "28×46×68", x: 81, z: 12, y: 0, w: 28, d: 46, h: 68, color: "#556e8f" },
        { name: "Jel Lim", dims: "44×28×61", x: 12, z: 68, y: 0, w: 44, d: 28, h: 61, color: "#6d85a6" }
      ]
    }
  }
};
