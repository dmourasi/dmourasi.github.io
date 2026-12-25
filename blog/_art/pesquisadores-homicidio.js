// Floresta alta na névoa, alguém agachado que olha o chão, e a vida do solo embaixo. Acento: a bandeirinha do local.
cena(function (T) {
  const Y = (x) => 482 + 7 * Math.sin(x / 120) + 4 * Math.sin(x / 47);
  // tronco inteiro em um gesto, do alto da página ao chão, com galhos secos curtos
  const tronco = (x, w, o, s, galhos = []) => {
    for (const [y, d, l] of galhos) T.pincel([[x + d * w * 0.3, y], [x + d * (w * 0.4 + l * 0.6), y + 6], [x + d * (w * 0.4 + l), y + 20]], w * 0.16, { opaco: o, seco: 0.4, afina: 0.8, semente: s + y });
    T.pincel([[x - 3, -30], [x + 2, 150], [x - 1, 330], [x + 1, Y(x) + 4]], w, { opaco: o, seco: o < 0.5 ? 0.2 : 0.5, afina: -0.18, semente: s });
  };
  tronco(322, 24, 0.13, 5); tronco(392, 15, 0.1, 6); tronco(640, 17, 0.1, 11); tronco(806, 24, 0.13, 14);
  T.nevoa({ base: 490, altura: 210, x0: 240, x1: 880, some: [0.3, 0.2], forca: 0.12 });
  tronco(246, 36, 0.62, 7, [[96, 1, 44], [188, -1, 30]]); tronco(728, 32, 0.55, 9, [[130, -1, 46], [214, 1, 34]]); tronco(118, 66, 1, 3, [[150, 1, 64], [70, -1, 60], [262, 1, 38]]);
  T.papel([[0, 676], ...Array.from({ length: 46 }, (_, i) => [i * 20, Y(i * 20) + 2]), [900, 676]], { reto: true });
  const chao = (a, b, d, w, o) => T.pincel(Array.from({ length: 14 }, (_, i) => { const x = a + ((b - a) * i) / 13; return [x, Y(x) + d]; }), w, { duplo: true, seco: 0.7, ...o });
  chao(30, 520, 0, 6.5); chao(400, 870, 1, 5.6, { semente: 3 });
  T.figura(496, Y(496) + 1, 82, [[[[-26, 44], [-14, 66], [6, 78]], [26, 30, 22]], [[[18, 90], [20, 91]], [21, 21]], [[[8, 74], [26, 56], [44, 30]], [11, 9, 6]], [[[-26, 42], [2, 44], [4, 6]], [20, 17, 9]], [[[-24, 40], [-22, 18], [-30, 4]], [18, 13, 9]], [[[4, 4], [14, 3]], [8, 6]], [[[-32, 4], [-20, 3]], [8, 6]]]);
  T.pincel([[572, Y(572)], [573, Y(572) - 54]], 3, { seco: 0, afina: 0 }); T.mancha([[573, Y(572) - 56], [606, Y(572) - 44], [573, Y(572) - 31]], { reto: true, cor: T.c.sol, seco: 0.1 });
  // solo: nematoides e ácaros, fora de escala, mais claros com a profundidade
  for (const [x, y, a, l] of [[352, 540, 0.3, 30], [440, 566, -0.5, 26], [548, 536, 0.1, 32], [642, 560, 0.6, 28], [398, 606, 0.2, 24], [520, 612, -0.3, 28], [604, 604, 0.4, 20]]) T.pincel(Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * 2 - 1, n = Math.sin(t * 4.2) * l * 0.26; return [x + Math.cos(a) * l * t - Math.sin(a) * n, y + Math.sin(a) * l * t + Math.cos(a) * n]; }), 4, { duplo: true, seco: 0.15, opaco: 1 - (y - 530) / 170, semente: x });
  for (const [x, y, s] of [[402, 528, 6], [482, 540, 7], [596, 566, 6], [694, 540, 5.5], [462, 600, 5], [338, 584, 5]]) { for (const d of [-1, 1]) for (const k of [-0.9, -0.3, 0.3, 0.9]) T.pincel([[x + k * s, y], [x + k * s * 1.7, y + d * s * 1.3], [x + k * s * 2, y + d * s * 2]], 1.4, { seco: 0, afina: 0.3 }); T.mancha([[x - s * 1.4, y], [x, y - s], [x + s * 1.4, y], [x, y + s]], { seco: 0.1 }); }
});
