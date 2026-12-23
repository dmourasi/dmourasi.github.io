// Vista do plano: quanto mais rasante o impacto, mais comprida a mancha; os eixos voltam ao mesmo ponto. Acento: a origem.
cena(function (T) {
  const O = [214, 156], r = T.rng(5);
  // [ângulo, distância, meia largura]; largura/comprimento é o seno do ângulo de impacto, que cai com a distância
  const M = [[0.1, 372, 27], [0.33, 545, 27], [0.45, 268, 30], [0.68, 452, 34], [0.98, 300, 32], [1.18, 412, 24], [0.76, 205, 22], [0.2, 214, 15], [0.52, 640, 15], [1.36, 250, 15]];
  for (const [a, d, w] of M) {
    const seno = 200 / Math.hypot(200, d), l = w / seno, u = [Math.cos(a), Math.sin(a)], s = Math.round(d), at = (m, n = 0) => [O[0] + u[0] * (d + m) - u[1] * n, O[1] + u[1] * (d + m) + u[0] * n];
    T.pincel([[O[0] + u[0] * 52, O[1] + u[1] * 52], at(-l - 8)], 1.6, { seco: 0.8, afina: 0.1, opaco: 0.42, semente: s });
    // a borda de saída é ondulada, com espinhos curtos; a de entrada é lisa
    const p = Array.from({ length: 72 }, (_, i) => { const z = (i / 72) * Math.PI * 2, f = Math.max(0, Math.cos(z)), dente = Math.pow(f, 1.5) * w * 0.3 * (0.35 + Math.max(0, Math.cos(z * 13 + s))) * (0.6 + 0.7 * T.noise(i / 5 + s, 3)); return at(Math.cos(z) * l + dente * 1.7, Math.sin(z) * w * (1 + 0.05 * (T.noise(i / 9 + s, 8) - 0.5))); });
    T.mancha(p, { reto: true, seco: 0.35, semente: s });
    // respingos à frente
    for (let i = 0; i < 3; i++) { const q = at(l + w * (0.75 + 0.55 * i + 0.3 * r()), (r() - 0.5) * w * 0.9), z = w * (0.15 - 0.03 * i); T.g.fillStyle = `rgb(${T.c.tinta.join(" ")})`; T.g.beginPath(); T.g.ellipse(...q, z * 1.5, z, a, 0, 7); T.g.fill(); }
  }
  T.mancha(Array.from({ length: 12 }, (_, i) => [O[0] + 38 * Math.cos(i / 1.9099), O[1] + 38 * Math.sin(i / 1.9099)]), { cor: T.c.sol, seco: 0.3 });
});
