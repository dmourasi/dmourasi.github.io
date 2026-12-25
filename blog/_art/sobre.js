// Página "Sobre este blog": uma rede vazia à sombra de um umbuzeiro, com a outra ponta num mourão. O acento é o pano.
// A jurema do rodapé tem espinho; o umbuzeiro é que dá sombra.
cena(function (T, W) {
  const chao = (x) => 556 + 5 * Math.sin(x / 190) + 3 * Math.sin(x / 70 + 1);
  const a = [338, 461], b = [790, 410], p = [430, 482], q = [690, 459];
  T.nevoa({ base: 566, altura: 170, x0: 330, x1: W - 20, some: [0.4, 0.25], forca: 0.15 });
  T.umbuzeiro(320, chao(320) + 2, 332, { folhas: 1, semente: 5 });
  T.pincel([[803, chao(803) + 4], [797, 480], [793, 396]], 13, { duplo: true, seco: 0.35, afina: 0.25, semente: 4 });
  // punhos: as cordas saem de um nó só e se abrem até o pano
  for (const [n, u, s] of [[a, p, 1], [b, q, -1]]) for (let i = 0; i < 5; i++) { const f = [u[0] + s * i * 2, u[1] - 5 + i * 6]; T.pincel([n, [(n[0] + f[0]) / 2, (n[1] + f[1]) / 2 + 2], f], 1.5, { duplo: true, seco: 0.15, semente: i }); }
  // pano: a borda da frente é mais rasa que o fundo
  T.mancha([p, [474, 499], [545, 509], [630, 493], q, [684, 482], [640, 520], [556, 537], [478, 525], [440, 503]], { cor: T.c.sol, seco: 0.5 });
  T.pincel([p, [474, 499], [545, 509], [630, 493], q], 3, { duplo: true, seco: 0.4 });
  // varanda: franja curta
  T.hachura([[448, 511], [482, 526], [556, 537], [636, 521], [676, 492]], { comprimento: 13, passo: 4.5, w: 1.4, abre: 0.05 });
  const faixa = (x0, x1, d, w, o) => T.pincel(Array.from({ length: 12 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 11; return [x, chao(x) + d]; }), w, { duplo: true, seco: 0.8, ...o });
  faixa(90, 860, 4, 6); faixa(170, 480, 27, 2.5, { opaco: 0.55, semente: 3 }); faixa(600, 830, 31, 3, { opaco: 0.6, semente: 7 });
  T.capim(135, chao, { n: 7, escala: 0.8 }); T.capim(835, chao, { n: 5, escala: 0.6, semente: 4 });
});
