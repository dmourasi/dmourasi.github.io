// O verme e o rastro ondulado que ele deixa: corpo mais largo no meio, cauda fina e a fileira de ovos.
// Alguns ovos já ficaram pelo caminho. Acento: os ovos. Sem sol, que já está na serra e na jurema.
cena(function (T) {
  const g = T.g, cor = (c, a = 1) => `rgb(${c.join(" ")} / ${a})`;
  // um só caminho: a cabeça vai à frente (alto, à direita) e o rastro fica para trás
  const onda = (s) => { const x = 52 + 780 * s, y = 470 - 235 * s, n = Math.sin(s * 15.5 + 3.1) * (36 + 30 * Math.sin(Math.PI * s)); return [x + n * 0.28, y + n * 0.96]; };
  const trecho = (a, b, n = 160) => Array.from({ length: n + 1 }, (_, i) => onda(a + ((b - a) * i) / n));
  // rastro: dois fios secos que somem para trás
  for (const [d, w, o, s] of [[-7, 2.4, 0.5, 4], [7, 1.8, 0.34, 9]]) T.pincel(trecho(0.0, 0.35, 40).reverse().map(([x, y]) => [x + d * 0.4, y + d]), w, { seco: 0.75, afina: 0.85, opaco: o, semente: s });
  // corpo, da cauda (t=0) à cabeça (t=1)
  // pontos a passos iguais ao longo da curva, para os ovos ficarem com o mesmo espaço
  const bruto = trecho(0.27, 0.985, 900), soma = [0], N = 240, a = [], b = [];
  for (let i = 1; i < bruto.length; i++) soma.push(soma[i - 1] + Math.hypot(bruto[i][0] - bruto[i - 1][0], bruto[i][1] - bruto[i - 1][1]));
  const p = Array.from({ length: N + 1 }, (_, i) => bruto[Math.max(0, soma.findIndex((v) => v >= (soma[900] * i) / N - 1e-6))]);
  const L = (t) => 25 * Math.pow(Math.min(1, t / 0.5), 0.8) * (t > 0.6 ? 1 - 0.56 * Math.pow((t - 0.6) / 0.4, 1.6) : 1) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (t - 0.975) / 0.025), 2)));
  const em = (t, d = 0) => { const i = Math.round(t * N), q = p[i], u = p[Math.max(0, i - 1)], v = p[Math.min(N, i + 1)], k = Math.hypot(v[0] - u[0], v[1] - u[1]); return [q[0] - ((v[1] - u[1]) / k) * d, q[1] + ((v[0] - u[0]) / k) * d, Math.atan2(v[1] - u[1], v[0] - u[0])]; };
  for (let i = 0; i <= N; i++) { const t = i / N, l = L(t); a.push(em(t, l).slice(0, 2)); b.push(em(t, -l).slice(0, 2)); }
  const corpo = [...a, ...b.reverse()];
  T.papel(corpo, { reto: true }); T.mancha(corpo, { reto: true, seco: 0.8, opaco: 0.82 });
  // volume: o lado de baixo carregado de tinta, o de cima só com o contorno
  const lado = (k, w, o) => T.pincel(Array.from({ length: 40 }, (_, i) => { const t = 0.03 + (0.94 * i) / 39; return em(t, k * L(t)).slice(0, 2); }), w, { duplo: true, afina: 0.9, ...o });
  lado(0.62, 12, { seco: 0.55, semente: 3 }); lado(0.93, 4, { seco: 0.3, semente: 6 }); lado(-0.97, 3, { seco: 0.5, semente: 8 });
  // luz de um lado do corpo, faringe e intestino em papel
  const papel = (A, B, d, w, o) => T.pincel(Array.from({ length: 14 }, (_, i) => em(A + ((B - A) * i) / 13, d).slice(0, 2)), w, { cor: T.c.papel, seco: 0.35, ...o });
  papel(0.975, 0.86, 0, 2.6, { afina: 0.1 }); papel(0.82, 0.7, -5, 2.6, { duplo: true, opaco: 0.7 }); papel(0.34, 0.1, 0, 2.6, { opaco: 0.7 });
  const ovo = (x, y, z, r, borda) => { g.beginPath(); g.ellipse(x, y, r * 1.5, r, z, 0, 7); g.fillStyle = cor(T.c.sol); g.fill(); if (borda) { g.lineWidth = borda; g.strokeStyle = cor(T.c.papel); g.stroke(); } };
  [0.4, 0.447, 0.494, 0.541, 0.588, 0.635].forEach((t, i) => { const [x, y, z] = em(t, i % 2 ? 1 : -5); ovo(x, y, z + (i % 2 ? 0.3 : -0.2), 9, 2.4); });
  // no caminho: ovos postos
  for (const [t, d, z, k] of [[0.07, 50, 0.9, 8.6], [0.135, 30, -0.3, 9], [0.2, 36, 0.4, 9]]) { const [x, y] = onda(t); ovo(x + d * 0.4, y - d, z, k); }
});
