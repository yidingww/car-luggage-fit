/* General 5-Class Rental Vehicle Comparison Dataset */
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

  order: ["subcompact_suv", "compact_suv", "compact_mpv", "midsize_suv", "minivan"],

  scenarios: {
    subcompact_suv: {
      state: "fail",
      btn: "Subcompact SUV",
      badge: "Won't Fit",
      sub: "Toyota Raize, Daihatsu Rocky · 369 L",
      title: "Subcompact SUV (Raize / Rocky)",
      desc: "100 cm wheel-arch width holds only 3 upright bags (98 cm)—leaving the 4th bag (+26 cm) outside, while the 80 cm trunk exceeds the 74 cm Hybrid/4WD roof.",
      trunk: { w: 100, dFloor: 75.5, dTop: 51.5, h: 74, label: "Subcompact SUV · 100W × 75.5D × 74H cm" },
      okBox: false,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 0, z: 12, y: 0, w: 37, d: 42, h: 80, color: "#2c3e55" },
        { name: "Yiding", dims: "52×33×68", x: 38, z: 10, y: 0, w: 33, d: 52, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 72, z: 12, y: 0, w: 28, d: 46, h: 68, color: "#556e8f" },
        { name: "Jel Lim (Out)", dims: "44×28×61", x: 103, z: 14, y: 0, w: 28, d: 44, h: 61, color: "#d92d20", overflow: true }
      ]
    },
    compact_suv: {
      state: "fail",
      btn: "Compact Crossover",
      badge: "Too Tight",
      sub: "Yaris Cross, Honda Vezel / HR-V, CX-30 · 390 L",
      title: "Compact Crossover (Yaris Cross / Vezel)",
      desc: "Floor is slightly deeper (82 cm), but width stays capped at 100 cm and sloped coupe-style tailgates (~56 cm upper depth, 73 cm height) block stacking a 2nd row.",
      trunk: { w: 100, dFloor: 82, dTop: 56, h: 73.2, label: "Compact Crossover · 100W × 82D (56 upper) × 73H cm" },
      okBox: false,
      bags: [
        { name: "Jean (Flat)", dims: "80×42×37", x: 10, z: 4, y: 0, w: 80, d: 42, h: 37, color: "#2c3e55" },
        { name: "Yiding", dims: "52×33×68", x: 14, z: 6, y: 37, w: 68, d: 52, h: 33, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 4, z: 48, y: 0, w: 46, d: 28, h: 68, color: "#556e8f" },
        { name: "Jel Lim (Hits Glass)", dims: "44×28×61", x: 52, z: 58, y: 0, w: 44, d: 28, h: 61, color: "#d92d20", overflow: true }
      ]
    },
    compact_mpv: {
      state: "ok",
      btn: "Compact 3-Row MPV",
      badge: "Best Value",
      sub: "Toyota Sienta, Honda Freed (3rd row stowed)",
      title: "Compact MPV (Sienta / Freed — 3rd Row Stowed)",
      desc: "Stowing the 3rd row creates a boxy 126 × 120 × 108.5 cm bay inside an easy-to-park 1.69 m body. All 4 bags stand upright with room for 4 backpacks.",
      trunk: { w: 126, dFloor: 120, dTop: 105, h: 108.5, label: "Compact MPV · 126W × 120D × 108.5H cm" },
      okBox: true,
      bags: [
        { name: "Jean", dims: "42×37×80", x: 6, z: 10, y: 0, w: 42, d: 37, h: 80, color: "#2c3e55" },
        { name: "Yiding", dims: "52×33×68", x: 54, z: 10, y: 0, w: 52, d: 33, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "46×28×68", x: 6, z: 54, y: 0, w: 46, d: 28, h: 68, color: "#556e8f" },
        { name: "Jel Lim", dims: "44×28×61", x: 58, z: 54, y: 0, w: 44, d: 28, h: 61, color: "#6d85a6" }
      ]
    },
    midsize_suv: {
      state: "ok",
      btn: "Midsize SUV",
      badge: "Best for Snow",
      sub: "Toyota RAV4, Nissan X-Trail, Forester · 580 L",
      title: "Midsize SUV (RAV4 / X-Trail / Forester)",
      desc: "A 101.5 cm floor depth lets the 80 cm trunk lie front-to-back, while the other 3 bags fit alongside it (with retractable tonneau cover stowed).",
      trunk: { w: 115, dFloor: 101.5, dTop: 80, h: 82, label: "Midsize SUV · 115W × 101.5D × 82H cm" },
      okBox: true,
      bags: [
        { name: "Jean", dims: "42×80×37", x: 4, z: 10, y: 0, w: 42, d: 80, h: 37, color: "#2c3e55" },
        { name: "Jel Lim", dims: "44×61×28", x: 4, z: 16, y: 37, w: 44, d: 61, h: 28, color: "#6d85a6" },
        { name: "Yiding", dims: "33×52×68", x: 50, z: 22, y: 0, w: 33, d: 52, h: 68, color: "#3f5573" },
        { name: "Ming Wei", dims: "28×46×68", x: 85, z: 25, y: 0, w: 28, d: 46, h: 68, color: "#556e8f" }
      ]
    },
    minivan: {
      state: "ok",
      btn: "Standard Minivan",
      badge: "Most Spacious",
      sub: "Toyota Noah / Voxy, Serena, Stepwgn (3rd row up)",
      title: "Standard Minivan (Noah / Voxy / Serena)",
      desc: "With the 3rd row folded away, all 4 suitcases sit upright on a single layer with ~40% spare space for winter coats, skis, or shopping.",
      trunk: { w: 120, dFloor: 118, dTop: 108, h: 125, label: "Standard Minivan · 120W × 118D × 125H cm" },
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
