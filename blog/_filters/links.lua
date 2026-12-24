-- Níveis de link do IDENTITY.md, seção 3.
-- Link para outro post do blog recebe a classe .post-link.
function Link(el)
  local t = el.target
  if t:match("^%a[%w+.-]*:") or not (t:match("index%.qmd") or t:match("/%l%l%.qmd")) then return nil end
  if t:match("^/?posts/") or t:match("^%.%./[^./][^/]*/index%.qmd") or t:match("^%.%./[^./][^/]*/%l%l%.qmd") then
    el.classes:insert("post-link")
    return el
  end
end
