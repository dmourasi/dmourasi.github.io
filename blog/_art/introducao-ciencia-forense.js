// A testemunha: um olho que viu, com a imagem que já se desfaz. Acento: a íris, em aguada.
cena(function (T) {
  T.g.translate(0, 40);
  const noite = T.c.papel[0] < 128; // a pupila é escura nos dois modos
  const alto = [[196, 372], [270, 286], [380, 232], [490, 232], [600, 290], [690, 362]], baixo = [[690, 362], [600, 424], [480, 456], [360, 446], [262, 408], [196, 372]], cx = 444, cy = 330;
  T.sol(cx, cy, 104);
  T.mancha(Array.from({ length: 12 }, (_, i) => [cx + 44 * Math.cos(i / 1.9099), cy + 44 * Math.sin(i / 1.9099)]), { seco: 0.15, cor: noite ? T.c.papel : T.c.tinta });
  T.g.fillStyle = `rgb(${(noite ? T.c.tinta : T.c.papel).join(" ")})`; T.g.beginPath(); T.g.arc(cx + 17, cy - 19, 10, 0, 7); T.g.fill();
  // a pálpebra corta o alto da íris
  T.papel([...T.curva(alto, 20), [690, 190], [196, 190]], { reto: true });
  T.pincel(alto, 21, { duplo: true, seco: 0.35, afina: 0.75, semente: 4 }); T.pincel(baixo, 5, { duplo: true, seco: 0.85, afina: 0.7, semente: 8 });
  T.pincel([[236, 262], [330, 196], [450, 176], [570, 200], [660, 262]], 5, { duplo: true, seco: 0.75, semente: 5 });
  // sobrancelha em pincel largo
  [-10, 0, 10].forEach((d, i) => T.pincel([[210 + i * 9, 178 + d * 0.3], [330, 112 + d], [470, 96 + d], [610, 126 + d], [706 - i * 7, 182 + d * 0.3]], 13, { duplo: true, seco: 0.7, afina: 0.8, semente: 12 + i * 5 }));
});
