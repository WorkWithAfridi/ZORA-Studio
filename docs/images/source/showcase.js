// Shared runtime for the ZORA showcase boards: theme, icon sprite, token labels and schematic data.
(function () {
  const theme = new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;

  // 24-unit line icons, drawn at a 1.75 stroke by .i in showcase.css.
  const icons = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.3"/>',
    "x-circle": '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    prev: '<path d="M18 6v12l-9-6z"/><path d="M6 6v12"/>',
    next: '<path d="M6 6v12l9-6z"/><path d="M18 6v12"/>',
    shuffle: '<path d="M4 7h3.5c4.5 0 4.5 10 9 10H20M4 17h3.5c1.7 0 2.7-1.4 3.5-3M14 9.2c.8-1.3 1.6-2.2 3-2.2H20"/><path d="M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5"/>',
    repeat: '<path d="M5 11V9a3 3 0 013-3h11M19 13v2a3 3 0 01-3 3H5"/><path d="M16 3l3 3-3 3M8 21l-3-3 3-3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    home: '<path d="M4 10.5L12 4l8 6.5V20h-5.5v-6h-5v6H4z"/>',
    library: '<path d="M5 4v16M9.5 4v16"/><path d="M14 4.5l5.5 15"/>',
    download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    "wifi-off": '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 017 0M5 12.5a10 10 0 015.2-2.8M14.6 9.9A10 10 0 0119 12.5M2 8.8a15 15 0 014.4-2.6M11 5.1a15 15 0 0111 3.7"/><circle cx="12" cy="20" r=".6"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>',
    "arrow-dl": '<path d="M17 7L7 17M7 8.5V17h8.5"/>',
    "eye-off": '<path d="M3 3l18 18"/><path d="M10.6 6a8.6 8.6 0 011.4-.1c6 0 9.5 6.1 9.5 6.1a16 16 0 01-3 3.7M6.5 7.5A16 16 0 002.5 12s3.5 6.5 9.5 6.5c1.5 0 2.8-.4 4-1M9.9 10a3 3 0 004.1 4.1"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7.5a2 2 0 002 2h2.5"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/>',
    send: '<path d="M20.5 4L3.5 11l6.5 2.5L12.5 20z"/><path d="M10 13.5L20.5 4"/>',
    bolt: '<path d="M13 3L5.5 13.5H11L10 21l7.5-10.5H12z"/>',
    pin: '<path d="M12 21s6.5-5.7 6.5-11A6.5 6.5 0 005.5 10C5.5 15.3 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    box: '<path d="M12 3.5l8 4.2v8.6l-8 4.2-8-4.2V7.7z"/><path d="M4.2 7.9L12 12l7.8-4.1M12 12v8.3"/>',
    layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5"/>',
    users: '<circle cx="9" cy="8.5" r="3"/><path d="M3 19a6 6 0 0112 0M16 5.8a3 3 0 010 5.4M18 14.3A6 6 0 0121 19"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    filter: '<path d="M5 8h14M8 12h8M11 16h2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
    receipt: '<path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8z"/><path d="M9 8.5h6M9 12h6"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 016.5 5H18v3"/><rect x="4" y="8" width="16" height="11.5" rx="3"/><circle cx="16" cy="13.8" r="1" fill="currentColor"/>',
    chat: '<path d="M5 5.5h14a1.5 1.5 0 011.500 1.500v8A1.500 1.500 0 0119 16.500h-7L7.500 20v-3.500H5A1.500 1.500 0 013.500 15v-8A1.500 1.500 0 015 5.500z"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    plane: '<path d="M3.5 13.5l17-8-4 14-4-5.500-4.500 3 .5-5.500z"/>',
    flame: '<path d="M12 3.5c1 3.500 5.500 5.500 5.500 10.500a5.500 5.500 0 01-11 0c0-2.500 1.200-3.800 2.200-4.800.2 1.500.9 2.300 1.800 2.800C10 8.500 10.800 5.800 12 3.500z"/>',
    bulb: '<path d="M9 17.500h6M10 20.500h4M12 3.500a5.500 5.500 0 00-3.200 10c.7.600 1.200 1.300 1.200 2.200V17h4v-1.300c0-.9.500-1.600 1.200-2.200A5.500 5.500 0 0012 3.500z"/>',
    clip: '<path d="M18.500 11.500l-6.200 6.200a4 4 0 01-5.700-5.700l7-7a2.700 2.700 0 013.800 3.800l-7 7a1.300 1.300 0 01-1.900-1.900l6.200-6.200"/>',
    sun: '<circle cx="12" cy="12" r="3.800"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
    tag: '<path d="M3.500 12.500V4.500h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.200"/>',
    video: '<rect x="3.500" y="6.500" width="12" height="11" rx="2.500"/><path d="M15.500 11l5-3v8l-5-3z"/>',
    leaf: '<path d="M5 19c0-8 5-13.500 15-14 0 9-5 14-13 14"/><path d="M5 19c3-4 6-6.500 10-8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    "arrow-ur": '<path d="M7 17L17 7M8.5 7H17v8.5"/>',
    "arrow-dr": '<path d="M7 7l10 10M17 8.5V17H8.5"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    up: '<path d="M12 6l6 9H6z" fill="currentColor" stroke="none"/>',
    down: '<path d="M12 18l6-9H6z" fill="currentColor" stroke="none"/>',
    bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 004 0"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    chevron: '<path d="M9.5 6l6 6-6 6"/>',
    "chevron-down": '<path d="M6 9.5l6 6 6-6"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    folder: '<path d="M3.5 6.5a2 2 0 012-2h4l2 2.5h7a2 2 0 012 2v8.5a2 2 0 01-2 2h-13a2 2 0 01-2-2z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    star: '<path d="M12 4l2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8z"/>',
    truck: '<path d="M3 6.5h11v10H3zM14 10h4l3 3v3.5h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    refresh: '<path d="M19.5 12a7.5 7.5 0 11-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
    bars: '<path d="M6 19V12M10 19V6M14 19V10M18 19V4"/>',
    "more": '<circle cx="5.5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="18.5" cy="12" r="1" fill="currentColor"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
  };
  const sprite = Object.entries(icons).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute">${sprite}</svg>`);
  // <i data-i="check" class="sm"></i> → inline svg icon
  document.querySelectorAll("i[data-i]").forEach((el) => {
    el.outerHTML = `<svg class="i ${el.className}"><use href="#i-${el.dataset.i}"/></svg>`;
  });

  // Theme label and live token values
  document.querySelectorAll("[data-theme-name]").forEach((el) => { el.textContent = theme === "dark" ? "Dark theme" : "Light theme"; });
  const css = getComputedStyle(document.documentElement);
  document.querySelectorAll("[data-token]").forEach((el) => {
    const v = css.getPropertyValue("--" + el.dataset.token).trim().toUpperCase();
    const sw = el.querySelector(".sw"); if (sw) sw.style.background = v;
    const hex = el.querySelector(".hex"); if (hex) hex.textContent = v;
  });

  // Deterministic schematic data
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ns = "http://www.w3.org/2000/svg";
  const add = (svg, tag, attrs) => { const n = document.createElementNS(ns, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); svg.appendChild(n); return n; };

  // Waveform: <div data-wave="0.42" data-bars="64">
  document.querySelectorAll("[data-wave]").forEach((el) => {
    const n = +el.dataset.bars || 64, done = +el.dataset.wave;
    el.innerHTML = Array.from({ length: n }, (_, i) => {
      const h = 18 + Math.round(Math.abs(Math.sin(i * 0.45) * 0.6 + Math.sin(i * 1.7) * 0.25 + rnd() * 0.35) * 70);
      return `<span style="height:${Math.min(h, 100)}%;background:var(${i / n < done ? "--text" : "--surface-strong"})"></span>`;
    }).join("");
  });

  // Line series: <svg data-spark viewBox="0 0 300 80">
  document.querySelectorAll("svg[data-spark]").forEach((svg) => {
    const [, , w, h] = svg.getAttribute("viewBox").split(" ").map(Number);
    const pts = []; let y = h * 0.7;
    for (let i = 0; i <= 40; i++) { y += (0.42 - rnd()) * h * 0.12; y = Math.max(h * 0.12, Math.min(h * 0.92, y)); pts.push([(i / 40) * w, y]); }
    const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join("");
    add(svg, "path", { d: d + `L${w} ${h}L0 ${h}Z`, fill: "var(--soft)" });
    add(svg, "path", { d, fill: "none", stroke: "var(--text)", "stroke-width": 2, "stroke-linejoin": "round" });
    const last = pts[pts.length - 1];
    add(svg, "circle", { cx: last[0] - 1, cy: last[1], r: 4, fill: "var(--text)" });
  });

  // OHLC candles: hollow = close ≥ open, filled = close < open
  document.querySelectorAll("svg[data-candles]").forEach((svg) => {
    const [, , w, h] = svg.getAttribute("viewBox").split(" ").map(Number);
    const n = +svg.dataset.candles, padR = 56, padB = 22, cw = (w - padR) / n;
    const data = []; let c = 176;
    for (let i = 0; i < n; i++) {
      const o = c; c = o + (rnd() - 0.44) * 4.2;
      data.push({ o, c, hi: Math.max(o, c) + rnd() * 2, lo: Math.min(o, c) - rnd() * 2 });
    }
    const max = Math.max(...data.map((d) => d.hi)) + 1, min = Math.min(...data.map((d) => d.lo)) - 1;
    const padT = 10, Y = (v) => padT + ((max - v) / (max - min)) * (h - padB - padT);
    for (let g = 0; g <= 4; g++) {
      const v = min + ((max - min) * g) / 4, y = Y(v);
      add(svg, "line", { x1: 0, x2: w - padR, y1: y, y2: y, stroke: "var(--border-subtle)", "stroke-width": 1 });
      add(svg, "text", { x: w - padR + 10, y: y + 4, fill: "var(--text-muted)", "font-size": 11, "font-family": "Inter" }).textContent = v.toFixed(2);
    }
    ["09:30", "11:00", "12:30", "14:00", "15:30"].forEach((t, k) => {
      add(svg, "text", { x: ((w - padR) * (k + 0.5)) / 5, y: h - 4, fill: "var(--text-muted)", "font-size": 11, "font-family": "Inter", "text-anchor": "middle" }).textContent = t;
    });
    data.forEach((d, i) => {
      const x = i * cw + cw / 2, up = d.c >= d.o;
      add(svg, "line", { x1: x, x2: x, y1: Y(d.hi), y2: Y(d.lo), stroke: "var(--text)", "stroke-width": 1.25 });
      const top = Y(Math.max(d.o, d.c)), bh = Math.max(2, Math.abs(Y(d.o) - Y(d.c)));
      add(svg, "rect", { x: x - cw * 0.32, y: top, width: cw * 0.64, height: bh, rx: 1, fill: up ? "var(--surface)" : "var(--text)", stroke: "var(--text)", "stroke-width": 1.25 });
    });
    const k = Math.floor(n * 0.72), d = data[k], x = k * cw + cw / 2;
    add(svg, "line", { x1: x, x2: x, y1: 0, y2: h - padB, stroke: "var(--border-strong)", "stroke-dasharray": "3 3" });
    add(svg, "line", { x1: 0, x2: w - padR, y1: Y(d.c), y2: Y(d.c), stroke: "var(--border-strong)", "stroke-dasharray": "3 3" });
    add(svg, "rect", { x: w - padR + 2, y: Y(d.c) - 10, width: padR - 4, height: 20, rx: 6, fill: "var(--primary)" });
    add(svg, "text", { x: w - padR / 2, y: Y(d.c) + 4, fill: "var(--on-primary)", "font-size": 11, "font-weight": 600, "font-family": "Inter", "text-anchor": "middle" }).textContent = d.c.toFixed(2);
    const out = document.querySelector("[data-ohlc]");
    if (out) out.innerHTML = `<span>O <b>${d.o.toFixed(2)}</b></span><span>H <b>${d.hi.toFixed(2)}</b></span><span>L <b>${d.lo.toFixed(2)}</b></span><span>C <b>${d.c.toFixed(2)}</b></span><span>V <b>1.24M</b></span>`;
  });


  // Semicircle gauge: <svg data-gauge="39,39,39" viewBox="0 0 280 150"> segments as shares of the total
  document.querySelectorAll("svg[data-gauge]").forEach((svg) => {
    const [, , w, h] = svg.getAttribute("viewBox").split(" ").map(Number);
    const parts = svg.dataset.gauge.split(",").map(Number), total = parts.reduce((a, b) => a + b, 0);
    const fills = ["var(--primary)", "var(--text-muted)", "var(--surface-strong)"];
    const cx = w / 2, cy = h - 6, R = Math.min(cx, cy) - 4, r = R - 26, gap = 0.035;
    let a0 = Math.PI;
    parts.forEach((p, i) => {
      const span = (p / total) * Math.PI, a1 = a0 + span, s0 = a0 + gap, s1 = a1 - gap;
      const pt = (rad, a) => [cx + rad * Math.cos(a), cy + rad * Math.sin(a)].map((n) => n.toFixed(1)).join(" ");
      add(svg, "path", { d: `M${pt(R, s0)}A${R} ${R} 0 0 1 ${pt(R, s1)}L${pt(r, s1)}A${r} ${r} 0 0 0 ${pt(r, s0)}Z`, fill: fills[i % 3], "stroke-linejoin": "round", stroke: fills[i % 3], "stroke-width": 3 });
      a0 = a1;
    });
  });

  document.documentElement.dataset.ready = "1";
})();
