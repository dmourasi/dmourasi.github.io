// Compartilhamento da página inicial: a serra do blog. O contorno é a duração do dia em Sapporo, de março a setembro.
const RAD = Math.PI / 180, horas = (lat, dia) => { const d = Math.asin(0.39795 * Math.cos(0.2163108 + 2 * Math.atan(0.9671396 * Math.tan(0.0086 * (dia - 186))))), x = (Math.sin(0.8333 * RAD) + Math.sin(lat * RAD) * Math.sin(d)) / (Math.cos(lat * RAD) * Math.cos(d)); return 24 - (24 / Math.PI) * Math.acos(x); };
cena(function (T, W) {
  const cx = W * 0.56, base = 480, alt = 340, x0 = cx - 423, luz = (u) => Math.max(0, (horas(43.06, 172 + u * 93) - 12) / (horas(43.06, 172) - 12));
  T.sol(cx + 125, base - alt + 25, 88);
  T.nevoa({ base, altura: alt, x0: cx - 326, x1: W, some: [0.38, 0.18] });
  T.serra({ cx, base, largura: 450, altura: alt, perfil: luz });
  T.chao({ x0, x1: W, y: base, entre(n, Y) {
    if (n === 1) T.figura(cx + 78, Y(cx + 78) + 1, 42, Tinta.FIGURAS.vaqueiro, { espelha: true });
    if (n === 2) { T.mandacaru(cx - 300, Y(cx - 300) + 2, 86); T.capim(cx - 283, Y, { escala: 0.8 }); }
    if (n === 3) T.capim(x0 + (W - x0) * 0.8, Y, { escala: 1.05, n: 9 });
  } });
});
