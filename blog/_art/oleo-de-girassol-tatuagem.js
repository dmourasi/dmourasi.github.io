// O girassol em tinta, como desenho de tatuagem, e a gota de óleo. Acento: a gota.
cena(function (T) {
  const cx = 420, cy = 238, r = T.rng(9);
  T.pincel([[426, 330], [446, 430], [438, 520], [452, 622]], 13, { seco: 0.35, afina: 0.1, semente: 8 });
  const folha = (P, v, s) => { T.papel(P); T.mancha(P, { seco: 0.75, semente: s }); T.pincel(v, 2.4, { cor: T.c.papel, seco: 0.3, semente: s }); };
  folha([[444, 520], [372, 506], [304, 448], [276, 388], [352, 404], [418, 452]], [[438, 512], [366, 462], [292, 402]], 4);
  folha([[444, 566], [486, 498], [558, 460], [628, 458], [596, 520], [520, 562]], [[450, 560], [524, 512], [612, 468]], 9);
  const petala = (a, L, w, s) => { const q = (d, n) => [cx + Math.cos(a) * d - Math.sin(a) * n, cy + Math.sin(a) * d * 0.96 + Math.cos(a) * n], P = [q(58, -w * 0.5), q(L * 0.62, -w), q(L * 0.88, -w * 0.5), q(L, 0), q(L * 0.88, w * 0.5), q(L * 0.62, w), q(58, w * 0.5)]; T.papel(P); T.pincel([...P, P[0]], 3.4, { seco: 0.4, afina: 0.3, semente: s }); for (const n of [-0.5, 0, 0.45]) T.pincel([q(64, w * n * 0.8), q(L * (0.6 + 0.2 * r()), w * n)], 2.8, { seco: 0.6, semente: s + n * 4 }); };
  for (let i = 0; i < 15; i++) petala((i / 15) * 6.283 + 0.2, 176 + 12 * r(), 23, i + 2);
  for (let i = 0; i < 15; i++) petala((i / 15) * 6.283, 160 + 14 * r(), 25, i + 31);
  const miolo = (R) => Array.from({ length: 14 }, (_, i) => [cx + R * Math.cos(i / 2.2282), cy + R * Math.sin(i / 2.2282)]);
  T.papel(miolo(74)); T.mancha(miolo(74), { seco: 0.35 });
  // sementes em espiral
  for (let i = 3; i < 130; i++) { const a = i * 2.39996, d = 6.1 * Math.sqrt(i); T.g.fillStyle = `rgb(${T.c.papel.join(" ")} / .75)`; T.g.beginPath(); T.g.arc(cx + d * Math.cos(a), cy + d * Math.sin(a), 1.7, 0, 7); T.g.fill(); }
  const gx = 640, gy = 372; T.mancha([[gx, gy - 46], [gx + 13, gy - 18], [gx + 24, gy + 8], [gx + 14, gy + 30], [gx, gy + 35], [gx - 14, gy + 30], [gx - 24, gy + 8], [gx - 13, gy - 18]], { cor: T.c.sol, seco: 0.2 });
  T.pincel([[gx - 12, gy + 8], [gx - 9, gy + 19], [gx - 1, gy + 25]], 3.4, { cor: T.c.papel, seco: 0.1 });
  T.pincel([[220, 632], [420, 624], [580, 630], [720, 622]], 5, { duplo: true, seco: 0.7, semente: 21 });
});
