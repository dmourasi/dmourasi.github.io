-- Posts relacionados: o autor escolhe em `related: [pasta-do-post, ...]`.
-- Título e descrição vêm do próprio post citado.
local HEADING = { pt = "Leia também", en = "Related posts", es = "Lee también", ja = "関連記事" }

function Pandoc(doc)
  local slugs = doc.meta.related
  if not slugs then return nil end
  if pandoc.utils.type(slugs) ~= "List" then slugs = { slugs } end
  local items = pandoc.Blocks({})
  local lang = doc.meta.lang and pandoc.utils.stringify(doc.meta.lang):sub(1, 2) or "en"
  for _, s in ipairs(slugs) do
    local slug = pandoc.utils.stringify(s)
    -- a versão no idioma da página; se não houver, a de index.qmd
    local path = "../" .. slug .. (lang == "pt" and "/index.qmd" or "/" .. lang .. ".qmd")
    local file = io.open(path, "r")
    if not file then path = "../" .. slug .. "/index.qmd"; file = io.open(path, "r") end
    if not file then
      quarto.log.warning("related: post not found: " .. slug)
    else
      local text = file:read("a"); file:close()
      local yaml = text:gsub("\r\n", "\n"):match("^(%-%-%-\n.-\n%-%-%-)\n")
      local meta = pandoc.read(yaml .. "\n", "markdown").meta
      local link = pandoc.Link(pandoc.utils.stringify(meta.title), path, "", pandoc.Attr("", { "post-link" }))
      items:insert(pandoc.Div({ pandoc.Para({ link }), pandoc.Para(pandoc.utils.stringify(meta.description)) }))
    end
  end
  if #items > 0 then
    doc.blocks:insert(pandoc.Header(2, HEADING[lang] or HEADING.en, pandoc.Attr("related-posts", { "unnumbered", "unlisted" })))
    doc.blocks:insert(pandoc.Div(items, pandoc.Attr("", { "related" })))
  end
  return doc
end
