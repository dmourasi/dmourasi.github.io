<%
// O primeiro post abre a página, sob a faixa da serra em tinta; os demais vêm em grade e a jurema do mês fica no chão do rodapé.
// `ink: true` mostra a imagem principal do post (ink.webp, feita por _art/render.mjs). Nos posts de teste, `art` no cabeçalho do post escolhe a ilustração de assets/home-art.js. Sem `art` ou sem JavaScript, entra a prancha.
const dir = (item) => item.path.replace(/\\/g, "/").replace(/^\//, "").replace(/[^/]*$/, "");
// Cada texto sai nas quatro línguas; styles/base.scss mostra uma delas e assets/lang.js troca. Sem JavaScript, português.
const LANGS = ["pt", "en", "es", "ja"];
const each = (f) => LANGS.map((l) => `<span class="tr" lang="${l}">${f(l)}</span>`).join("");
// `title-es` no cabeçalho do post dá o título em espanhol; sem ele, vale o inglês e, sem inglês, o português
const field = (item, name, l) => (l !== "pt" && (item[name + "-" + l] || item[name + "-en"])) || item[name];
const summary = (item) => each((l) => field(item, "description", l));
const sorted = (item, name) => { const m = String(metadataAttrs(item)).match(new RegExp("data-listing-" + name + "-sort=\\D*([0-9]+)")); return m && +m[1]; };
const MONTHS = { pt: "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" "), es: "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" "), en: "January February March April May June July August September October November December".split(" ") };
const day = (item, l) => { const ms = sorted(item, "date"); if (!ms) return item.date; const d = new Date(ms); if (l === "ja") return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; const m = MONTHS[l][d.getMonth()]; return l !== "en" ? `${d.getDate()} de ${m} de ${d.getFullYear()}` : `${m} ${d.getDate()}, ${d.getFullYear()}`; };
// Versão que o título abre em cada língua. Inglês: `translation` (en.html ou, se for um endereço completo, o original em outro site).
// Espanhol e japonês: es.html e ja.html, quando o post tem `title-es` e `title-ja`. Sem a versão, vale a inglesa e depois a de index.qmd.
const away = (item) => /^https?:/.test(item.translation || "");
const target = (item, l) => {
  if (l !== "pt" && l !== "en" && item["title-" + l]) return dir(item) + l + ".html";
  if (l !== "pt" && item.translation) return (away(item) ? "" : dir(item)) + item.translation;
  return item.path;
};
const link = (item) => LANGS.map((l) => `<a class="tr" lang="${l}" href="${target(item, l)}">${field(item, "title", l)}</a>`).join("");
const READ = { pt: (n) => n + " min de leitura", en: (n) => n + " min read", es: (n) => n + " min de lectura", ja: (n) => `約${n}分で読めます` };
const IN = { pt: { en: "em inglês" }, en: { pt: "in Portuguese", away: "in PLOS Biology" }, es: { pt: "en portugués", en: "en inglés", away: "en PLOS Biology" }, ja: { pt: "ポルトガル語", en: "英語", away: "PLOS Biology掲載" } };
// língua do texto que o título abre, quando não é a da página
const opens = (item, l) => { const source = item["title-en"] ? "pt" : "en"; if (item["title-" + l] && l !== "en" || l === source) return l; if (l !== "pt" && item.translation) return away(item) ? "away" : "en"; return source; };
const when = (item) => { const min = sorted(item, "reading-time"); return each((l) => [day(item, l), min && READ[l](min), opens(item, l) !== l && IN[l][opens(item, l)]].filter(Boolean).join(l === "ja" ? "、" : ", ")); };
// imagem principal, em dia e noite, com a descrição no idioma escolhido
const ALTS = (item) => LANGS.slice(1).map((l) => ` data-${l}="${field(item, "image-alt", l)}"`).join("");
const ink = (item, lazy) => [["light", "ink"], ["dark", "ink-dark"]].map(([mode, file]) => `<img class="ink only-${mode}" src="${dir(item)}${file}.webp" width="1200" height="900" alt="${item["image-alt"]}"${ALTS(item)}${lazy ? ' loading="lazy"' : ""}>`).join("");
const BLOG = { pt: "Notas de um biólogo, escritas sem pressa, sobre ciência e tecnologia", en: "A biologist’s unhurried notes on science and technology", es: "Notas de un biólogo, escritas sin prisa, sobre ciencia y tecnología", ja: "ある生物学者が急がずに書く、科学と技術のノート" };
const EARLIER = { pt: "Posts anteriores", en: "Earlier posts", es: "Entradas anteriores", ja: "これまでの記事" };
const [lead, ...rest] = items;
%>

```{=html}
<header class="opening home-lead has-art">
  <div class="art" data-art="mountain" role="img" aria-label="Desenho em tinta de uma serra na névoa, com um sol alaranjado atrás, um mandacaru e um pequeno vaqueiro a cavalo." data-en="Ink drawing of a mountain in the mist with an orange sun behind it, a mandacaru cactus and a small rider on horseback." data-es="Dibujo en tinta de una sierra entre la niebla, con un sol anaranjado detrás, un cactus mandacaru y un pequeño vaquero a caballo." data-ja="霧の中の山を描いた墨絵。背後にオレンジ色の太陽、手前にマンダカル（柱サボテン）と馬に乗った小さなヴァケイロ（牛飼い）。"></div>
  <div class="wrap lead-text<% if (lead.ink) { %> with-figure<% } %>">
    <h1 class="blog-name"><%= each((l) => BLOG[l]) %></h1>
    <% if (lead.ink) { %><div class="lead-figure"><%= ink(lead) %></div><% } %>
    <h2 class="no-anchor display"><%= link(lead) %></h2>
    <div class="lead-more">
      <p class="summary"><%= summary(lead) %></p>
      <p class="when"><%= when(lead) %></p>
    </div>
  </div>
  <% if (lead.art) { %><img class="art-still" src="<%- dir(lead) %>card.png" alt="<%- lead["image-alt"] %>"><% } %>
</header>
<section class="earlier">
<h2 class="no-anchor earlier-title"><%= each((l) => EARLIER[l]) %></h2>
<div class="rows list">
<% for (const item of rest) { %>
  <article class="row-post<% if (item.art) { %> has-art<% } %>" <%= metadataAttrs(item) %>>
    <% if (item.art) { %><div class="row-figure">
      <div class="art" data-art="<%- item.art %>" role="img" aria-label="<%- item["image-alt"] %>"></div>
      <div class="art-still"><img class="only-light" src="<%- dir(item) %>plate.png" alt="<%- item["image-alt"] %>" loading="lazy"><img class="only-dark" src="<%- dir(item) %>plate-dark.png" alt="<%- item["image-alt"] %>" loading="lazy"></div>
    </div><% } %>
    <% if (item.ink) { %><div class="row-figure"><%= ink(item, true) %></div><% } %>
    <div class="row-text">
      <h3 class="no-anchor"><%= link(item) %></h3>
      <p class="summary"><%= summary(item) %></p>
      <% if (item["art-note"]) { %><p class="art-note"><%= item["art-note"] %></p><% } %>
      <p class="when"><%= when(item) %></p>
    </div>
  </article>
<% } %>
</div>
</section>
<script src="assets/home-data.js" defer></script>
```
