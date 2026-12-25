// Página não encontrada: o vaqueiro segue um rastro de gado que para antes do horizonte. O acento é o gibão.
cena(function (T, W) {
  const V = Tinta.FIGURAS.vaqueiro, x = 138, h = 112, longe = 88;
  T.chao({ x0: 360, x1: W - 20, y: longe - 12, escala: 0.8, planos: [T.PLANOS[0]] });
  T.chao({ x0: 24, x1: 420, y: 334, escala: 1, planos: [{ ...T.PLANOS[2], de: 0, ate: 0.92 }], entre(n, Y) {
    T.figura(x, Y(x) + 2, h, V.slice(0, 8)); T.figura(x, Y(x) + 2, h, [V[8]], { cor: T.c.sol }); T.figura(x, Y(x) + 2, h, [V[9]]);
  } });
  // casco fendido: duas metades com a ponta para a frente, ora à esquerda, ora à direita do caminho.
  // O tamanho e o passo diminuem com a distância até o horizonte; a tinta clareia até o rastro sumir
  const casco = [[-13, 3], [-11, 9], [-2, 11.5], [9, 8], [17, 2], [8, 1.6], [-4, 1.8]];
  const p = T.curva([[232, 418], [370, 432], [505, 416], [610, 366], [655, 302], [700, 246], [768, 210]], 80), N = p.length - 1;
  let falta = 0, i = 0;
  for (let j = 0; j < N; j++) {
    const [a, b] = p[j], [u, v] = p[j + 1], d = Math.hypot(u - a, v - b), k = (1.12 * (b - longe)) / 340; falta -= d; if (falta > 0) continue; falta = 52 * k;
    const c = (u - a) / d, s = (v - b) / d, lado = i % 2 ? 12 : -12, t = j / N, ponto = (e, q) => [a + k * (e * c - q * s), b + k * (e * s + q * c) * 0.62];
    for (const m of [-1, 1]) T.mancha(casco.map(([e, q]) => ponto(e, lado + m * q)), { opaco: 1 - 0.7 * t * t, seco: 0.45, semente: 3 + i * 2 + m }); i++;
  }
});
