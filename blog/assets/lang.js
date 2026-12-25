// Idioma do menu, da página inicial e do rodapé: português, inglês, espanhol ou japonês. O inicial é decidido no <head> (_quarto.yml).
// Na página inicial a troca é na hora; em um post, leva à outra versão. Fora da inicial, menu e rodapé seguem o idioma da página.
// A linha que sugere outro idioma, abaixo do menu, vem de _templates/lang-hint.html.
// Para ver um idioma da inicial sem salvar: ?lang=es
(() => {
  const root = document.documentElement, home = document.body.classList.contains("home");
  const LANGS = { pt: ["PT", "Português"], en: ["EN", "English"], es: ["ES", "Español"], ja: ["日本語", "日本語"] };
  // a chave é o texto que vem no HTML
  const WORDS = {
    Blog: { ja: "ブログ" },
    Publications: { pt: "Publicações", es: "Publicaciones", ja: "論文" },
    "About this blog": { pt: "Sobre este blog", es: "Sobre este blog", ja: "このブログについて" },
    Email: { pt: "E-mail", es: "Correo", ja: "メール" },
    "Biologist and Data Scientist": { pt: "Biólogo e Cientista de Dados", es: "Biólogo y Científico de Datos", ja: "生物学者・データサイエンティスト" },
  };
  const THEME = { pt: "Alternar modo escuro", en: "Toggle dark mode", es: "Cambiar a modo oscuro o claro", ja: "ダークモードの切り替え" };
  const SWITCH = { pt: "Idioma", en: "Language", es: "Idioma", ja: "言語" };
  const save = (l) => { try { localStorage.setItem("lang", l); } catch {} };
  if (!home) root.dataset.ui = LANGS[root.lang.slice(0, 2)] ? root.lang.slice(0, 2) : "pt";

  // versões deste texto no próprio blog (_filters/langs.lua); os links ficam no HTML para quem está sem JavaScript
  const versions = Object.fromEntries([...document.querySelectorAll(".translation a")].filter((a) => a.origin === location.origin).map((a) => [a.lang, a]));
  for (const l in versions) versions[l].addEventListener("click", () => save(l));
  const offered = Object.keys(LANGS).filter((l) => home || l === root.dataset.ui || versions[l]);

  const nodes = [];
  for (const area of document.querySelectorAll("#quarto-header .menu-text, .nav-footer")) {
    const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const node = walk.currentNode, words = WORDS[node.data.trim()]; if (words) nodes.push([node, node.data.trim(), words]); }
  }
  // descrições de imagem da inicial: em português no HTML, nas outras línguas em data-en, data-es e data-ja
  const labels = [...document.querySelectorAll("[data-ja]")].map((el) => { const name = el.tagName === "IMG" ? "alt" : "aria-label"; return [el, name, el.getAttribute(name)]; });
  const theme = document.querySelector("#quarto-header .quarto-color-scheme-toggle"), tools = document.querySelector("#quarto-header .quarto-navbar-tools");

  const go = (to) => {
    if (!LANGS[to] || to === root.dataset.ui) return;
    save(to);
    document.querySelector(".lang-hint")?.remove();
    if (!home) { location.href = versions[to].href; return; }
    root.dataset.ui = to;
    apply();
    document.dispatchEvent(new Event("ui-lang"));
  };
  let group, select;
  if (offered.length > 1 && tools) {
    group = Object.assign(document.createElement("div"), { className: "lang-switch" });
    group.setAttribute("role", "group");
    // tela larga: um botão por idioma; celular: a sigla do idioma atual, que abre a lista do próprio aparelho
    group.innerHTML = offered.map((l) => `<button type="button" lang="${l}" value="${l}" title="${LANGS[l][1]}" aria-label="${LANGS[l][1]}">${LANGS[l][0]}</button>`).join("")
      + `<span class="lang-list"><span aria-hidden="true">${root.dataset.ui.toUpperCase()}</span><select>${offered.map((l) => `<option lang="${l}" value="${l}">${LANGS[l][1]}</option>`).join("")}</select></span>`;
    select = group.querySelector("select");
    group.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") go(e.target.value); });
    select.addEventListener("change", () => go(select.value));
    tools.prepend(group);
  }
  const about = document.querySelector(".nav-footer .about");
  function apply() {
    const l = root.dataset.ui;
    if (about) about.href = about.href.replace(/[^/]*$/, `${l === "pt" ? "index" : l}.html`);
    if (home) root.lang = l === "pt" ? "pt-BR" : l;
    for (const [node, source, words] of nodes) { node.data = node.data.replace(node.data.trim(), words[l] || source); node.parentElement.lang = words[l] || l === "en" ? l : "en"; }
    for (const [el, name, pt] of labels) el.setAttribute(name, el.dataset[l] || pt);
    if (theme) theme.title = theme.ariaLabel = THEME[l];
    if (group) {
      group.setAttribute("aria-label", SWITCH[l]); select.setAttribute("aria-label", SWITCH[l]); select.value = l; select.previousElementSibling.textContent = l.toUpperCase();
      for (const b of group.querySelectorAll("button")) b.setAttribute("aria-pressed", b.value === l);
    }
  }
  apply();

  // sugestão de idioma (_templates/lang-hint.html): na inicial, a troca é na hora
  if (home) document.querySelector(".lang-hint a")?.addEventListener("click", (e) => { e.preventDefault(); go(root.dataset.likely); });
  // ao voltar pelo navegador, a lista do celular mostra de novo o idioma da página
  addEventListener("pageshow", () => { if (select) select.value = root.dataset.ui; });
})();
