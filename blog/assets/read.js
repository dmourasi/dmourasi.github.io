// Leitura confortável: o botão Aa do menu troca a letra e abre os espaços (styles/base.scss, "leitura confortável").
// A escolha fica guardada no aparelho; o <head> (_quarto.yml) a aplica antes de a página aparecer.
(() => {
  const root = document.documentElement, tools = document.querySelector("#quarto-header .quarto-navbar-tools");
  if (!tools) return;
  const NAME = { pt: "Leitura confortável", en: "Comfortable reading", es: "Lectura cómoda", ja: "読みやすい表示" };
  const button = Object.assign(document.createElement("button"), { type: "button", className: "read-switch", textContent: "Aa" });
  const show = () => { button.title = button.ariaLabel = NAME[root.dataset.ui] || NAME.pt; button.ariaPressed = root.dataset.read === "easy"; };
  button.addEventListener("click", () => {
    // o parágrafo que está no alto da tela continua no mesmo lugar depois da troca
    const at = [...document.querySelectorAll("main :is(p, h2, h3, li, figure)")].find((el) => el.getBoundingClientRect().bottom > 90), top = at && scrollY > 0 && at.getBoundingClientRect().top;
    const easy = root.dataset.read !== "easy";
    if (easy) root.dataset.read = "easy"; else delete root.dataset.read;
    try { if (easy) localStorage.setItem("read", "easy"); else localStorage.removeItem("read"); } catch {}
    show();
    const settle = () => { if (typeof top === "number") scrollBy({ top: at.getBoundingClientRect().top - top, behavior: "instant" }); };
    settle(); document.fonts.ready.then(() => { settle(); dispatchEvent(new Event("resize")); });
  });
  document.addEventListener("ui-lang", show);
  show();
  tools.insertBefore(button, tools.querySelector(".lang-switch")?.nextSibling || tools.firstChild);
})();
