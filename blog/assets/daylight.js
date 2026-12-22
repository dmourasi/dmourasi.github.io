// Figura interativa do post de duração do dia: uma curva por latitude, de Recife a Sapporo.
// Mesma fórmula de _R/daylength.R (Forsythe et al., 1995).
(() => {
  const RAD = Math.PI / 180, REC = -8.05, SAP = 43.06, N = 44;
  const Y0 = 8.55, Y1 = 16.5; // horas no limite inferior e superior
  const NS = "http://www.w3.org/2000/svg";
  const GREEN = [127, 191, 107], KRAFT = [224, 178, 106];

  const hours = (lat, doy) => {
    const d = Math.asin(0.39795 * Math.cos(0.2163108 + 2 * Math.atan(0.9671396 * Math.tan(0.0086 * (doy - 186)))));
    const x = (Math.sin(0.8333 * RAD) + Math.sin(lat * RAD) * Math.sin(d)) / (Math.cos(lat * RAD) * Math.cos(d));
    return 24 - (24 / Math.PI) * Math.acos(Math.min(1, Math.max(-1, x)));
  };
  const hm = (h) => { const m = Math.round(h * 60); return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`; };
  const dayName = (doy) => new Date(Date.UTC(2025, 0, doy)).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  const mix = (t) => `rgb(${GREEN.map((g, i) => Math.round(g + (KRAFT[i] - g) * t)).join(",")})`;
  const el = (tag, attrs, text) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  };
  const now = new Date();
  const month = now.getMonth(), date = Math.min(now.getDate(), month === 1 ? 28 : 31);
  const today = Math.round((Date.UTC(2025, month, date) - Date.UTC(2025, 0, 1)) / 864e5) + 1;

  document.querySelectorAll('[data-figure="daylight"]').forEach((root) => {
    const plot = root.querySelector(".field-plot"), read = root.querySelector(".field-read");
    const svg = el("svg", { "aria-hidden": "true" });
    const input = Object.assign(document.createElement("input"), { type: "range", min: 1, max: 365, value: today });
    input.setAttribute("aria-label", "Day of the year");
    plot.replaceChildren(svg, input);
    read.innerHTML = '<p class="read-day"></p><dl><div class="is-sap"><dt>Sapporo</dt><dd></dd></div><div class="is-rec"><dt>Recife</dt><dd></dd></div><div><dt>Difference</dt><dd></dd></div></dl>';
    const [ddS, ddR, ddD] = read.querySelectorAll("dd"), day = read.querySelector(".read-day");
    let W, H, X, Y, marker, first = true;

    const draw = () => {
      W = plot.clientWidth; H = plot.clientHeight;
      const base = H - 34;
      X = (d) => ((d - 1) / 364) * W;
      Y = (h) => base - ((h - Y0) / (Y1 - Y0)) * base;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.classList.toggle("draw", first);
      const kids = [];
      for (const h of [10, 12, 14]) {
        kids.push(el("line", { x1: 0, x2: W, y1: Y(h), y2: Y(h), class: "grid" }));
        kids.push(el("text", { x: 14, y: Y(h) - 6, class: "tick" }, `${h} h`));
      }
      const names = W < 700 ? ["Jan", "", "", "Apr", "", "", "Jul", "", "", "Oct", "", ""] : "January February March April May June July August September October November December".split(" ");
      names.forEach((m, i) => {
        const a = X((Date.UTC(2025, i, 1) - Date.UTC(2025, 0, 1)) / 864e5 + 1);
        kids.push(el("line", { x1: a, x2: a, y1: base, y2: base + 6, class: "grid" }));
        if (m) kids.push(el("text", { x: a + (i ? 6 : 14), y: H - 12, class: "tick" }, m));
      });
      for (let i = 0; i <= N; i++) {
        const t = i / N, lat = REC + (SAP - REC) * t, edge = i === 0 || i === N;
        let d = "";
        for (let k = 1; k <= 365; k += 4) d += `${k === 1 ? "M" : "L"}${X(k).toFixed(1)} ${Y(hours(lat, k)).toFixed(1)}`;
        kids.push(el("path", { d, pathLength: 1, class: edge ? "edge" : "thread", stroke: mix(t), style: `--i:${i}` }));
      }
      marker = el("g", { class: "marker" });
      marker.append(el("line", { y1: 0, y2: base }), el("circle", { r: 5, fill: mix(1) }), el("circle", { r: 5, fill: mix(0) }));
      kids.push(marker);
      kids.push(el("text", { x: X(172), y: Y(hours(SAP, 172)) - 12, class: "city", fill: mix(1), "text-anchor": "middle" }, "Sapporo, 43° N"));
      kids.push(el("text", { x: X(172), y: Y(hours(REC, 172)) + 24, class: "city", fill: mix(0), "text-anchor": "middle" }, "Recife, 8° S"));
      svg.replaceChildren(...kids);
      first = false;
      set(+input.value);
    };
    const set = (doy) => {
      const s = hours(SAP, doy), r = hours(REC, doy), [line, cs, cr] = marker.children;
      line.setAttribute("x1", X(doy)); line.setAttribute("x2", X(doy));
      cs.setAttribute("cx", X(doy)); cs.setAttribute("cy", Y(s));
      cr.setAttribute("cx", X(doy)); cr.setAttribute("cy", Y(r));
      day.textContent = (doy === today ? "Today, " : "") + dayName(doy);
      ddS.textContent = hm(s); ddR.textContent = hm(r); ddD.textContent = hm(Math.abs(Math.round(s * 60) - Math.round(r * 60)) / 60);
      input.setAttribute("aria-valuetext", `${dayName(doy)}: Sapporo ${hm(s)}, Recife ${hm(r)}`);
    };
    input.addEventListener("input", () => set(+input.value));
    input.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const b = plot.getBoundingClientRect();
      input.value = Math.round(1 + ((e.clientX - b.left) / b.width) * 364);
      set(+input.value);
    });
    let last = plot.clientWidth;
    draw();
    new ResizeObserver(() => { if (plot.clientWidth !== last) { last = plot.clientWidth; draw(); } }).observe(plot);
  });
})();
