// A foice do caso chinês do século XIII e as moscas que a denunciam. Acento: uma mosca.
cena(function (T) {
  const lamina = [[318, 452], [262, 372], [252, 270], [318, 168], [440, 112], [580, 128], [690, 214], [596, 178], [470, 172], [372, 222], [326, 306], [338, 390], [362, 436]];
  T.mancha(lamina, { seco: 0.6, semente: 3 });
  T.pincel([[362, 436], [338, 390], [326, 306], [372, 222], [470, 172], [596, 178], [686, 212]], 3, { cor: T.c.papel, seco: 0.6, opaco: 0.6 });
  T.pincel([[334, 440], [372, 514], [424, 600]], 32, { duplo: true, seco: 0.25, afina: 0.18, semente: 5 }); T.pincel([[330, 474], [350, 468], [372, 454]], 4, { cor: T.c.papel, seco: 0.1, afina: 0 });
  mosca(T, 560, 330, 92, 0.5); mosca(T, 690, 402, 62, -0.5); mosca(T, 500, 142, 60, 1.75, T.c.sol);
  T.pincel([[210, 622], [420, 614], [600, 620], [760, 612]], 5, { duplo: true, seco: 0.7, semente: 21 });
});
// mosca vista de cima: cabeça para a direita, comprimento l, girada em a
function mosca(T, x, y, l, a, cor = T.c.tinta) {
  const g = T.g, u = l / 100, t = `rgb(${cor.join(" ")})`, p = `rgb(${T.c.papel.join(" ")})`; g.save(); g.translate(x, y); g.rotate(a); g.scale(u, u); g.lineCap = "round"; g.lineJoin = "round";
  for (const s of [-1, 1]) for (const P of [[[14, 12], [30, 32], [46, 36]], [[2, 14], [2, 40], [-10, 54]], [[-8, 12], [-26, 38], [-50, 44]]]) { g.strokeStyle = t; g.lineWidth = 4; g.beginPath(); g.moveTo(P[0][0], s * P[0][1]); g.lineTo(P[1][0], s * P[1][1]); g.lineWidth = 3.4; g.lineTo(P[2][0], s * P[2][1]); g.stroke(); }
  g.restore();
  const R = (P) => P.map(([m, n]) => [x + u * (m * Math.cos(a) - n * Math.sin(a)), y + u * (m * Math.sin(a) + n * Math.cos(a))]), oval = (cx, cy, rx, ry) => R(Array.from({ length: 10 }, (_, i) => [cx + rx * Math.cos((i / 10) * 6.283), cy + ry * Math.sin((i / 10) * 6.283)]));
  T.mancha(oval(-22, 0, 25, 17), { cor, seco: 0.4 }); T.mancha(oval(9, 0, 18, 16), { cor, seco: 0.2 }); T.mancha(oval(34, 0, 10, 15), { cor, seco: 0.1 });
  for (const s of [-1, 1]) { const asa = R([[8, 9 * s], [-20, 13 * s], [-62, 34 * s], [-66, 46 * s], [-38, 46 * s], [-4, 24 * s]]); g.save(); g.globalAlpha = 0.72; T.papel(asa); g.restore(); T.pincel([...asa, asa[0]], Math.max(1.6, 3.4 * u), { cor, seco: 0.2, afina: 0.2 }); T.pincel(R([[4, 13 * s], [-30, 27 * s], [-60, 41 * s]]), Math.max(1, 1.8 * u), { cor, seco: 0.2 }); }
}
