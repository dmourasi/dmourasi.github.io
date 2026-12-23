<%
// O primeiro post abre a página, sob a faixa da serra em tinta; os demais vêm em grade e a jurema do mês fica no chão do rodapé.
// `ink: true` mostra a imagem principal do post (ink.webp, feita por _art/render.mjs). Nos posts de teste, `art` no cabeçalho do post escolhe a ilustração de assets/home-art.js. Sem `art` ou sem JavaScript, entra a prancha.
const dir = (item) => item.path.replace(/\\/g, "/").replace(/^\//, "").replace(/[^/]*$/, "");
// Cada texto sai em português e em inglês; styles/base.scss mostra um deles e assets/lang.js troca. Sem JavaScript, português.
const t = (pt, en) => pt === en ? pt : `<span class="tr" lang="pt">${pt}</span><span class="tr" lang="en">${en}</span>`;
const title = (item) => t(item.title, item["title-en"] || item.title);
const summary = (item) => t(item.description, item["description-en"] || item.description);
const sorted = (item, name) => { const m = String(metadataAttrs(item)).match(new RegExp("data-listing-" + name + "-sort=\\D*([0-9]+)")); return m && +m[1]; };
const MONTHS = { pt: "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" "), en: "January February March April May June July August September October November December".split(" ") };
const day = (item, l) => { const ms = sorted(item, "date"); if (!ms) return item.date; const d = new Date(ms), m = MONTHS[l][d.getMonth()]; return l === "pt" ? `${d.getDate()} de ${m} de ${d.getFullYear()}` : `${m} ${d.getDate()}, ${d.getFullYear()}`; };
// com `translation`, o título em inglês leva à versão em inglês (en.html) ou, se for um endereço completo, ao original
const away = (item) => /^https?:/.test(item.translation || "");
const link = (item) => item.translation ? `<a class="tr" lang="pt" href="${item.path}">${item.title}</a><a class="tr" lang="en" href="${away(item) ? "" : dir(item)}${item.translation}">${item["title-en"]}</a>` : `<a href="${item.path}">${title(item)}</a>`;
const when = (item) => { const pt = !!item["title-en"], min = sorted(item, "reading-time"); return t([day(item, "pt"), min && min + " min de leitura", !pt && "em inglês"].filter(Boolean).join(", "), [day(item, "en"), min && min + " min read", away(item) ? "in PLOS Biology" : pt && !item.translation && "in Portuguese"].filter(Boolean).join(", ")); };
// imagem principal, em dia e noite, com a descrição no idioma escolhido
const ink = (item, lazy) => [["pt", item["image-alt"]], ["en", item["image-alt-en"]]].flatMap(([l, alt]) => [["light", "ink"], ["dark", "ink-dark"]].map(([mode, file]) => `<img class="tr ink only-${mode}" lang="${l}" src="${dir(item)}${file}.webp" width="1200" height="900" alt="${alt}"${lazy ? ' loading="lazy"' : ""}>`)).join("");
const [lead, ...rest] = items;
%>

```{=html}
<header class="opening home-lead has-art">
  <div class="art" data-art="mountain" role="img" aria-label="Desenho em tinta de uma serra na névoa, com um sol alaranjado atrás, um mandacaru e um pequeno vaqueiro a cavalo." data-label-en="Ink drawing of a mountain in the mist with an orange sun behind it, a mandacaru cactus and a small rider on horseback."></div>
  <div class="wrap lead-text<% if (lead.ink) { %> with-figure<% } %>">
    <h1 class="blog-name"><%= t("Notas de trabalho sobre estatística, biologia e meio ambiente", "Working notes on statistics, biology and the environment") %></h1>
    <% if (lead.ink) { %><div class="lead-figure"><%= ink(lead) %></div><% } %>
    <h2 class="no-anchor display"><%= link(lead) %></h2>
    <div class="lead-more">
      <p class="summary"><%= summary(lead) %></p>
      <p class="when"><%= when(lead) %></p>
      <p class="art-now"></p>
    </div>
  </div>
  <% if (lead.art) { %><img class="art-still" src="<%- dir(lead) %>card.png" alt="<%- lead["image-alt"] %>"><% } %>
</header>
<section class="earlier">
<h2 class="no-anchor earlier-title"><%= t("Posts anteriores", "Earlier posts") %></h2>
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
