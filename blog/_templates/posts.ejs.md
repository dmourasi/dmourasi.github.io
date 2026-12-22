<%
// O primeiro post abre a página, sobre a serra em tinta; os demais vêm em linhas alternadas e a jurema fecha.
// `art` no cabeçalho do post escolhe a ilustração de assets/home-art.js. Sem `art` ou sem JavaScript, entra a prancha.
const dir = (item) => item.path.replace(/\\/g, "/").replace(/^\//, "").replace(/[^/]*$/, "");
const when = (item) => [item.date, item["reading-time"]].filter(Boolean).join(", ") + " read";
const [lead, ...rest] = items;
%>

```{=html}
<header class="opening home-lead has-art">
  <div class="art" data-art="mountain" role="img" aria-label="Ink drawing of a mountain in the mist with an orange sun behind it, a mandacaru cactus and a small rider on horseback."></div>
  <div class="wrap lead-text">
    <h1 class="blog-name">Working notes on statistics, biology and the environment</h1>
    <h2 class="no-anchor display"><a href="<%- lead.path %>"><%= lead.title %></a></h2>
    <p class="summary"><%= lead.description %></p>
    <p class="when"><%= when(lead) %></p>
    <p class="art-now"></p>
  </div>
  <img class="art-still" src="<%- dir(lead) %>card.png" alt="<%- lead["image-alt"] %>">
</header>
<div class="rows list">
<% for (const item of rest) { %>
  <article class="row-post<% if (item.art) { %> has-art<% } %>" <%= metadataAttrs(item) %>>
    <div class="row-figure">
      <% if (item.art) { %><div class="art" data-art="<%- item.art %>" role="img" aria-label="<%- item["image-alt"] %>"></div><% } %>
      <div class="art-still"><img class="only-light" src="<%- dir(item) %>plate.png" alt="<%- item["image-alt"] %>" loading="lazy"><img class="only-dark" src="<%- dir(item) %>plate-dark.png" alt="<%- item["image-alt"] %>" loading="lazy"></div>
    </div>
    <div class="row-text">
      <h2 class="no-anchor"><a href="<%- item.path %>"><%= item.title %></a></h2>
      <p class="summary"><%= item.description %></p>
      <% if (item["art-note"]) { %><p class="art-note"><%= item["art-note"] %></p><% } %>
      <p class="when"><%= when(item) %></p>
    </div>
  </article>
<% } %>
</div>
<figure class="seasons">
  <div class="seasons-half"><div class="art" data-art="jurema-dry" role="img" aria-label="Two ink drawings of the same tree: bare in front of an orange sun, then with a few leaves and many white flower spikes."></div><p><span>Dry season</span><span>In flower</span></p></div>
  <div class="seasons-half"><div class="art" data-art="jurema-wet" role="img" aria-label="The same tree twice more: under rain with pale young leaves, then with a full dark canopy."></div><p><span>First rain</span><span>Full leaf</span></p></div>
  <figcaption>One tree of the Caatinga, the jurema-preta (<i>Mimosa tenuiflora</i>), in four moments of the year. It flowers while still dry, with few leaves left. Drawn after the field notes of <a href="https://www.redalyc.org/articulo.oa?id=119030125017">Azevêdo et al. (2014)</a>.</figcaption>
</figure>
<script src="assets/ink.js" defer></script>
<script src="assets/home-data.js" defer></script>
<script src="assets/home-art.js" defer></script>
```
