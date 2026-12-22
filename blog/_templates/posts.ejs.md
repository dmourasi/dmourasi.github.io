<%
// O primeiro post abre a página; os demais vêm em linhas alternadas.
// `art` no cabeçalho do post escolhe a ilustração de assets/home-art.js. Sem `art` ou sem JavaScript, entra a prancha.
const dir = (item) => item.path.replace(/\\/g, "/").replace(/^\//, "").replace(/[^/]*$/, "");
const when = (item) => [item.date, item["reading-time"]].filter(Boolean).join(", ") + " read";
const [lead, ...rest] = items;
%>

```{=html}
<header class="opening home-lead<% if (lead.art) { %> has-art<% } %>">
  <% if (lead.art) { %><div class="art" data-art="<%- lead.art %>" role="img" aria-label="<%- lead["image-alt"] %>"></div><% } %>
  <div class="wrap lead-text">
    <h1 class="blog-name">Working notes on statistics, biology and the environment</h1>
    <h2 class="no-anchor display"><a href="<%- lead.path %>"><%= lead.title %></a></h2>
    <p class="summary"><%= lead.description %></p>
    <p class="when"><%= when(lead) %></p>
  </div>
  <img class="art-still" src="<%- dir(lead) %>card.png" alt="<%- lead["image-alt"] %>">
  <p class="wrap art-now"></p>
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
<script src="assets/home-data.js" defer></script>
<script src="assets/home-art.js" defer></script>
```
