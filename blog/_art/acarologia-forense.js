// O ácaro só aparece pela lupa; a olho nu é um ponto. Acento: o ponto.
cena(function (T) {
  const cx = 410, cy = 282, R = 186, em = (a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], g = T.g;
  T.pincel([em(0.8, R + 12), em(0.8, R + 100), em(0.8, R + 236)], 30, { seco: 0.3, afina: 0, semente: 4 }); T.pincel([em(0.8, R), em(0.8, R + 24)], 13, { seco: 0.1, afina: 0 });
  // aro em dois gestos: sombra embaixo, luz no alto
  const arco = (a, b, w, o) => T.pincel(Array.from({ length: 16 }, (_, i) => em(a + ((b - a) * i) / 15, R)), w, o);
  arco(-0.5, 3.0, 16, { duplo: true, seco: 0.45, afina: 0.6 }); arco(2.8, 6.0, 7, { duplo: true, seco: 0.6, afina: 0.5, semente: 3 });
  // ácaro: corpo oval em duas partes, quatro pares de pernas, cerdas longas
  const k = 1.12, P = (x, y) => [cx + k * x, cy + 14 + k * y];
  for (const s of [-1, 1]) {
    [[[20, -48], [56, -92], [50, -126]], [[34, -30], [88, -52], [112, -84]], [[42, 14], [98, 22], [124, 58]], [[32, 42], [76, 74], [84, 112]]].forEach((L, i) => T.pincel(L.map(([x, y]) => P(s * x, y)), 11, { seco: 0.25, afina: 0.72, semente: i + 5 }));
    [[[22, 60], [40, 96], [36, 126]], [[8, 64], [14, 104], [8, 134]], [[46, -4], [84, -12], [106, -6]]].forEach((L, i) => T.pincel(L.map(([x, y]) => P(s * x, y)), 1.8, { seco: 0.1, semente: i }));
    T.pincel([P(s * 6, -58), P(s * 9, -76), P(s * 4, -86)], 9, { seco: 0.2, afina: 0.6 });
  }
  const corpo = [P(0, -66), P(30, -52), P(46, -16), P(48, 24), P(28, 58), P(0, 68), P(-28, 58), P(-48, 24), P(-46, -16), P(-30, -52)];
  T.papel(corpo); T.mancha(corpo, { seco: 0.75, semente: 6 }); T.pincel([P(-40, -20), P(0, -12), P(40, -20)], 3.4, { cor: T.c.papel, duplo: true, seco: 0.3 });
  // superfície, com os pontos
  T.pincel([[110, 604], [330, 596], [560, 604], [800, 594]], 5, { duplo: true, seco: 0.7, semente: 21 });
  for (const [x, c, r] of [[214, T.c.tinta, 2.6], [262, T.c.tinta, 2.2], [306, T.c.sol, 6]]) { g.fillStyle = `rgb(${c.join(" ")})`; g.beginPath(); g.ellipse(x, 594 - r, r * 1.2, r, 0, 0, 7); g.fill(); }
});
