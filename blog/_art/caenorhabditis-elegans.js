// O verme inteiro em um gesto, com a cauda fina e a fileira de ovos, em volta do sol.
cena(function (T) {
  T.sol(575, 262, 98);
  const p = T.curva([[150, 330], [196, 232], [296, 200], [384, 276], [430, 402], [540, 490], [676, 446], [738, 318], [716, 176]], 30), N = p.length - 1, a = [], b = [];
  const L = (t) => 27 * Math.sqrt(1 - Math.pow(1 - Math.min(1, t / 0.16 + 0.001), 2.6)) * (t > 0.6 ? Math.pow(1 - (t - 0.6) / 0.4, 0.85) : 1);
  p.forEach((q, i) => { const u = p[Math.max(0, i - 1)], v = p[Math.min(N, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]), l = L(i / N), n = [-(v[1] - u[1]) / d, (v[0] - u[0]) / d]; a.push([q[0] + n[0] * l, q[1] + n[1] * l]); b.push([q[0] - n[0] * l, q[1] - n[1] * l]); });
  const corpo = [...a, ...b.reverse()];
  T.papel(corpo, { reto: true }); T.mancha(corpo, { reto: true, seco: 0.55, opaco: 0.95 });
  const em = (t, d) => { const i = Math.round(t * N), q = p[i], v = p[Math.min(N, i + 1)], u = p[Math.max(0, i - 1)], k = Math.hypot(v[0] - u[0], v[1] - u[1]); return [q[0] - ((v[1] - u[1]) / k) * d, q[1] + ((v[0] - u[0]) / k) * d, Math.atan2(v[1] - u[1], v[0] - u[0])]; };
  const papel = (P, w, o) => T.pincel(P, w, { cor: T.c.papel, seco: 0.2, ...o });
  papel([em(0.012, 0), em(0.07, 0), em(0.14, 0)], 3.4, { afina: 0 }); papel([em(0.18, 3), em(0.3, 6), em(0.37, 4)], 3, { duplo: true, opaco: 0.7 }); papel([em(0.6, -2), em(0.7, 0), em(0.8, 0)], 3, { duplo: true, opaco: 0.7 });
  for (const [t, r] of [[0.15, 7]]) { const [x, y] = em(t, 0); T.g.fillStyle = `rgb(${T.c.papel.join(" ")})`; T.g.beginPath(); T.g.arc(x, y, r, 0, 7); T.g.fill(); }
  [0.4, 0.435, 0.47, 0.505, 0.54, 0.575].forEach((t, i) => { const [x, y, z] = em(t, i % 2 ? 4 : -3); T.g.fillStyle = `rgb(${T.c.papel.join(" ")})`; T.g.beginPath(); T.g.ellipse(x, y, 13, 8.5, z + 0.35, 0, 7); T.g.fill(); });
});
