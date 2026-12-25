// O bloco esconde, mas guarda a marca: uma digital no concreto. Acento: a digital.
cena(function (T) {
  const f = [[250, 262], [585, 246], [590, 560], [256, 572]], lado = [[585, 246], [690, 204], [694, 500], [590, 560]], topo = [[250, 262], [362, 214], [690, 204], [585, 246]];
  T.papel(f, { reto: true }); T.papel(topo, { reto: true });
  T.mancha(lado, { reto: true, seco: 0.75, some: 0.45, semente: 4 });
  T.hachura([[252, 262], [420, 255], [585, 247]], { comprimento: (t) => 60 + 150 * Math.pow(Math.abs(t - 0.45) * 2, 1.6), passo: 2.2, falha: 0.15 });
  T.pincel([[244, 263], [420, 255], [592, 246]], 11, { duplo: true, seco: 0.4, afina: 0.35 });
  T.pincel([[250, 262], [362, 214]], 4, { seco: 0.7 }); T.pincel([[360, 214], [520, 210], [692, 203]], 5, { seco: 0.6, semente: 3 }); T.pincel([[585, 246], [692, 203]], 5, { semente: 5 });
  T.pincel([[250, 262], [253, 420], [256, 574]], 8, { seco: 0.5, afina: 0.5, semente: 6 }); T.pincel([[586, 246], [588, 400], [590, 562]], 9, { seco: 0.5, afina: 0.4, semente: 8 });
  // rachadura que desce da quina
  T.pincel([[512, 250], [500, 300], [524, 342], [508, 394], [528, 440]], 4.5, { reto: true, seco: 0.2, semente: 9 }); T.pincel([[524, 342], [544, 360], [550, 384]], 3, { semente: 2 });
  // digital: cristas em arcos que falham
  const r = T.rng(12), cx = 400, cy = 432;
  for (let i = 0; i < 9; i++) { const rx = 5 + i * 7.6, ry = 9 + i * 9.6, n = 3, giro = -0.16;
    for (let k = 0; k < n; k++) { const a0 = i * 2.3 + k * 2.094 + r() * 0.35, a1 = a0 + 1.72 + r() * 0.36; if (i > 6 && Math.sin((a0 + a1) / 2) > 0.75) continue;
      T.pincel(Array.from({ length: 12 }, (_, j) => { const a = a0 + ((a1 - a0) * j) / 11, x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(giro) - y * Math.sin(giro), cy + x * Math.sin(giro) + y * Math.cos(giro)]; }), 4.4, { cor: T.c.sol, duplo: true, afina: 0.35, seco: 0.3, semente: i * 3 + k }); } }
  T.pincel([[130, 588], [360, 578], [600, 570], [800, 562]], 5.5, { duplo: true, seco: 0.7, semente: 21 }); T.capim(748, 566, { escala: 1.1 });
});
