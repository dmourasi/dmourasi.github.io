// A mesma jurema-preta em quatro estados, como um rolo que se lê da esquerda para a direita.
// Estados e folhagem: Azevêdo et al. (2014), Tabela 1. A flor vem na seca, não na chuva.
cena(function (T, W, H) {
  const Y = (x) => H * 0.77 + 9 * Math.sin(x / 210) + 5 * Math.sin(x / 83 + 1), h = 262, r = T.rng(4);
  T.sol(372, 262, 58);
  T.nevoa({ base: 500, altura: 170, x0: 900, x1: 1790, some: [0.4, 0.2], forca: 0.17 });
  // primeira chuva: poucos riscos finos, só acima da terceira árvore
  for (let i = 0; i < 26; i++) { const x = 990 + r() * 330, y = 60 + r() * 130, l = 30 + r() * 50; T.pincel([[x, y], [x - l * 0.22, y + l]], 0.9, { opaco: 0.4, seco: 0, duplo: true, semente: i }); }
  ["seca", "flor", "primeira-chuva", "chuva"].forEach((estacao, i) => { const x = 285 + i * 425; T.jurema(x, Y(x) + 2, h, { estacao, semente: 5, colorida: true }); });
  const faixa = (a, b, d, w, o) => T.pincel(Array.from({ length: 12 }, (_, i) => { const x = a + ((b - a) * i) / 11; return [x, Y(x) + d]; }), w, { duplo: true, seco: 0.8, ...o });
  faixa(50, 1120, 4, 5); faixa(820, 1760, 5, 6, { semente: 3 }); faixa(150, 620, 24, 2.5, { opaco: 0.5 }); faixa(1180, 1700, 26, 3, { opaco: 0.6, semente: 7 });
  // folha caída sob a primeira; capim só depois da chuva
  for (let i = 0; i < 16; i++) { const x = 160 + r() * 260, y = Y(x) + 9 + r() * 16; T.pincel([[x, y], [x + 5 + 5 * r(), y - 1.5 + 3 * r()]], 1.8, { opaco: 0.7, duplo: true, semente: i }); }
  T.capim(1060, Y, { n: 5, escala: 0.7 }); for (const x of [1430, 1640, 1690]) T.capim(x, Y, { n: 9, semente: x });
});
