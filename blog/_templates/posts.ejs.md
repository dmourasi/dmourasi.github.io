<%
// Primeiro item = destaque (figura interativa, se o post declarar `hero`); os demais, em pranchas.
const dir = (item) => item.path.replace(/\\/g, "/").replace(/^\//, "").replace(/[^/]*$/, "");
const when = (item) => [item.date, item["reading-time"]].filter(Boolean).join(", ") + " read";
const [lead, ...rest] = items;
%>

```{=html}
<header class="opening" <% if (lead.hero) { %>data-figure="<%- lead.hero %>"<% } %>>
  <div class="wrap opening-text">
    <div>
      <h1 class="blog-name">Working notes on statistics, biology and the environment</h1>
      <h2 class="no-anchor display"><a href="<%- lead.path %>"><%= lead.title %></a></h2>
      <p class="summary"><%= lead.description %></p>
      <p class="when"><%= when(lead) %></p>
    </div>
    <div class="field-read"></div>
  </div>
  <div class="field-plot"><img src="<%- dir(lead) %>card.png" alt="<%- lead["image-alt"] %>"></div>
</header>
<div class="wrap plates list">
<% for (const item of rest) { %>
  <article class="plate" <%= metadataAttrs(item) %>>
    <div class="plate-figure"><img class="only-light" src="<%- dir(item) %>plate.png" alt="<%- item["image-alt"] %>" loading="lazy"><img class="only-dark" src="<%- dir(item) %>plate-dark.png" alt="<%- item["image-alt"] %>" loading="lazy"></div>
    <h2 class="no-anchor"><a href="<%- item.path %>"><%= item.title %></a></h2>
    <p class="summary"><%= item.description %></p>
    <p class="when"><%= when(item) %></p>
  </article>
<% } %>
</div>
<% if (lead.hero) { %><script src="assets/<%- lead.hero %>.js" defer></script><% } %>
```
