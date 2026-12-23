// Português ou inglês no menu, na página inicial e no rodapé. O idioma inicial é decidido no <head> (_quarto.yml).
// Na página inicial a troca é na hora; em um post, leva à outra versão. Fora da inicial, menu e rodapé seguem o idioma da página.
// Para ver um idioma da inicial sem salvar: ?lang=en
(() => {
  const root = document.documentElement, home = document.body.classList.contains("home");
  const WORDS = [["Publicações", "Publications"], ["E-mail", "Email"], ["Biólogo e Cientista de Dados", "Biologist and Data Scientist"]];
  const other = document.querySelector(".translation a"), inside = other && other.origin === location.origin;
  const save = (l) => { try { localStorage.setItem("lang", l); } catch {} };
  if (!home) root.dataset.ui = /^en/.test(root.lang) ? "en" : "pt";
  if (other) other.lang = other.hreflang = root.dataset.ui === "en" ? "pt" : "en";
  if (inside) other.addEventListener("click", () => save(other.lang));
  const nodes = [];
  for (const area of document.querySelectorAll("#quarto-header .menu-text, .nav-footer")) {
    const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const node = walk.currentNode, pair = WORDS.find((w) => w[1] === node.data.trim()); if (pair) nodes.push([node, pair]); }
  }
  const labels = [...document.querySelectorAll("[data-label-en]")].map((el) => [el, el.getAttribute("aria-label"), el.dataset.labelEn]);
  const theme = document.querySelector("#quarto-header .quarto-color-scheme-toggle"), tools = document.querySelector("#quarto-header .quarto-navbar-tools");
  let group;
  if ((home || inside) && tools) {
    group = Object.assign(document.createElement("div"), { className: "lang-switch" });
    group.setAttribute("role", "group");
    group.innerHTML = '<button type="button" lang="pt" value="pt" title="Português" aria-label="Português">PT</button><button type="button" lang="en" value="en" title="English" aria-label="English">EN</button>';
    group.addEventListener("click", (e) => {
      const to = e.target.value;
      if (!to || to === root.dataset.ui) return;
      save(to);
      if (!home) { location.href = other.href; return; }
      root.dataset.ui = to;
      apply();
      document.dispatchEvent(new Event("ui-lang"));
    });
    tools.prepend(group);
  }
  function apply() {
    const en = root.dataset.ui === "en", k = en ? 1 : 0;
    if (home) root.lang = en ? "en" : "pt-BR";
    for (const [node, pair] of nodes) { node.data = node.data.replace(node.data.trim(), pair[k]); node.parentElement.lang = en ? "en" : "pt"; }
    for (const [el, pt, english] of labels) el.setAttribute("aria-label", en ? english : pt);
    if (theme) theme.title = theme.ariaLabel = en ? "Toggle dark mode" : "Alternar modo escuro";
    if (group) { group.setAttribute("aria-label", en ? "Language" : "Idioma"); for (const b of group.children) b.setAttribute("aria-pressed", b.value === root.dataset.ui); }
  }
  apply();
})();
