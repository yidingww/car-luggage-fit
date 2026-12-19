(function () {
  const DATA = window.LUGGAGE_DATA;
  let currentMode = "raize_up";

  let yaw = -0.58;
  let pitch = 0.42;
  let velYaw = 0;
  let velPitch = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let lastMoveTs = 0;
  let rafId = null;

  const PITCH_MIN = 0.15;
  const PITCH_MAX = 0.98;

  function rubberband(overshoot, dim, constant) {
    return (overshoot * dim * constant) / (dim + constant * Math.abs(overshoot));
  }

  function applyClampedPitch(rawPitch) {
    if (rawPitch < PITCH_MIN) {
      return PITCH_MIN - rubberband(PITCH_MIN - rawPitch, 0.5, 0.55);
    }
    if (rawPitch > PITCH_MAX) {
      return PITCH_MAX + rubberband(rawPitch - PITCH_MAX, 0.5, 0.55);
    }
    return rawPitch;
  }

  function shadeColor(hex, amt) {
    const num = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
    const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function project(x, y, z, cx, cy, scale) {
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;
    const ry = y * cosP - rz * sinP;
    const rz2 = y * sinP + rz * cosP;

    const persp = 920 / (920 + rz2 * 1.38);
    return {
      x: cx + rx * scale * persp,
      y: cy - ry * scale * persp,
      depth: rz2
    };
  }

  function pushBoxFaces(list, x0, y0, z0, w, h, d, baseHex, alpha, stroke, dashed, label, sub, labelColor, subColor) {
    const v = [
      [x0, y0, z0],
      [x0 + w, y0, z0],
      [x0 + w, y0 + h, z0],
      [x0, y0 + h, z0],
      [x0, y0, z0 + d],
      [x0 + w, y0, z0 + d],
      [x0 + w, y0 + h, z0 + d],
      [x0, y0 + h, z0 + d]
    ];
    const defs = [
      { idx: [0, 1, 2, 3], shade: -18 },
      { idx: [4, 5, 6, 7], shade: 6 },
      { idx: [0, 4, 7, 3], shade: -10 },
      { idx: [1, 5, 6, 2], shade: -4 },
      { idx: [3, 2, 6, 7], shade: 18, top: true },
      { idx: [0, 1, 5, 4], shade: -26 }
    ];
    defs.forEach(function (f) {
      list.push({
        pts3d: f.idx.map(function (i) { return v[i]; }),
        fill: shadeColor(baseHex, f.shade),
        alpha: alpha,
        stroke: stroke,
        dashed: dashed,
        label: f.top ? label : null,
        sub: f.top ? sub : null,
        labelColor: labelColor || "#ffffff",
        subColor: subColor || "rgba(255,255,255,0.82)"
      });
    });
  }

  function render3D() {
    const canvas = document.getElementById("trunk3d");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const isDark = document.documentElement.getAttribute("data-scheme") === "dark";

    const dpr = window.devicePixelRatio || 1;
    const cssW = canvas.clientWidth || 780;
    const cssH = canvas.clientHeight || 340;

    if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssW, cssH);

    const sc = DATA.scenarios[currentMode];
    const T = sc.trunk;
    const baseScale = currentMode === "noah" || currentMode === "sienta" ? 1.68 : 2.00;
    const factor = Math.min(1.06, Math.max(0.68, cssW / 680));
    const scale = baseScale * factor;
    const cx = cssW * 0.48;
    const cy = cssH * 0.68;

    const ox = -T.w / 2;
    const oz = -T.dFloor / 2;

    const floorPts = [
      project(ox, 0, oz, cx, cy, scale),
      project(ox + T.w, 0, oz, cx, cy, scale),
      project(ox + T.w, 0, oz + T.dFloor, cx, cy, scale),
      project(ox, 0, oz + T.dFloor, cx, cy, scale)
    ];

    ctx.beginPath();
    floorPts.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();

    if (isDark) {
      ctx.fillStyle = sc.okBox ? "rgba(41, 151, 255, 0.12)" : "rgba(255, 255, 255, 0.05)";
      ctx.strokeStyle = sc.okBox ? "#2997ff" : "#4b5563";
    } else {
      ctx.fillStyle = sc.okBox ? "rgba(0, 102, 204, 0.07)" : "#ffffff";
      ctx.strokeStyle = sc.okBox ? "#0066cc" : "#94a3b8";
    }
    ctx.lineWidth = 1.6;
    ctx.fill();
    ctx.stroke();

    const seatHex = isDark ? "#2a3346" : "#d8dfe9";
    const seatStroke = isDark ? "#475569" : "#94a3b8";
    const seatInk = isDark ? "#e2e8f0" : "#334155";

    const faces = [];
    if (sc.seatFold) {
      pushBoxFaces(
        faces, ox, 0, oz - 12, T.w * 0.58, 68, 12, seatHex, 0.92, seatStroke, false,
        "60% Seat (2 Pax)", null, seatInk, seatInk
      );
      pushBoxFaces(
        faces, ox + T.w * 0.58, 0, oz - 62, T.w * 0.42, 8, 62, seatHex, 0.82, seatStroke, false,
        "40% Folded", null, seatInk, seatInk
      );
    } else {
      pushBoxFaces(
        faces, ox, 0, oz - 12, T.w * 0.48, 68, 12, seatHex, 0.9, seatStroke, false,
        "Rear Left", null, seatInk, seatInk
      );
      pushBoxFaces(
        faces, ox + T.w * 0.52, 0, oz - 12, T.w * 0.48, 68, 12, seatHex, 0.9, seatStroke, false,
        "Rear Right", null, seatInk, seatInk
      );
    }

    sc.bags.forEach(function (b) {
      pushBoxFaces(
        faces, ox + b.x, b.y, oz + b.z, b.w, b.h, b.d, b.color,
        b.overflow ? 0.80 : 0.95,
        b.overflow ? "#fca5a5" : "rgba(255,255,255,0.45)",
        Boolean(b.overflow),
        b.name,
        b.dims,
        "#ffffff",
        "rgba(255,255,255,0.82)"
      );
    });

    faces.forEach(function (f) {
      f.proj = f.pts3d.map(function (pt) { return project(pt[0], pt[1], pt[2], cx, cy, scale); });
      f.avgDepth = f.proj.reduce(function (s, p) { return s + p.depth; }, 0) / f.proj.length;
    });
    faces.sort(function (a, b) { return b.avgDepth - a.avgDepth; });

    faces.forEach(function (f) {
      ctx.save();
      ctx.beginPath();
      f.proj.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = f.stroke;
      ctx.lineWidth = f.dashed ? 1.8 : 1.0;
      if (f.dashed) ctx.setLineDash([5, 4]);
      ctx.stroke();

      if (f.label) {
        const mx = f.proj.reduce(function (s, p) { return s + p.x; }, 0) / 4;
        const my = f.proj.reduce(function (s, p) { return s + p.y; }, 0) / 4;
        ctx.fillStyle = f.labelColor;
        ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        if (f.labelColor === "#ffffff") {
          ctx.shadowColor = "rgba(0,0,0,0.45)";
          ctx.shadowBlur = 3;
        }
        ctx.fillText(f.label, mx, my - (f.sub ? 3 : -3));
        if (f.sub) {
          ctx.font = "500 10px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillStyle = f.subColor;
          ctx.fillText(f.sub, mx, my + 10);
        }
      }
      ctx.restore();
    });

    const topZBack = oz + (T.dFloor - T.dTop) * 0.35;
    const topZFront = topZBack + T.dTop;
    const cage = [
      project(ox, 0, oz, cx, cy, scale),
      project(ox + T.w, 0, oz, cx, cy, scale),
      project(ox + T.w, 0, oz + T.dFloor, cx, cy, scale),
      project(ox, 0, oz + T.dFloor, cx, cy, scale),
      project(ox, T.h, topZBack, cx, cy, scale),
      project(ox + T.w, T.h, topZBack, cx, cy, scale),
      project(ox + T.w, T.h, topZFront, cx, cy, scale),
      project(ox, T.h, topZFront, cx, cy, scale)
    ];

    const edges = [[4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    ctx.save();
    if (sc.okBox) {
      ctx.strokeStyle = isDark ? "rgba(41, 151, 255, 0.75)" : "rgba(0, 102, 204, 0.65)";
    } else {
      ctx.strokeStyle = isDark ? "rgba(240, 68, 56, 0.85)" : "rgba(217, 45, 32, 0.75)";
    }
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 4]);
    edges.forEach(function (pair) {
      ctx.beginPath();
      ctx.moveTo(cage[pair[0]].x, cage[pair[0]].y);
      ctx.lineTo(cage[pair[1]].x, cage[pair[1]].y);
      ctx.stroke();
    });
    ctx.restore();

    const frontMid = project(0, -10, oz + T.dFloor + 6, cx, cy, scale);
    ctx.fillStyle = isDark ? "#9ca3af" : "#4b5563";
    ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(T.label, frontMid.x, frontMid.y + 10);

    ctx.restore();
  }

  function stepMomentum() {
    if (isDragging) {
      rafId = null;
      return;
    }
    let needsMore = false;

    if (Math.abs(velYaw) > 0.00025 || Math.abs(velPitch) > 0.00025) {
      yaw += velYaw;
      pitch += velPitch;
      velYaw *= 0.91;
      velPitch *= 0.88;
      needsMore = true;
    }

    if (pitch < PITCH_MIN) {
      pitch += (PITCH_MIN - pitch) * 0.22;
      if (Math.abs(PITCH_MIN - pitch) > 0.001) needsMore = true;
      else pitch = PITCH_MIN;
    } else if (pitch > PITCH_MAX) {
      pitch += (PITCH_MAX - pitch) * 0.22;
      if (Math.abs(PITCH_MAX - pitch) > 0.001) needsMore = true;
      else pitch = PITCH_MAX;
    }

    render3D();
    if (needsMore) {
      rafId = requestAnimationFrame(stepMomentum);
    } else {
      rafId = null;
    }
  }

  function renderSuitcaseCards() {
    const host = document.getElementById("luggageGrid");
    if (!host) return;
    host.innerHTML = DATA.suitcases.map(function (b) {
      const hPx = Math.round((b.h / 80) * 58);
      const wPx = Math.round((b.w / 52) * 40);
      const xPos = Math.round((50 - wPx) / 2);
      const yPos = 70 - hPx;

      return (
        '<div class="suitcase-card">' +
          '<svg width="44" height="68" viewBox="0 0 50 78" aria-hidden="true" style="flex-shrink:0">' +
            '<rect x="18" y="' + Math.max(2, yPos - 6) + '" width="14" height="7" rx="2" fill="none" stroke="' + b.color + '" stroke-width="1.8"/>' +
            '<rect x="' + xPos + '" y="' + yPos + '" width="' + wPx + '" height="' + hPx + '" rx="6" fill="' + b.color + '"/>' +
            '<line x1="' + (xPos + wPx * 0.33) + '" y1="' + (yPos + 7) + '" x2="' + (xPos + wPx * 0.33) + '" y2="' + (yPos + hPx - 7) + '" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>' +
            '<line x1="' + (xPos + wPx * 0.67) + '" y1="' + (yPos + 7) + '" x2="' + (xPos + wPx * 0.67) + '" y2="' + (yPos + hPx - 7) + '" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>' +
            '<circle cx="' + (xPos + 7) + '" cy="74" r="2.6" fill="#94a3b8"/>' +
            '<circle cx="' + (xPos + wPx - 7) + '" cy="74" r="2.6" fill="#94a3b8"/>' +
          '</svg>' +
          '<div style="min-width:0">' +
            '<div class="suitcase-owner">' + b.owner + "</div>" +
            '<div class="suitcase-dims">' + b.dims + "</div>" +
            '<div class="suitcase-meta">' + b.meta + "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderScenarioButtons() {
    const host = document.getElementById("scenarioList");
    if (!host) return;
    const keys = ["raize_up", "raize_fold", "sienta", "rav4", "noah"];
    host.innerHTML = keys.map(function (key) {
      const sc = DATA.scenarios[key];
      const active = key === currentMode ? " is-active" : "";
      const pillClass = sc.state === "fail" ? "alert" : "accent";

      return (
        '<button type="button" role="radio" aria-checked="' + (key === currentMode) + '" ' +
        'class="scenario-btn' + active + '" data-state="' + sc.state + '" data-key="' + key + '">' +
          '<div class="scenario-top">' +
            "<span>" + sc.btn + "</span>" +
            '<span class="tag-pill ' + pillClass + '" style="height:22px;font-size:11px;padding:0 9px">' + sc.badge + "</span>" +
          "</div>" +
          '<div class="scenario-desc">' + sc.sub + "</div>" +
        "</button>"
      );
    }).join("");

    host.querySelectorAll(".scenario-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentMode = btn.getAttribute("data-key");
        updateStageCopy();
        renderScenarioButtons();
        render3D();
      });
    });
  }

  function updateStageCopy() {
    const sc = DATA.scenarios[currentMode];
    const titleEl = document.getElementById("stageTitle");
    const descEl = document.getElementById("stageDesc");
    if (!titleEl || !descEl) return;
    titleEl.textContent = sc.title;
    descEl.textContent = sc.desc;
  }

  function showToast(msg) {
    const toast = document.getElementById("glassToast");
    const txt = document.getElementById("glassToastText");
    if (!toast || !txt) return;
    txt.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSuitcaseCards();
    renderScenarioButtons();
    updateStageCopy();
    render3D();

    const canvas = document.getElementById("trunk3d");
    let rawPitch = pitch;

    canvas.addEventListener("pointerdown", function (e) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isDragging = true;
      velYaw = 0;
      velPitch = 0;
      rawPitch = pitch;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTs = performance.now();
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!isDragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastMoveTs);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTs = now;

      const dYaw = dx * 0.0085;
      const dPitch = dy * 0.0068;
      yaw += dYaw;
      rawPitch += dPitch;
      pitch = applyClampedPitch(rawPitch);

      const scale60 = 16.67 / dt;
      velYaw = velYaw * 0.35 + dYaw * scale60 * 0.65;
      velPitch = velPitch * 0.35 + dPitch * scale60 * 0.65;
      render3D();
    });

    function endDrag() {
      if (!isDragging) return;
      isDragging = false;
      if (performance.now() - lastMoveTs > 90) {
        velYaw = 0;
        velPitch = 0;
      }
      if (!rafId) {
        rafId = requestAnimationFrame(stepMomentum);
      }
    }

    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", render3D);

    document.getElementById("btnScheme").addEventListener("click", function () {
      const root = document.documentElement;
      const next = root.getAttribute("data-scheme") === "light" ? "dark" : "light";
      root.setAttribute("data-scheme", next);
      document.getElementById("schemeLabel").textContent = next === "light" ? "Dark" : "Light";
      render3D();
    });

    document.getElementById("btnShare").addEventListener("click", function () {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast("Link copied to clipboard");
        });
      }
    });
  });
})();
