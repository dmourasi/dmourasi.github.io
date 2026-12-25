// Rodapé de todas as páginas (a jurema do mês) e ilustrações da página inicial. Nestas, cada uma é um gráfico desenhado a pincel com os números do post.
// Os números vêm de home-data.js (gerado por _R/covers.R) e as cores, dos tokens em CSS.
// Desenha uma vez, sem animação. Sem JavaScript, a página mostra as pranchas prontas.
(() => {
  const HERE = document.currentScript.src;
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const FONT = '"STIX Two Text", "Times New Roman", serif';

  // --- cores ---
  const hex = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const css = (c, alpha = 1) => `rgb(${c.join(" ")} / ${alpha})`;
  const palette = () => {
    const [paper, ink, muted, sun, sunText, leaf] = ["--paper", "--ink", "--ink-muted", "--sun", "--sun-text", "--leaf"].map((n) => rgb(hex(n)));
    const night = document.body.classList.contains("quarto-dark");
    return { night, paper, ink, muted, sun, sunText, leaf, cactus: mix(leaf, night ? paper : ink, night ? 0.45 : 0.6), rib: mix(leaf, paper, night ? 0 : 0.5), moon: mix(ink, paper, 0.06) };
  };

  // --- acaso com semente: o desenho é sempre o mesmo ---
  const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const noise = (() => {
    const r = rng(8), q = Float32Array.from({ length: 4096 }, r), at = (m, n) => q[(n & 63) * 64 + (m & 63)];
    return (u, v) => { const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b); return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t; };
  })();

  // --- traços ---
  const line = (a, b, n = 16) => Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
  const bezier = (a, b, c, d, n = 22) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [0, 1].map((k) => m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]); });
  // pincel seco: um feixe de cerdas que falham. A cerda do meio vai sempre até o fim, para o comprimento ser exato.
  function brush(g, pts, w, color, r, { taper = 0, dry = 0.35, alpha = 1 } = {}) {
    const n = Math.max(3, Math.round(w * 1.5)), L = pts.length - 1;
    const normal = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
    g.lineCap = "round";
    for (let b = 0; b < n; b++) {
      const u = b / (n - 1) - 0.5, core = 1 - Math.abs(u) * 1.1, mid = b === n >> 1, end = mid ? 1 : 1 - Math.pow(r(), 2.2) * dry * 0.7, f = r() * 50, wob = r() * 9;
      g.strokeStyle = css(color, alpha * (0.42 + 0.5 * core * (0.6 + 0.4 * r()))); g.lineWidth = 0.8 + r() * 0.9;
      g.beginPath();
      let on = false;
      for (let i = 0; i <= L; i++) {
        const t = i / L;
        if (t > end) break;
        if (!mid && noise(f + t * 9, wob + b) < dry * 0.62 * (0.35 + t) * (1.25 - core)) { on = false; continue; }
        const k = u * w * (1 - taper * t) + (noise(t * 5 + f, 3 + b) - 0.5) * 1.2, x = pts[i][0] + normal[i][0] * k, y = pts[i][1] + normal[i][1] * k;
        if (on) g.lineTo(x, y); else g.moveTo(x, y);
        on = true;
      }
      g.stroke();
    }
  }
  // chão: pinceladas finas que nascem no meio e secam nas pontas, abertas onde nasce uma planta.
  // wave: altura da ondulação; é zero quando a linha é o zero do gráfico
  function ground(g, x0, x1, y, gaps, color, r, wave = 0) {
    const Y = (x) => y + (noise(x / 170 + 3, 15) - 0.5) * 2 * wave + (noise(x / 17, 18) - 0.5) * 1.6;
    const stroke = (a, b, w, dy, alpha) => { const m = a + (b - a) * (0.3 + 0.4 * r()); for (const e of [a, b]) brush(g, Array.from({ length: 60 }, (_, i) => { const x = m + ((e - m) * i) / 59; return [x, Y(x) + dy]; }), w, color, r, { dry: 0.55, taper: 0.95, alpha }); };
    let x = x0;
    for (const [a, b] of [...gaps.map(([at, half]) => [at - half, at + half]), [x1, x1]]) { stroke(x, a, 4.2, 0, 0.95); x = b; }
    if (wave) { const w = x1 - x0; stroke(x0 + w * 0.12, x0 + w * 0.52, 2, 15, 0.55); stroke(x0 + w * 0.6, x0 + w * 0.97, 2, 13, 0.55); }
  }
  const text = (g, s, x, y, color, align = "left", size = 15) => { g.font = `400 ${size}px ${FONT}`; g.textAlign = align; g.fillStyle = css(color); g.fillText(s, x, y); };

  function mandacaru(g, x, y, H, pal) {
    const r = rng(5), u = H / 100, P = (a, b) => [x + a * u, y - b * u];
    const stems = [
      [bezier(P(-1, 27), P(-17, 25), P(-20, 32), P(-20, 62)), 7.2], [bezier(P(1, 38), P(17, 36), P(21, 42), P(20, 82)), 7.4],
      [bezier(P(-20, 40), P(-31, 39), P(-33, 44), P(-32, 57)), 5.6], [bezier(P(20, 53), P(31, 52), P(33, 57), P(32, 70)), 5.6],
      [bezier(P(0, 58), P(-9, 57), P(-11, 62), P(-10.5, 88)), 6], [bezier(P(0, 0), P(1, 30), P(-1, 60), P(1, 100)), 9.5],
    ];
    g.lineJoin = "round";
    for (const [p, w0] of stems) {
      const w = w0 * u, dir = (i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
      g.lineCap = "round"; g.strokeStyle = css(pal.cactus); g.lineWidth = w;
      g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.stroke();
      g.strokeStyle = css(pal.rib, 0.55); g.lineWidth = Math.max(0.7, u * 0.42);
      for (const k of [-0.27, 0.02, 0.3]) { g.beginPath(); p.forEach((q, i) => { const n = dir(i), X = q[0] + n[0] * k * w, Y = q[1] + n[1] * k * w; if (i && r() > 0.16) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.stroke(); }
      g.strokeStyle = css(pal.cactus); g.lineWidth = 0.8;
      for (let i = 2; i < p.length; i++) for (const s of [-1, 1]) { const n = dir(i), l = w * 0.5 + u * (0.35 + r() * 0.75); g.beginPath(); g.moveTo(p[i][0] + n[0] * s * w * 0.4, p[i][1] + n[1] * s * w * 0.4); g.lineTo(p[i][0] + n[0] * s * l, p[i][1] + n[1] * s * l - u * 0.7); g.stroke(); }
    }
  }
  // sol de urucum ou lua: borda irregular e pigmento manchado
  function disc(g, x, y, R, color) {
    const S = Math.ceil((R * 2 + 8) * DPR), c = Object.assign(document.createElement("canvas"), { width: S, height: S }), k = c.getContext("2d"), im = k.createImageData(S, S), D = im.data, r = rng(3), C = S / 2, Q = R * DPR;
    for (let j = 0, p = 0; j < S; j++) for (let i = 0; i < S; i++, p += 4) {
      const dx = i - C, dy = j - C, a = Math.atan2(dy, dx), edge = Q - DPR + (noise(Math.cos(a) * 14 + 30, Math.sin(a) * 14 + 30) - 0.5) * 1.1 * DPR;
      const w = (noise(i / DPR / 46, j / DPR / 46) - 0.5) * 26 + (r() - 0.5) * 11;
      for (let q = 0; q < 3; q++) D[p + q] = color[q] + w * 0.6;
      D[p + 3] = 255 * Math.max(0, Math.min(1, edge - Math.hypot(dx, dy) + 0.5)) * (r() < 0.01 ? 0.6 : 1);
    }
    k.putImageData(im, 0, 0);
    g.drawImage(c, x - S / DPR / 2, y - S / DPR / 2, S / DPR, S / DPR);
  }

  // --- luz do dia: mesma fórmula de _R/daylength.R (Forsythe et al., 1995) ---
  const RAD = Math.PI / 180, RECIFE = -8.05, SAPPORO = 43.06;
  const hours = (lat, doy) => { const d = Math.asin(0.39795 * Math.cos(0.2163108 + 2 * Math.atan(0.9671396 * Math.tan(0.0086 * (doy - 186))))), x = (Math.sin(0.8333 * RAD) + Math.sin(lat * RAD) * Math.sin(d)) / (Math.cos(lat * RAD) * Math.cos(d)); return 24 - (24 / Math.PI) * Math.acos(x); };
  const now = new Date(), month = now.getMonth();
  const today = Math.round((Date.UTC(2025, month, Math.min(now.getDate(), month === 1 ? 28 : 31)) - Date.UTC(2025, 0, 1)) / 864e5) + 1;
  const week = Math.min(51, Math.floor((today - 1) / 7));
  // altura do sol pela hora de Recife: -1 nasce, 0 meio-dia, 1 se põe
  const sunPath = (night) => {
    const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Recife", hour: "2-digit", minute: "2-digit" }).format(now).split(":").map(Number);
    const noon = 11.33, half = hours(RECIFE, today) / 2, t = (h % 24) + m / 60;
    const k = night ? (((t - noon + 24) % 24) - 12) / (12 - half) : (t - noon) / half;
    return Math.max(-0.8, Math.min(0.8, k));                       // nunca some por completo
  };

  const ART = {
    // Um traço por semana, com o comprimento da luz do dia. A primeira semana é o horizonte: o sol se põe nela e o mandacaru nasce do vão entre as cidades
    daylight(g, W, H, pal) {
      const phone = W < 500, gap = phone ? 44 : 64, perHour = (W - gap - 6) / 28.2, axis = 12.7 * perHour + gap / 2, size = phone ? 14 : 15;
      const tall = Math.min(H * 0.42, W * 0.42, 290), y0 = tall + 14, y1 = H - 32, step = (y1 - y0) / 51, R = phone ? 44 : Math.min(104, W * 0.145);
      const k = sunPath(pal.night), high = Math.max(R + 4, y0 - tall * 0.8), low = y0 + R * 0.35;
      g.save(); g.beginPath(); g.rect(0, 0, W, y0); g.clip();
      disc(g, axis - gap / 2 - perHour * (6.6 - 2 * k), low - Math.cos((k * Math.PI) / 2) * (low - high), pal.night ? R * 0.8 : R, pal.night ? pal.moon : pal.sun);
      g.restore();
      g.save(); g.beginPath(); g.rect(0, 0, W, y0 + 3); g.clip(); mandacaru(g, axis, y0 + 5, tall, pal); g.restore();

      const r = rng(21);
      for (let i = 0; i < 52; i++) {
        const y = y0 + i * step, day = 4 + i * 7, on = i === week, load = i ? noise(i * 0.37 + 4, 12) * 0.6 + noise(i * 1.7, 50) * 0.4 : 1;
        const w = on ? Math.max(4, step * 0.95) : Math.max(1.3, step * (0.2 + 0.7 * load)), o = { dry: on ? 0.1 : 0.7 - 0.4 * load, alpha: on ? 1 : 0.5 + 0.5 * load };
        for (const [side, lat] of [[-1, RECIFE], [1, SAPPORO]]) { const x = axis + (side * gap) / 2; brush(g, line([x, y], [x + side * hours(lat, day) * perHour, y], 70), w, on ? pal.sun : pal.ink, r, o); }
      }
      for (const [m, d] of [["Jan", 16], ["Apr", 105], ["Jul", 197], ["Oct", 289]]) text(g, m, axis, Math.max(y0 + 20, y0 + ((d - 4) / 7) * step + 5), pal.muted, "center", 13);
      text(g, "Recife", axis - gap / 2, H - 6, pal.ink, "right", size); text(g, "Sapporo", axis + gap / 2, H - 6, pal.ink, "left", size);
    },

    // Duas árvores: cada ramo é uma variável do solo, no lugar que ela ocupa na PCA
    branches(g, W, H, pal) {
      const { raw, std, top } = window.homeData.pca, r = rng(14), base = H - 58, R = Math.min(W * 0.225, H * 0.35), cy = H * 0.4, trunk = Math.max(5, W * 0.011);
      const trees = [[raw, W * 0.27, "Raw units"], [std, W * 0.755, "Same scale"]];
      ground(g, 0, W, base, trees.map(([, cx]) => [cx + 4, trunk / 2 + 1]), pal.ink, r, 6);
      for (const [tree, cx, label] of trees) {
        brush(g, bezier([cx + 4, base + 4], [cx - 9, base - (base - cy) * 0.4], [cx + 8, cy + 60], [cx, cy], 40), trunk, pal.ink, r, { dry: 0.2, taper: 0.35 });
        for (const [x, y] of tree.sites) { g.fillStyle = css(pal.ink, 0.34); g.beginPath(); g.ellipse(cx + x * R, cy - y * R, 3.4 + r() * 1.6, 3 + r() * 1.4, r() * 3, 0, 7); g.fill(); }
        tree.vars.forEach(([x, y], i) => {
          const L = Math.hypot(x, y);
          if (L < 0.04) return;
          const tx = cx + x * R, ty = cy - y * R, a = Math.atan2(ty - cy, tx - cx), bow = (x > 0 ? 1 : -1) * L * R * 0.13, mx = (cx + tx) / 2 + Math.sin(a) * bow, my = (cy + ty) / 2 - Math.cos(a) * bow;
          brush(g, bezier([cx, cy], [mx, my], [mx, my], [tx, ty]), 2.2 + 3 * L, pal.ink, r, { dry: 0.16, taper: 0.65 });
          if (i === top) return;
          const l = (10 + 20 * L) * Math.min(1.15, Math.max(0.55, W / 800)), w = l * 0.27;
          g.save(); g.translate(tx, ty); g.rotate(Math.atan2(ty - my, tx - mx)); g.fillStyle = css(pal.leaf, 0.92);
          g.beginPath(); g.moveTo(-l * 0.25, 0); g.quadraticCurveTo(l * 0.25, -w * 1.7, l, 0); g.quadraticCurveTo(l * 0.25, w * 1.7, -l * 0.25, 0); g.fill(); g.restore();
        });
        const [x, y] = tree.vars[top], ball = Math.max(6, W * 0.0115);
        g.fillStyle = css(pal.sun); g.beginPath(); g.arc(cx + x * R, cy - y * R, ball, 0, 7); g.fill();
        text(g, label, cx + 4, base + 42, pal.ink, "center", W < 500 ? 14 : 16);
      }
    },

    // Capim que nasce do vão no chão: cada folha é a curva de rarefação de uma parcela
    curves(g, W, H, pal) {
      const { curves, n, small, large } = window.homeData.rare, r = rng(17), phone = W < 500, base = H - 58, x0 = W * (phone ? 0.1 : 0.12), size = phone ? 14 : 16;
      const X = (t) => x0 + (t / 620) * (W * 0.96 - x0), Y = (s) => base + 2 - (s / 112) * (base - (phone ? 20 : 6)), last = (i) => curves[i][curves[i].length - 1];
      ground(g, 0, W, base, [[x0 + 2, phone ? 10 : 14]], pal.ink, r);
      g.strokeStyle = css(pal.muted); g.lineWidth = 1; g.beginPath(); g.moveTo(X(n), Y(last(small)[1]) + 6); g.lineTo(X(n), base); g.stroke();
      const draw = (i, w, color, o) => brush(g, curves[i].map(([t, s]) => [X(t), Y(s)]), w, color, r, o);
      curves.forEach((_, i) => { if (i !== small && i !== large) draw(i, phone ? 2.4 : 3.6, pal.ink, { taper: 0.75, dry: 0.2, alpha: 0.5 }); });
      draw(large, phone ? 4 : 6.5, pal.leaf, { taper: 0.45, dry: 0.05 }); draw(small, phone ? 4 : 6.5, pal.sun, { taper: 0.45, dry: 0.05 });
      const [ns, ss] = last(small), [nl, sl] = last(large), end = (i, dx, dy, align, color) => { const [t, s] = last(i); return (a, b) => { text(g, a, X(t) + dx, Y(s) + dy, color, align, size); text(g, b, X(t) + dx, Y(s) + dy + size * 1.25, color, align, size); }; };
      end(small, phone ? -10 : -14, -size * 1.5, "right", pal.sunText)(`${ns} trees,`, `${ss} species`);
      end(large, 0, size * (phone ? 2.8 : 3.2), "right", pal.leaf)(`${nl} trees,`, `${sl} species`);
      for (const t of [200, 400, 600]) text(g, t === 600 ? "600 trees" : String(t), X(t), base + 28, pal.muted, t === 600 && phone ? "right" : "center", 14);
    },
  };

  // Calendário da jurema-preta, um estado por mês. Fonte: Azevêdo et al. (2014), Rev. Bras. Ciênc. Agrár. 9(1), Santa Teresinha, PB.
  // Do artigo: agosto seco, dezembro com folhas novas, abril com a copa cheia; floração normal de agosto a novembro (Maia, 2004, citado nele).
  // Deduzidos entre essas datas e conferidos pelo autor em 22/12/2026: janeiro a março, maio, junho e julho.
  // Para ver outro mês, em qualquer página: ?month=6
  const SEASONS = {
    seca: { en: ["in the dry season", "A bare jurema tree in front of an orange sun, with fallen leaves on the ground."], es: ["en la época seca", "Una jurema sin hojas ante un sol anaranjado, con hojas caídas en el suelo."], ja: ["乾季の", "オレンジ色の太陽の前に立つ葉のないジュレマの木。地面には落ち葉。"], pt: ["na seca", "Uma jurema sem folhas diante de um sol alaranjado, com folhas caídas no chão."] },
    flor: { en: ["in flower", "A jurema tree with a few green leaves and many flower spikes in faded orange."], es: ["en flor", "Una jurema con pocas hojas verdes y muchas espigas de flores en naranja desteñido."], ja: ["花の季節の", "緑の葉が少し残り、淡いオレンジ色の花穂をたくさんつけたジュレマの木。"], pt: ["em flor", "Uma jurema com poucas folhas verdes e muitas espigas de flores em laranja desbotado."] },
    "primeira-chuva": { en: ["at the first rain", "A jurema tree with pale green young leaves under the rain."], es: ["con la primera lluvia", "Una jurema con hojas nuevas, en verde claro, bajo la lluvia."], ja: ["最初の雨を受ける", "雨の中、淡い緑の若葉をつけたジュレマの木。"], pt: ["na primeira chuva", "Uma jurema com folhas novas, em verde claro, sob a chuva."] },
    chuva: { en: ["in full leaf", "A jurema tree with a full dark green canopy and grass around it."], es: ["con la copa llena", "Una jurema con la copa llena, en verde oscuro, y hierba alrededor."], ja: ["葉の茂った", "濃い緑の葉を茂らせたジュレマの木と、まわりの草。"], pt: ["com a copa cheia", "Uma jurema com a copa cheia, em verde escuro, e capim em volta."] },
  };
  const CALENDAR = ["primeira-chuva", "chuva", "chuva", "chuva", "chuva", "seca", "seca", "flor", "flor", "flor", "flor", "primeira-chuva"];
  const asked = Number(new URLSearchParams(location.search).get("month")), state = CALENDAR[asked >= 1 && asked <= 12 ? Math.floor(asked) - 1 : month];
  const season = { state, text: SEASONS[state] };

  // Cenas em tinta, com os pincéis de ink.js. Cada uma devolve a escala, o tamanho em unidades de cena e o desenho.
  // A versão larga segue o formato da moldura (aspect-ratio em base.scss), não a largura: assim as duas mudam juntas
  const SCENES = {
    // Faixa do alto. O contorno da serra é a duração do dia em Sapporo, do equinócio de março ao de setembro
    mountain(W, H) {
      const wide = W > 3 * H, w = wide ? 1240 : 620, k = W / w, h = H / k, base = h - 62, tall = h - (wide ? 82 : 100), cx = w * (wide ? 0.6 : 0.56), half = tall * (wide ? 1.15 : 0.92), R = tall * 0.27;
      const light = (u) => Math.max(0, (hours(SAPPORO, 172 + u * 93) - 12) / (hours(SAPPORO, 172) - 12));
      return { k, size: [w, h], draw(T) {
        T.sol(cx + half * 0.52, base - tall + R * 0.62, R);
        T.nevoa({ base, altura: tall * 1.25, x0: 0, x1: w, some: [0.3, 0.2], forca: 0.22 });
        T.serra({ cx, base, largura: half * 2, altura: tall, perfil: light });
        T.chao({ x0: 0, x1: w, y: base - 6, escala: wide ? 0.62 : 0.55, entre(n, Y) {
          const rider = cx - half * (wide ? 1.0 : 0.1), cactus = w * (wide ? 0.13 : 0.14);
          if (n === 1) T.figura(rider, Y(rider) + 1, wide ? 34 : 36, Tinta.FIGURAS.vaqueiro);
          if (n === 2) { T.mandacaru(cactus, Y(cactus) + 2, wide ? 74 : 72); T.capim(cactus + 15, Y, { escala: 0.7 }); }
          if (n === 3) T.capim(w * 0.92, Y, { escala: 0.8, n: 9 });
        } });
      } };
    },
    // Rodapé: a jurema-preta como está neste mês. Em tela larga a esquerda fica vazia para a apresentação do autor
    jurema(W, H) {
      const wide = W > 3 * H, w = wide ? 1240 : 560, k = W / w, h = H / k, base = h - 40, cloud = base - (wide ? 254 : 274), x0 = w * (wide ? 0.72 : 0.56), far = w * (wide ? 0.53 : 0.14), { state } = season, tall = state === "flor" ? 205 : 225, r = rng(4);
      const Y = (x) => base + 7 * Math.sin(x / 150) + 4 * Math.sin(x / 61 + 1);
      return { k, size: [w, h], draw(T) {
        const band = (a, b, d, sw, o) => T.pincel(Array.from({ length: 12 }, (_, i) => { const x = a + ((b - a) * i) / 11; return [x, Y(x) + d]; }), sw, { duplo: true, seco: 0.8, ...o });
        if (state === "seca") T.sol(x0 + 74, base - 178, 46);
        T.nevoa({ base: base + 6, altura: 150, x0: wide ? w * 0.42 : 0, x1: w, some: [0.35, 0.25], forca: state === "chuva" || state === "primeira-chuva" ? 0.2 : 0.12 });
        if (state === "primeira-chuva") for (let i = 0; i < 24; i++) { const x = x0 - 130 + r() * 290, y = cloud + r() * 70, l = 22 + r() * 36; T.pincel([[x, y], [x - l * 0.22, y + l]], 0.9, { opaco: 0.42, seco: 0, duplo: true, semente: i }); }
        T.jurema(far, Y(far) + 1, 58, { estacao: state, semente: 8, espelha: true, colorida: true });
        T.jurema(x0, Y(x0) + 2, tall, { estacao: state, colorida: true });
        band(0, w * 0.62, 3, 4); band(w * 0.45, w, 4, 4.6, { semente: 3 }); band(far + 20, x0 - 60, 20, 2.2, { opaco: 0.5 }); band(x0 + 20, w * 0.95, 21, 2.4, { opaco: 0.55, semente: 7 });
        if (state === "seca") for (let i = 0; i < 16; i++) { const x = x0 - 120 + r() * 230, y = Y(x) + 8 + r() * 13; T.pincel([[x, y], [x + 5 + 4 * r(), y - 1.5 + 3 * r()]], 1.7, { opaco: 0.7, duplo: true, semente: i }); }
        if (state === "chuva") for (const q of [-170, 95, 150]) T.capim(x0 + q, Y, { n: 8, escala: 0.8, semente: q + 200 });
        if (state === "primeira-chuva") T.capim(x0 + 120, Y, { n: 5, escala: 0.55 });
      } };
    },
  };

  const paint = (el, force) => {
    const W = el.clientWidth, H = el.clientHeight, key = `${W}x${H}`;
    if (!W || !H || (!force && el.dataset.size === key)) return;
    el.dataset.size = key;
    const c = document.createElement("canvas"), pal = palette(), scene = SCENES[el.dataset.art];
    if (scene) {
      const { k, size, draw } = scene(W, H);
      Object.assign(Tinta.CORES[pal.night ? "noite" : "dia"], { papel: pal.paper, tinta: pal.ink, sol: pal.sun, folha: pal.leaf });
      Tinta.desenhar(c, { desenhar: draw }, { noite: pal.night, escala: k * DPR, tamanho: size });
    } else {
      Object.assign(c, { width: Math.ceil(W * DPR), height: Math.ceil(H * DPR) });
      const g = c.getContext("2d");
      g.scale(DPR, DPR);
      ART[el.dataset.art](g, W, H, pal);
    }
    el.replaceChildren(c);
  };
  // a jurema entra antes da apresentação do autor. Sem JavaScript, fica o rodapé com o mandacaru (mark.css)
  const author = document.querySelector(".nav-footer");
  if (author) {
    const page = new URL("../jurema/index.html", HERE), dir = (p) => p.replace(/(index|en|es|ja)\.html$/, "");
    const own = dir(page.pathname) === dir(location.pathname);
    author.insertAdjacentHTML("beforebegin", `<figure class="season"><div class="art" data-art="jurema" role="img"></div><figcaption>${own ? "<span></span>" : `<a></a>`}</figcaption></figure>`);
  }
  const all = [...document.querySelectorAll("[data-art]")].filter((el) => ART[el.dataset.art] || SCENES[el.dataset.art]);
  // textos que mudam com o idioma escolhido (assets/lang.js)
  const words = () => {
    const l = document.documentElement.dataset.ui || "pt", figure = document.querySelector(".season");
    if (figure) {
      const [when, alt] = season.text[l], caption = figure.querySelector("figcaption > *");
      figure.querySelector(".art").setAttribute("aria-label", alt);
      caption.textContent = l === "ja" ? `${when}ジュレマ・プレタ` : `Jurema-preta ${when}`;
      if (caption.tagName === "A") caption.href = new URL(`../jurema/${l === "pt" ? "index" : l}.html`, HERE).href;
      figure.lang = l;
    }
  };
  words();
  document.addEventListener("ui-lang", words);
  document.fonts.load(`15px ${FONT}`).finally(() => {
    const ro = new ResizeObserver((entries) => entries.forEach((e) => paint(e.target)));
    all.forEach((el) => ro.observe(el));
    // o Quarto troca a classe antes de a outra folha de estilo valer: espera a cor mudar e então redesenha
    let ink = hex("--ink"), waiting = false;
    const follow = (tries) => {
      if (hex("--ink") !== ink) { ink = hex("--ink"); waiting = false; all.forEach((el) => paint(el, true)); }
      else if (tries) setTimeout(follow, 50, tries - 1);
      else waiting = false;
    };
    new MutationObserver(() => { if (!waiting) { waiting = true; follow(60); } }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  });
})();
