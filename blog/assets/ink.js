// Pincéis de tinta: serra, névoa, sol, chão, plantas e figuras. As cenas da home ficam em home-art.js,
// que troca as cores abaixo pelos tokens do CSS antes de desenhar.
globalThis.Tinta = (() => {
  // cores iguais a blog/styles/light.scss e dark.scss; se lá mudar, mudar aqui
  const CORES = {
    dia: { papel: [232, 232, 226], tinta: [24, 27, 27], sol: [212, 70, 27], folha: [18, 82, 16] },
    noite: { papel: [21, 25, 26], tinta: [228, 230, 223], sol: [238, 106, 56], folha: [165, 208, 140] },
  };
  const css = (c, a = 1) => "rgb(" + c.join(" ") + " / " + a + ")";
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

  const clamp = (v) => Math.max(0, Math.min(1, v));
  const suave = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const mistura = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const fbm = (x, y) => noise(x, y) * 0.5 + noise(x * 2.1 + 9, y * 2.1 + 4) * 0.27 + noise(x * 4.3 + 2, y * 4.3 + 17) * 0.15 + noise(x * 8.7 + 5, y * 8.7 + 31) * 0.08;
  // curva suave que passa por todos os pontos dados
  const curva = (P, n = 24, fechada = false) => {
    if (P.length < 3 && !fechada) return line(P[0], P[1], n);
    const at = (i) => fechada ? P[(i + P.length) % P.length] : P[Math.max(0, Math.min(P.length - 1, i))], out = [], S = fechada ? P.length : P.length - 1;
    for (let i = 0; i < S; i++) for (let k = 0; k < n; k++) {
      const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
    if (!fechada) out.push(P[P.length - 1]);
    return out;
  };

  function criar(g, W, H, c, D) {
    const camada = (w, h) => { const v = document.createElement("canvas"); v.width = Math.ceil(w * D); v.height = Math.ceil(h * D); const k = v.getContext("2d"); k.scale(D, D); return [v, k]; };
    const caminho = (k, p) => { k.beginPath(); p.forEach((q, i) => (i ? k.lineTo(...q) : k.moveTo(...q))); k.closePath(); };
    const T = { W, H, c, g, rng, noise, fbm, curva, clamp, suave };

    // uma pincelada seca por pontos. duplo: nasce no meio e afina para os dois lados
    T.pincel = (P, w, { seco = 0.5, afina = 0.85, opaco = 1, cor = c.tinta, semente = 7, duplo = false, reto = false } = {}) => {
      const p = reto ? P : curva(P), r = rng(semente), o = { dry: seco, taper: afina, alpha: opaco };
      if (!duplo) return brush(g, p, w, cor, r, o);
      const m = Math.round(p.length * (0.35 + 0.3 * r()));
      brush(g, p.slice(m), w, cor, r, o); brush(g, p.slice(0, m + 1).reverse(), w, cor, r, o);
    };

    // sol em aguada: cheio no alto, some embaixo
    T.sol = (x, y, R) => {
      const M = 1.25 * R, [v] = camada(2 * M, 2 * M), k = v.getContext("2d"), n = v.width, im = k.createImageData(n, n), d = im.data;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const a = (i / D - M) / R, b = (j / D - M) / R, q = Math.hypot(a, b); if (q > 1.2) continue;
        const w = fbm(a * 1.5 + 20, b * 1.5 + 20), f = fbm(a * 2.4 + w * 2.2 + 40, b * 2.4 - w * 1.6 + 60);
        const borda = 1 + (fbm(a * 3 + 80, b * 3 + 80) - 0.5) * 0.024 + (noise(a * 22 + 90, b * 22 + 90) - 0.5) * 0.014;
        let A = 1 - suave(borda - 0.012, borda + 0.005, q); if (A <= 0) continue;
        A *= 1 - 0.93 * suave(-0.35, 0.95, b + (f - 0.5) * 0.35);
        A *= 1 - 0.16 * noise(i / D / 1.3 + 300, j / D / 1.3 + 300) - 0.1 * noise(i / D / 9 + 500, j / D / 1.6 + 500) * (1 - A);
        const o = (j * n + i) * 4; [d[o], d[o + 1], d[o + 2]] = c.sol; d[o + 3] = 255 * clamp(A);
      }
      k.putImageData(im, 0, 0); g.drawImage(v, x - M, y - M, n / D, n / D);
    };

    // plano distante em tinta aguada, que some para baixo. some: fração da largura em que nasce, à esquerda e à direita
    T.nevoa = ({ base, altura, x0 = 0, x1 = W, forca = 0.24, some = [0.3, 0], perfil, semente = 0 }) => {
      const esc = altura / 357, z = perfil || ((x) => 0.16 + 0.36 * Math.pow(noise(x / (80 * esc) + 7 + semente, 3), 1.3) + 0.07 * (noise(x / (17 * esc) + semente, 8) - 0.5) + 0.02 * (noise(x / (5 * esc), 4) - 0.5));
      const [v, m] = camada(W, H), q = mistura(c.papel, c.tinta, forca), L = m.createLinearGradient(0, base - altura * 0.5, 0, base - altura * 0.02);
      L.addColorStop(0, css(q, 0.95)); L.addColorStop(1, css(q, 0)); m.fillStyle = L; m.beginPath(); m.moveTo(x0, base);
      for (let x = x0; x <= x1; x += 1) m.lineTo(x, base - altura * z(x)); m.lineTo(x1, base); m.fill();
      m.globalCompositeOperation = "destination-in"; const F = m.createLinearGradient(x0, 0, x1, 0);
      F.addColorStop(0, some[0] ? "transparent" : "black"); F.addColorStop(some[0], "black"); F.addColorStop(1 - some[1], "black"); F.addColorStop(1, some[1] ? "transparent" : "black");
      m.fillStyle = F; m.fillRect(0, 0, W, H); g.drawImage(v, 0, 0, W, H);
    };

    // corpo de papel: esconde o que está atrás. some: fração inferior que se dissolve
    T.papel = (P, { some = 0, reto = false } = {}) => {
      const p = reto ? P : curva(P, 16, true), ys = p.map((q) => q[1]), a = Math.min(...ys), b = Math.max(...ys);
      caminho(g, p); if (some) { const L = g.createLinearGradient(0, a, 0, b); L.addColorStop(1 - some, css(c.papel)); L.addColorStop(1, css(c.papel, 0)); g.fillStyle = L; } else g.fillStyle = css(c.papel); g.fill();
    };

    // massa de tinta: silhueta cheia, com pigmento desigual. some: fração inferior que se dissolve no papel
    T.mancha = (P, { opaco = 1, some = 0, seco = 0.25, cor = c.tinta, reto = false, semente = 0 } = {}) => {
      const p = reto ? P : curva(P, 16, true), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x = Math.min(...xs) - 2, y = Math.min(...ys) - 2, w = Math.max(...xs) - x + 2, h = Math.max(...ys) - y + 2;
      const [v, m] = camada(w, h); m.translate(-x, -y); caminho(m, p); m.fillStyle = css(cor); m.fill();
      const im = m.getImageData(0, 0, v.width, v.height), d = im.data;
      for (let j = 0; j < v.height; j++) for (let i = 0; i < v.width; i++) {
        const o = (j * v.width + i) * 4 + 3; if (!d[o]) continue; const X = i / D, Y = j / D;
        const f = fbm(X / 46 + semente, Y / 46 + 5), risco = noise(X / 1.7 + semente * 3, Y / 26 + 9), t = suave(1 - some, 1, Y / h + (f - 0.5) * 0.3 * (some ? 1 : 0));
        let A = opaco * (1 - seco * 0.55 * f - seco * 0.35 * risco); if (some) A *= (1 - t) * (risco < t * 0.9 ? 0.35 : 1); d[o] *= clamp(A);
      }
      m.putImageData(im, 0, 0); g.drawImage(v, x, y, v.width / D, v.height / D);
    };

    // cerdas que descem de um contorno e secam: é o que dá volume a pedra, telhado, copa, pano
    T.hachura = (P, { comprimento, abre = 0, passo = 1.8, w = 3.2, falha = 0, semente = 31, reto = false } = {}) => {
      const p = reto ? P : curva(P, 40), r = rng(semente); let falta = 0, total = 0, s = 0;
      for (let i = 1; i < p.length; i++) total += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      for (let i = 1; i < p.length; i++) {
        const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s += l; falta -= l; if (falta > 0) continue; falta = passo; if (r() < falha) continue;
        const t = s / total, [x, y] = p[i], nat = 0.35 + 0.75 * Math.pow(noise(s / 24 + semente, 7), 1.2), L = (typeof comprimento === "function" ? comprimento(t, x, y) : comprimento) * nat, dx = L * (typeof abre === "function" ? abre(t, x, y) : abre), lit = noise(s / 38 + semente, 2);
        if (L < 4) continue; brush(g, bezier([x, y], [x + dx * 0.2, y + L * 0.35], [x + dx * 0.55, y + L * 0.7], [x + dx, y + L]), w, c.tinta, r, { dry: 0.75 + 0.35 * lit, taper: 0.4, alpha: 0.5 + 0.4 * (1 - lit) });
      }
    };

    // pincel largo arrastado para baixo: molhado no alto, grão do papel embaixo, sem contorno.
    // P: borda de cima, da esquerda para a direita. comprimento: número ou função de t (0 a 1)
    T.arrasto = (P, { comprimento, molhado = 0.3, opaco = 1, inclina = 0, semente = 3, cobre = true } = {}) => {
      const p = curva(P, 40), a = p[0][0], b = p[p.length - 1][0], F = typeof comprimento === "function" ? comprimento : () => comprimento;
      let j = 0; const topo = new Float32Array(Math.ceil((b - a) * D) + 1), alc = new Float32Array(topo.length); let y0 = 1e9, y1 = 0;
      for (let i = 0; i < topo.length; i++) {
        const X = a + i / D, t = (X - a) / (b - a); while (j < p.length - 2 && p[j + 1][0] < X) j++;
        const [u, v] = [p[j], p[j + 1]]; topo[i] = u[1] + (v[1] - u[1]) * clamp((X - u[0]) / (v[0] - u[0] || 1)) + (noise((X - a) / 9 + semente, 2) - 0.5) * 9 + (noise((X - a) / 2.5 + semente, 6) - 0.5) * 2.5;
        alc[i] = F(t) * (0.3 + 0.75 * noise((X - a) / 30 + semente, 11) + 0.35 * noise((X - a) / 6 + semente, 13)); y0 = Math.min(y0, topo[i]); y1 = Math.max(y1, topo[i] + alc[i] * 1.1);
      }
      const h = y1 - y0 + 4, [v, k] = camada(b - a, h), im = k.createImageData(v.width, v.height), d = im.data;
      for (let y = 0; y < v.height; y++) for (let x = 0; x < v.width; x++) {
        const X = x / D, Y = y / D + y0, q = (Y - topo[x]) / alc[x]; if (!(q >= 0) || q > 1.1) continue;
        // as laterais recuam e falham, como a beira do pincel
        const ld = Math.min(X, b - a - X) - (2 + 26 * q) * noise(Y / 34 + semente, X < (b - a) / 2 ? 1 : 9), lado = suave(-3, 5, ld + (noise(X / 1.2 + 11, Y / 7) - 0.5) * 9);
        const risco = noise(X / 1.6 + semente * 5, Y / 95 + 3) * 0.55 + noise(X / 6 + semente, Y / 210 + 8) * 0.45, grao = noise(X / 1.1 + 40, Y / 1.3 + 70) * 0.6 + noise(X / 2.4 + 90, Y / 4 + 20) * 0.4;
        const poca = suave(0.40, 0.74, fbm(X / 26 + semente, Y / 58 + semente) * 0.75 + risco * 0.34 + (molhado - q) * 0.95 - 0.06), carga = 1.02 - 0.62 * q + (risco - 0.5) * 1.25;
        const seca = suave(-0.1, 0.16, carga - 0.28 - grao * 0.75), borda = suave(0, 0.012, q), A = Math.max(poca, seca * (0.55 + 0.5 * fbm(X / 34 + semente + 7, Y / 80 + 5) + 0.25 * risco - 0.25 * q)) * (1 - suave(0.8, 1.1, q)) * borda * lado, o = (y * v.width + x) * 4;
        // o papel do corpo cobre o que está atrás e some junto com a tinta
        const f = cobre ? clamp(1 - q * 1.25) * borda * lado : 0, s = clamp(A * opaco), z = s + f * (1 - s); if (!z) continue;
        for (let n = 0; n < 3; n++) d[o + n] = (c.tinta[n] * s + c.papel[n] * f * (1 - s)) / z; d[o + 3] = 255 * z;
      }
      k.putImageData(im, 0, 0); g.save(); g.transform(1, 0, inclina, 1, -inclina * y0, 0); g.drawImage(v, a, y0, v.width / D, v.height / D); g.restore();
    };

    // a serra aprovada. perfil(u), u de -1 a 1, devolve a altura de 0 a 1
    T.serra = ({ cx, base, largura, altura, perfil = (u) => Math.cos((u * Math.PI) / 2), semente = 31, rugoso = 1 }) => {
      const h = largura / 2, e = altura / 357, r = rng(semente), Y = (x) => base - altura * perfil((x - cx) / h) + ((noise((x - cx) / (26 * e) + semente, 5) - 0.5) * 16 + (noise((x - cx) / (7 * e) + semente, 9) - 0.5) * 5) * e * rugoso;
      g.beginPath(); g.moveTo(cx - h, base); for (let x = cx - h; x <= cx + h; x += 1) g.lineTo(x, Y(x) + (14 * e * Math.abs(x - cx)) / h); g.lineTo(cx + h, base); g.closePath();
      const L = g.createLinearGradient(0, base - altura, 0, base); L.addColorStop(0, css(c.papel)); L.addColorStop(0.86, css(c.papel)); L.addColorStop(1, css(c.papel, 0)); g.fillStyle = L; g.fill();
      for (let x = cx - h + 4 * e; x < cx + h; x += 1.8 * e) {
        const y = Y(x), a = base - y, s = (x - cx) / h, lit = noise((x - cx) / (38 * e) + semente, 2), q = a / altura; if (q < 0.3 || r() > (q - 0.3) * 3.2) continue;
        const len = a * (0.3 + 0.62 * Math.pow(noise((x - cx) / (24 * e) + semente, 7), 1.2) * (s < 0 ? 1.15 : 0.85)), dx = s * len * 0.62; if (len < 4) continue;
        brush(g, bezier([x, y], [x + dx * 0.2, y + len * 0.35], [x + dx * 0.55, y + len * 0.7], [x + dx, y + len]), 3.2 * e, c.tinta, r, { dry: 0.75 + 0.35 * lit, taper: 0.4, alpha: 0.5 + 0.4 * (1 - lit) });
      }
      for (const d of [-1, 1]) for (const o of [0, 2]) brush(g, Array.from({ length: 70 }, (_, i) => { const x = cx + (d * h * 0.8 * i) / 69; return [x, Y(x) + o * e]; }), 4 * e, c.tinta, r, { dry: 0.75, taper: 0.6 });
      return { Y, topo: Y(cx) };
    };

    // chão em ondulações. planos do fundo para a frente; entre(n, Y, x0, x1) desenha em cima do plano n antes de a camada seguinte cobrir
    const PLANOS = [
      { y: 8, inclina: -5, onda: 9, passo: 150, de: 0.3, ate: 1, w: 1.7, opaco: 0.5, aguada: 0.07, semente: 4 },
      { y: 26, inclina: 7, onda: 13, passo: 190, de: 0.12, ate: 0.93, w: 2.6, opaco: 0.75, aguada: 0.1, semente: 15 },
      { y: 56, inclina: -9, onda: 17, passo: 250, de: 0, ate: 0.86, w: 4.6, opaco: 0.95, aguada: 0.13, semente: 33 },
      { y: 92, inclina: 10, onda: 15, passo: 230, de: 0.2, ate: 1, w: 6.2, opaco: 1, aguada: 0, semente: 71 },
    ];
    T.PLANOS = PLANOS;
    T.chao = ({ x0, x1, y, escala: k = 1, planos = PLANOS, semente = 58, entre }) => {
      const r = rng(semente), wd = x1 - x0;
      planos.forEach((p, n) => {
        const s = p.semente, Y = (x) => y + k * (p.y + p.inclina * ((x - x0) / wd - 0.5) * 2 + (noise((x - x0) / (p.passo * k) + s, s) - 0.5) * 2 * p.onda + (noise((x - x0) / (17 * k) + s, s + 3) - 0.5) * 2.4), a = x0 + wd * p.de, b = x0 + wd * p.ate;
        if (p.aguada) {
          const [v, m] = camada(W, H), F = g.createLinearGradient(a, 0, b, 0); F.addColorStop(0, css(c.papel, 0)); F.addColorStop(0.12, css(c.papel)); F.addColorStop(0.88, css(c.papel)); F.addColorStop(1, css(c.papel, 0));
          g.beginPath(); g.moveTo(a, Y(a)); for (let x = a; x <= b; x += 1) g.lineTo(x, Y(x)); g.lineTo(b, Y(b) + 26 * k); g.lineTo(a, Y(a) + 26 * k); g.closePath(); g.fillStyle = F; g.fill();
          const d = (16 + 16 * n) * k; for (let x = a; x < b; x += 1 / D) { const q = (x - a) / (b - a), A = p.aguada * suave(0, 0.3, q) * (1 - suave(0.65, 1, q)) * (0.45 + 1.1 * noise((x - x0) / (60 * k) + s, s + 8)), t = Y(x), L = m.createLinearGradient(0, t, 0, t + d); L.addColorStop(0, css(c.tinta, A)); L.addColorStop(1, css(c.tinta, 0)); m.fillStyle = L; m.fillRect(x, t, 1 / D, d); }
          g.drawImage(v, 0, 0, W, H);
        }
        let x = a; while (x < b - wd * 0.09) {
          const z = Math.min(b, x + wd * (0.16 + 0.3 * r())), w = p.w * k * (0.65 + 0.6 * r()), o = { alpha: p.opaco * (0.75 + 0.25 * r()), dry: 0.45 + 0.4 * r(), taper: 0.95 }, m = x + (z - x) * (0.3 + 0.4 * r());
          for (const f of [x, z]) brush(g, Array.from({ length: 50 }, (_, i) => { const X = m + ((f - m) * i) / 49; return [X, Y(X)]; }), w, c.tinta, r, o);
          x = z + wd * (r() < 0.35 ? 0.02 + 0.05 * r() : -0.03);
        }
        if (entre) entre(n, Y, a, b);
      });
    };

    // reflexo na água: traços horizontais que se abrem e falham para baixo. largura(t) em unidades de cena
    T.reflexo = ({ x, y, altura, largura, w = 4, n = 26, semente = 12 }) => {
      const r = rng(semente); for (let i = 0; i < n; i++) { const t = i / (n - 1), l = (typeof largura === "function" ? largura(t) : largura * (1 - 0.6 * t)) * (0.6 + 0.6 * r()), j = (noise(i * 0.9 + semente, 3) - 0.5) * l * 0.5 * t, yy = y + altura * Math.pow(t, 1.4); if (i && r() < 0.12) continue; for (const f of [-1, 1]) brush(g, line([x + j, yy], [x + j + (f * l) / 2, yy], 40), w * (0.4 + 0.8 * r()), c.tinta, r, { dry: 0.55 + 0.35 * r(), taper: 0.9, alpha: 0.95 - 0.55 * t }); }
    };

    // silhueta pequena em poucas pinceladas. Unidades: pés em y=0, altura total 100, y cresce para cima.
    // cada pincelada: [[pontos por onde passa], [larguras do começo ao fim]]
    T.figura = (x, y, h, tracos, { espelha = false, cor = c.tinta, opaco = 1 } = {}) => {
      const s = h / 100, [v, k] = camada(W, H); k.translate(x, y); k.scale(espelha ? -s : s, -s); k.fillStyle = css(cor);
      for (const [P, L] of tracos) { const p = P.length > 1 ? curva(P, 40) : P, N = p.length - 1; p.forEach((q, i) => { const z = N ? (i / N) * (L.length - 1) : 0, j = Math.min(L.length - 2, Math.floor(z)), l = L.length > 1 ? L[j] + (L[j + 1] - L[j]) * (z - j) : L[0]; k.beginPath(); k.arc(q[0], q[1], l / 2, 0, 7); k.fill(); }); }
      g.save(); g.globalAlpha = opaco; g.drawImage(v, 0, 0, W, H); g.restore();
    };
    // traço molhado, de ponta redonda: galho e folhagem. pontos em unidades de cena
    const molhado = (P, L, A = 1, sem = 1) => {
      const p = curva(P, 16), N = p.length - 1; g.fillStyle = css(c.tinta, A); const a = [], b = [];
      p.forEach((q, i) => { const u = p[Math.max(0, i - 1)], v = p[Math.min(N, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, z = (i / N) * (L.length - 1), j = Math.min(L.length - 2, Math.floor(z)), l = ((L[j] + (L[j + 1] - L[j]) * (z - j)) / 2) * (0.8 + 0.4 * noise(i / 3 + sem, sem)), nx = (-(v[1] - u[1]) / d) * l, ny = ((v[0] - u[0]) / d) * l; a.push([q[0] + nx, q[1] + ny]); b.push([q[0] - nx, q[1] - ny]); });
      g.beginPath(); g.moveTo(...a[0]); a.forEach((q) => g.lineTo(...q)); g.lineTo(...b[N]); b.reverse().forEach((q) => g.lineTo(...q)); g.closePath(); g.fill(); g.lineJoin = g.lineCap = "round"; g.strokeStyle = g.fillStyle; if (A === 1) { g.lineWidth = Math.min(...L) * 0.5; g.stroke(); }
    };
    // árvore: galhos [pontos, larguras] e copas [x, y, meia largura] em unidades de altura 100, pé em 0
    const arvore = (x, y, h, { galhos, copas, densa = 5, fina = 1, cai = 0, clara = false, espiga = [7, 2], corFlor }, { folhas = 1, nova = 0, flor = 0, espelha = false, semente = 5, colorida = false } = {}) => {
      // colorida: folha em verde discreto e flor no urucum do sol, desbotado
      const verde = colorida && mistura(mistura(c.tinta, c.folha, 0.72), c.papel, c.papel[0] < 128 ? 0.3 : 0.1), rosto = colorida && mistura(c.sol, c.papel, 0.55), fio = colorida && mistura(c.sol, c.papel, 0.3);
      const s = h / 100, e = espelha ? -1 : 1, r = rng(semente), Q = ([a, b]) => [x + a * s * e, y - b * s];
      const folhagem = (frente) => { for (const [cx, cy, l] of copas) for (let i = 0; i < Math.round(densa * folhas); i++) {
        const a = cx + (r() - 0.5) * l * 1.1, b = cy + (r() - 0.5) * 9, w = l * (0.28 + 0.5 * r()), preto = r() * (1 - 0.5 * nova), A = preto > 0.66 ? 0.95 : preto > 0.35 ? 0.5 : 0.2; if (r() < 0.5 === frente) continue;
        molhado([[a - w, b - 0.8 * r()], [a - w * 0.2, b + 1.2 * (r() - 0.3)], [a + w, b - 1.6 * r() - cai * w * (0.4 + r())]].map((q, k) => Q(k ? q : [q[0], q[1] - cai * w * (0.4 + r())])), [0.8, 2 + 2.4 * r(), 1.8 + 1.6 * r(), 0.7].map((v) => v * s * fina), A, i + cx);
      } };
      const pintada = (frente) => { const t = c.tinta; if (verde) c.tinta = verde; try { folhagem(frente); } finally { c.tinta = t; } };
      pintada(false);
      galhos.forEach(([P, L], i) => molhado(P.map(Q), L.map((v) => v * s), 1, i + 2));
      // casca clara: papel por dentro do contorno
      if (clara) { const t = c.tinta; c.tinta = c.papel; try { for (const [P, L] of galhos) { const l = L.map((v) => Math.max(0.05, v - 1.5)); molhado(P.map(Q), l.map((v) => v * s), 0.999, 3); } } finally { c.tinta = t; } }
      const pontas = [];
      // ramos finos em forquilhas: poucos com folha, muitos sem
      const ramo = (a, b, dir, len, w, n) => { if (!n) return; const X = a + Math.cos(dir) * len, Y = b + Math.sin(dir) * len; if (n === 1) pontas.push([X, Y, dir]); const k = (r() - 0.5) * len * 0.35; molhado([[a, b], [(a + X) / 2 + k, (b + Y) / 2 - k * 0.4], [X, Y]].map(Q), [w * s, w * 0.6 * s], 1, n + a); for (const d of [-1, 1]) if (r() < 0.86) ramo(X, Y, dir + d * (0.32 + 0.42 * r()), len * (0.58 + 0.24 * r()), w * 0.62, n - 1); };
      const fundo = folhas < 0.5 ? 4 : 2; for (const [P, L] of galhos) { const f = P[P.length - 1], p = P[P.length - 2], dir = Math.atan2(f[1] - p[1], f[0] - p[0]); ramo(f[0], f[1], dir + 0.25, 13, L[L.length - 1] * 0.95, fundo); ramo(p[0], p[1], dir + (r() < 0.5 ? 0.9 : -0.6), 11, L[L.length - 1] * 0.75, fundo - 1); }
      pintada(true);
      // espigas: escovinha de fios finos sobre papel (flor branca) ou pincelada em corFlor. Sorteio próprio, para não mudar a árvore
      if (flor > 0) { const q = rng(semente + 71), lugares = pontas.concat(copas.flatMap(([a, b, l]) => [0, 1, 2].map(() => [a + (q() - 0.5) * l * 1.6, b + (q() - 0.3) * 9, 1.5])));
        for (const [a, b, dir] of lugares) { if (q() > flor) continue; const len = espiga[0] * (0.7 + 0.6 * q()), w = espiga[1], d = dir * 0.5 + 0.78 + (q() - 0.5) * 0.7, P = [[a, b], [a + Math.cos(d) * len * 0.5 + 0.5, b + Math.sin(d) * len * 0.5], [a + Math.cos(d) * len, b + Math.sin(d) * len]].map(Q), t = c.tinta;
          c.tinta = rosto || corFlor || (c.papel[0] < 128 ? t : c.papel); try { molhado(P, [w * 0.35, w * (corFlor || (!rosto && c.papel[0] < 128) ? 0.95 : 1.7), w * 0.5].map((v) => v * s), corFlor ? 0.55 + 0.4 * q() : 0.999, a); } finally { c.tinta = t; }
          if (!corFlor) { g.save(); g.strokeStyle = css(fio || c.tinta, 0.75); g.lineCap = "round"; g.lineWidth = Math.max(0.5, 0.17 * s); g.beginPath(); for (let k = 0; k < 15; k++) { const z = 0.04 + k * 0.066, m = Math.min(2, Math.max(0, z * 2)), j = Math.min(1, Math.floor(m)), px = P[j][0] + (P[j + 1][0] - P[j][0]) * (m - j), py = P[j][1] + (P[j + 1][1] - P[j][1]) * (m - j), l = w * s * (0.4 + 0.42 * Math.sin(Math.PI * z)) * (0.8 + 0.5 * q()); for (const lado of [-1, 1]) { const D2 = -(espelha ? Math.PI - d : d) + lado * (0.75 + 1.25 * q()); g.moveTo(px, py); g.lineTo(px + Math.cos(D2) * l, py + Math.sin(D2) * l); } } g.stroke(); g.restore(); } } }
    };
    // jurema-preta (Mimosa tenuiflora): tronco inclinado, forquilha baixa, copa aberta em camadas. folhas: 1 com chuva, 0 na seca
    const PRETA = {
      aberta: {
        densa: 9, fina: 0.72,
        galhos: [
          [[[0, -1], [-7, 15], [-15, 27], [-31, 35], [-44, 47]], [5.6, 4.6, 3.8, 2.2, 0.9]], [[[-14, 25], [-16, 38], [-13, 50], [-18, 68]], [3.8, 3, 2.2, 0.8]], [[[-14, 27], [-4, 40], [6, 50], [16, 63], [36, 76]], [2.8, 2.5, 2.2, 1.7, 0.7]],
          [[[1, 2], [-3, 24], [-6, 40], [2, 60]], [2.4, 2, 1.5, 0.7]], [[[-13, 45], [-34, 53], [-60, 50]], [1.8, 1.3, 0.6]], [[[2, 0], [5, 26], [13, 40], [34, 49]], [1.7, 1.4, 1, 0.6]], [[[6, 50], [10, 66], [6, 84]], [1.4, 1, 0.5]],
        ],
        copas: [[-52, 47, 20], [-36, 56, 26], [-56, 60, 14], [-12, 64, 26], [32, 50, 24], [52, 58, 20], [24, 66, 28], [-32, 74, 24], [2, 78, 28], [40, 77, 20], [-12, 88, 20], [16, 90, 16], [-2, 97, 10]],
      },
      // indivíduo de eixo único
      ereta: { densa: 8, fina: 0.72,
        galhos: [[[[0, -1], [2, 22], [-1, 44], [3, 66], [1, 90]], [5, 4.2, 3.2, 2, 0.7]], [[[1, 40], [-10, 52], [-26, 60]], [2, 1.5, 0.6]], [[[0, 48], [12, 58], [28, 68]], [2, 1.5, 0.6]], [[[2, 62], [-8, 74], [-17, 84]], [1.6, 1.1, 0.5]], [[[3, 66], [12, 78], [18, 88]], [1.4, 1, 0.5]]],
        copas: [[-26, 60, 17], [28, 68, 18], [-14, 70, 18], [10, 76, 20], [-18, 84, 17], [18, 88, 16], [0, 94, 16], [2, 102, 9]] },
      // esgalhada desde a base
      touceira: { densa: 8, fina: 0.8,
        galhos: [[[[-2, -1], [-14, 18], [-34, 38], [-52, 60]], [3.8, 3, 2, 0.8]], [[[-1, -1], [-8, 26], [-14, 50], [-24, 78]], [3.8, 3, 2, 0.7]], [[[1, -1], [8, 24], [10, 52], [18, 82]], [3.8, 3, 2, 0.7]], [[[3, -1], [20, 18], [38, 34], [62, 52]], [3.6, 2.8, 1.8, 0.7]], [[[9, 30], [24, 48], [38, 72]], [2.2, 1.6, 0.6]]],
        copas: [[-58, 62, 18], [-40, 72, 22], [-66, 48, 12], [64, 54, 20], [48, 66, 20], [38, 78, 20], [-22, 84, 22], [18, 88, 22], [0, 72, 20], [-4, 96, 14]] },
    };
    const ESTACOES = { seca: { folhas: 0 }, flor: { folhas: 0.2, flor: 0.6 }, "primeira-chuva": { folhas: 0.8, nova: 1 }, chuva: { folhas: 1 } };
    T.jurema = (x, y, h, { forma = "aberta", estacao, ...o } = {}) => arvore(x, y, h, PRETA[forma], { ...ESTACOES[estacao], ...o });
    // jurema-branca (Piptadenia retusa): arvoreta de casca clara, sem folha na seca. A forma da copa não veio de fonte
    T.juremaBranca = (x, y, h, { estacao, ...o } = {}) => arvore(x, y, h, { densa: 7, fina: 1, clara: true,
      galhos: [[[[0, -1], [4, 18], [0, 36], [-12, 54], [-30, 72]], [6.4, 5.6, 4.6, 3, 0.9]], [[[1, 34], [12, 50], [16, 68], [28, 86]], [4.4, 3.6, 2.6, 0.8]], [[[14, 56], [30, 62], [48, 64]], [2.8, 2, 0.7]], [[[-8, 48], [-6, 66], [-2, 84]], [2.8, 2, 0.7]]],
      copas: [[-34, 72, 20], [-48, 62, 13], [50, 66, 18], [30, 78, 20], [-20, 84, 20], [28, 91, 18], [2, 92, 20], [6, 74, 16]],
    }, { ...ESTACOES[estacao], ...o });
    // jurema-rosada (Mimosa verrucosa): arbusto muito ramificado, com grandes espigas rosadas (aqui em urucum diluído: é o acento da cena)
    T.juremaRosada = (x, y, h, { ...o } = {}) => arvore(x, y, h, { densa: 6, fina: 1.1, espiga: [14, 3.6], corFlor: c.sol,
      galhos: [[[[-3, -1], [-22, 20], [-46, 40], [-64, 62]], [3.4, 2.8, 2, 0.9]], [[[-2, -1], [-12, 28], [-20, 56], [-34, 82]], [3.4, 2.8, 2, 0.9]], [[[0, -1], [2, 30], [-2, 60], [4, 90]], [3.4, 2.8, 2, 0.9]], [[[2, -1], [14, 28], [26, 54], [30, 82]], [3.4, 2.8, 2, 0.9]], [[[3, -1], [26, 18], [48, 38], [70, 56]], [3.4, 2.8, 2, 0.9]]],
      copas: [[-64, 62, 20], [-46, 48, 18], [70, 56, 20], [48, 46, 18], [-34, 78, 22], [32, 78, 22], [0, 86, 22], [-14, 62, 18], [16, 60, 18]],
    }, o);
    // umbuzeiro (Spondias tuberosa): tronco curto e retorcido, copa baixa, larga e arredondada
    T.umbuzeiro = (x, y, h, o) => arvore(x, y, h, {
      densa: 15, fina: 1.05, cai: 0.16,
      galhos: [[[[0, -1], [3, 12], [-1, 24], [-14, 36], [-42, 48]], [9, 7.5, 7, 3.6, 1]], [[[0, 20], [8, 33], [26, 44], [56, 50]], [6, 4.6, 3, 1]], [[[1, 24], [3, 40], [-6, 62]], [4.4, 3, 1]], [[[4, 28], [15, 46], [26, 66]], [3, 2.2, 0.8]]],
      copas: [[-72, 38, 14], [-54, 46, 24], [74, 38, 14], [56, 46, 24], [-64, 58, 20], [64, 58, 20], [-34, 60, 28], [36, 60, 28], [0, 66, 30], [-48, 72, 22], [48, 72, 22], [-18, 78, 28], [20, 78, 28], [-26, 88, 20], [26, 88, 20], [0, 94, 24]],
    }, o);
    // espelho d'água: reflete o que já foi desenhado acima de y, em faixas que se desfazem
    T.espelho = ({ y, altura, x0 = 0, x1 = W, forca = 0.6, aperta = 0.8, semente = 2 }) => {
      const v = document.createElement("canvas"); v.width = g.canvas.width; v.height = g.canvas.height; const q2 = v.getContext("2d"); q2.drawImage(g.canvas, 0, 0);
      // tira o papel e deixa só a tinta, senão o reflexo aparece como um retângulo
      const im = q2.getImageData(0, 0, v.width, v.height), d0 = im.data, pp = c.papel;
      for (let i = 0; i < d0.length; i += 4) { let m = 0; for (let k = 0; k < 3; k++) { const z = d0[i + k] - pp[k]; m = Math.max(m, z > 0 ? z / (255 - pp[k]) : -z / pp[k]); } if (m < 0.012) { d0[i + 3] = 0; continue; } for (let k = 0; k < 3; k++) d0[i + k] = pp[k] + (d0[i + k] - pp[k]) / m; d0[i + 3] = 255 * m; }
      q2.putImageData(im, 0, 0); q2.globalCompositeOperation = "destination-in"; const F = q2.createLinearGradient(x0 * D, 0, x1 * D, 0); F.addColorStop(0, "transparent"); F.addColorStop(0.18, "black"); F.addColorStop(0.82, "black"); F.addColorStop(1, "transparent"); q2.fillStyle = F; q2.fillRect(0, 0, v.width, v.height);
      const n = Math.round(altura * D), Y = Math.round(y * D); g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      for (let i = 0; i < n; i++) { const d = i / D, q = i / n, falha = noise(d / 4.5 + semente, 4), A = forca * Math.pow(1 - q, 0.9) * suave(q * 0.62 - 0.05, q * 0.62 + 0.12, falha + 0.12), sy = Y - Math.round((i + 1) / aperta); if (sy < 0) break; if (A <= 0.01) continue; g.globalAlpha = A; const dx = ((noise(d / 3 + semente, 7) - 0.5) * 16 * q + (noise(d / 22, 3) - 0.5) * 10 * q) * D; for (const k of [0, 5]) { g.globalAlpha = A * (k ? 0.45 : 1); g.drawImage(v, x0 * D, Math.max(0, sy - k * D * q), (x1 - x0) * D, 1, x0 * D + dx, Y + i, (x1 - x0) * D, 1); } }
      g.restore();
    };
    T.mandacaru = (x, y, h) => mandacaru(g, x, y, h, { cactus: c.tinta, rib: c.tinta });
    // tufo de capim. Y: altura do chão (número ou função de x)
    T.capim = (x, Y, { escala: k = 1, n = 7, semente = 9 } = {}) => { const r = rng(semente), F = typeof Y === "function" ? Y : () => Y; for (let i = 0; i < n; i++) { const X = x + (i - n / 2) * 3.2 * k + r() * 2, h = (7 + 11 * r()) * k, d = (i - n / 2) * 1.5 * k + (r() - 0.5) * 5 * k; brush(g, bezier([X, F(X) + 1], [X, F(X) - h * 0.4], [X + d * 0.4, F(X) - h * 0.8], [X + d, F(X) - h]), 1.2 * k, c.tinta, r, { taper: 0.95, dry: 0.2 }); } };
    return T;
  }

  const FIGURAS = {
    // olhando para a direita; usar espelha:true para a esquerda
    vaqueiro: [
      [[[-31, 46], [-8, 42], [14, 42], [27, 50]], [15, 19, 17, 18]], [[[24, 50], [32, 62], [36, 74]], [18, 13, 9]], [[[35, 75], [43, 71], [50, 62]], [10, 9, 5]],
      [[[-31, 44], [-28, 24], [-33, 0]], [12, 5, 3]], [[[-24, 42], [-17, 22], [-17, 0]], [10, 5, 3]], [[[22, 44], [22, 22], [19, 0]], [11, 5, 3]], [[[28, 46], [34, 24], [33, 2]], [10, 5, 3]],
      [[[-36, 50], [-44, 41], [-45, 20]], [6, 5, 1.5]], [[[0, 48], [-2, 66], [4, 84]], [15, 15, 8]], [[[-8, 90], [4, 91], [16, 90]], [2.5, 4, 11, 4, 2.5]],
    ],
  };

  function desenhar(canvas, cena, { noite = false, escala = 2, tamanho } = {}) {
    const [W, H] = tamanho || cena.tamanho, c = noite ? CORES.noite : CORES.dia; canvas.width = Math.round(W * escala); canvas.height = Math.round(H * escala);
    const g = canvas.getContext("2d"); g.scale(escala, escala); g.fillStyle = css(c.papel); g.fillRect(0, 0, W, H); cena.desenhar(criar(g, W, H, c, escala), W, H);
  }
  return { desenhar, FIGURAS, CORES };
})();
