// Referências na margem (tela larga): não se sobrepõem nem passam por cima do rodapé.
// O Quarto só recalcula quando a página muda de altura; aqui o cálculo também roda depois das fontes e imagens.
(() => {
  const main = document.querySelector("main.content"), footer = document.querySelector("footer");
  if (!main || !footer || !main.querySelector(".margin-notes")) return;
  const GAP = 12, FOOT = 48;
  let queued = 0, width = 0;
  function layout() {
    queued = 0;
    const y = (el) => el.getBoundingClientRect();
    main.style.paddingBottom = "";
    let last = -Infinity;
    for (const el of main.querySelectorAll(".column-margin.column-container > *, .margin-caption, .aside")) {
      if (!el.offsetParent) continue;
      el.style.marginTop = "";
      const over = last - y(el).top;
      if (over > 0) el.style.marginTop = parseFloat(getComputedStyle(el).marginTop) + over + "px";
      last = y(el).bottom + GAP;
    }
    const extra = last - GAP + FOOT - y(footer).top;
    if (extra > 0) main.style.paddingBottom = parseFloat(getComputedStyle(main).paddingBottom) + extra + "px";
  }
  // e não requestAnimationFrame, que para em aba de segundo plano
  const run = () => { queued ||= setTimeout(layout); };
  addEventListener("load", run);
  document.fonts?.ready.then(run);
  main.addEventListener("load", run, true);
  main.addEventListener("toggle", run, true);
  addEventListener("resize", () => { if (innerWidth !== width) { width = innerWidth; run(); } });
  run();
})();
