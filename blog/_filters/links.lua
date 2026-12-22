-- Níveis de link do IDENTITY.md, seção 3.
-- Link para outro post do blog recebe a classe .post-link.
-- .essential (laranja) e .practice (verde) marcam uma passagem cada; no máximo uma de cada por post.
local marked = { essential = 0, practice = 0 }

function Link(el)
  local t = el.target
  if t:match("^%a[%w+.-]*:") or not t:match("index%.qmd") then return nil end
  if t:match("^/?posts/") or t:match("^%.%./[^./][^/]*/index%.qmd") then
    el.classes:insert("post-link")
    return el
  end
end

function Div(el)
  for class, n in pairs(marked) do
    if el.classes:includes(class) then
      marked[class] = n + 1
      if n == 1 then quarto.log.warning("More than one ." .. class .. " passage in this post; keep only one.") end
    end
  end
end
