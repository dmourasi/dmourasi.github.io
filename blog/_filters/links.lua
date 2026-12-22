-- Níveis de link do IDENTITY.md, seção 3.
-- Link para outro post do blog recebe a classe .post-link.
-- .essential marca a passagem essencial; no máximo uma por post.
local essential = 0

function Link(el)
  local t = el.target
  if t:match("^%a[%w+.-]*:") or not t:match("index%.qmd") then return nil end
  if t:match("^/?posts/") or t:match("^%.%./[^./][^/]*/index%.qmd") then
    el.classes:insert("post-link")
    return el
  end
end

function Div(el)
  if el.classes:includes("essential") then
    essential = essential + 1
    if essential == 2 then
      quarto.log.warning("More than one .essential passage in this post; keep only one.")
    end
  end
end
