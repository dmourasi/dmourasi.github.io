// Dupla hélice em que os degraus são inteiros ou partidos, como uns e zeros. Acento: um par de bases.
cena(function (T) {
  const cx = 450, A = 92, y0 = 70, y1 = 590, giro = (y) => ((y - y0) / 262) * Math.PI * 2 + 0.5;
  const X = (y, s) => cx + s * A * Math.sin(giro(y)) + (y - 330) * -0.06;
  const fita = (s, a, b, w, o) => T.pincel(Array.from({ length: 14 }, (_, i) => { const y = a + ((b - a) * i) / 13; return [X(y, s), y]; }), w, { duplo: true, afina: 0.45, seco: 0.35, ...o });
  // trechos de cada fita: atrás fino e claro, na frente grosso
  const trechos = (s, frente) => { let a = null; for (let y = y0; y <= y1 + 2; y += 2) { const f = Math.cos(giro(y)) * s > 0, dentro = f === frente && y <= y1; if (dentro && a === null) a = y; if (!dentro && a !== null) { if (y - a > 14) fita(s, a - 3, y + 3, frente ? 17 : 6, { opaco: frente ? 1 : 0.45, semente: Math.round(a) }); a = null; } } };
  trechos(1, false); trechos(-1, false);
  let n = 0; for (let y = y0 + 16; y < y1; y += 23.5, n++) {
    const a = X(y, -1), b = X(y, 1), L = b - a; if (Math.abs(L) < 44) continue;
    const o = { seco: 0.5, afina: 0.2, semente: n + 3 }, m = L * 0.09;
    if (n === 11) T.pincel([[a + m, y], [b - m, y]], 11, { ...o, seco: 0.15, afina: 0, cor: T.c.sol });
    else if ([1, 4, 5, 8, 12, 14, 17, 19].includes(n)) { T.pincel([[a + m, y], [a + L * 0.4, y]], 4.6, o); T.pincel([[b - m, y], [b - L * 0.4, y]], 4.6, o); }
    else T.pincel([[a + m, y], [b - m, y]], 4.6, o);
  }
  trechos(1, true); trechos(-1, true);
  T.pincel([[190, 625], [400, 618], [560, 623], [740, 616]], 5, { duplo: true, seco: 0.7, semente: 21 });
});
