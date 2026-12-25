// O que resta: uma caveira de boi, o capim que volta em volta dela e o sol que desce.
cena(function (T) {
  T.sol(470, 226, 104); T.nevoa({ base: 520, altura: 170, x0: 60, x1: 840, some: [0.35, 0.35], forca: 0.14 });
  const cx = 440, P = (x, y) => [cx + x + (y - 300) * 0.05, y];
  for (const s of [-1, 1]) T.figura(0, 0, 100, [[[[...P(s * 62, 268)], [...P(s * 128, 262)], [...P(s * 186, 214)], [...P(s * 196, 146)], [...P(s * 172, 104)]].map(([x, y]) => [x, -y]), [34, 31, 24, 14, 3]]]);
  const caveira = [P(-70, 250), P(0, 238), P(70, 250), P(84, 300), P(78, 342), P(50, 376), P(42, 440), P(46, 500), P(30, 530), P(0, 536), P(-30, 530), P(-46, 500), P(-42, 440), P(-50, 376), P(-78, 342), P(-84, 300)];
  const noite = T.c.papel[0] < 128, vazio = { seco: 0.1, cor: noite ? T.c.papel : T.c.tinta }; // o osso é claro nos dois modos
  T.papel(caveira); if (noite) T.mancha(caveira, { seco: 0.45 });
  if (!noite) T.hachura([P(-70, 252), P(0, 240), P(70, 252)], { comprimento: (t) => 30 + 90 * Math.pow(Math.abs(t - 0.5) * 2, 2), passo: 2.4, w: 2.6, falha: 0.2 });
  T.hachura([P(78, 342), P(52, 372), P(44, 420)], { comprimento: 90, passo: 2.6, w: 2.6, abre: -0.15 });
  T.pincel([...caveira.slice(0, 9)], 7, { seco: 0.5, afina: 0.3 }); T.pincel([caveira[0], ...caveira.slice(9).reverse()], 4.6, { seco: 0.6, afina: 0.3, semente: 4 });
  for (const s of [-1, 1]) { T.mancha([P(s * 40, 318), P(s * 58, 306), P(s * 74, 322), P(s * 64, 346), P(s * 46, 346)], vazio); T.mancha([P(s * 6, 470), P(s * 20, 462), P(s * 25, 492), P(s * 12, 512), P(s * 5, 500)], vazio); }
  T.pincel([P(0, 262), P(3, 300), P(-2, 350), P(2, 410)], 2.6, { ...vazio, seco: 0.5 });
  T.chao({ x0: 70, x1: 830, y: 500, escala: 0.8, planos: [T.PLANOS[1], T.PLANOS[2], T.PLANOS[3]], entre(n, Y) { if (n === 1) for (const [x, e] of [[356, 2.2], [392, 1.6], [500, 1.9], [540, 2.6]]) T.capim(x, Y, { escala: e, n: 8, semente: x }); if (n === 2) T.capim(690, Y, { escala: 1.1 }); } });
});
