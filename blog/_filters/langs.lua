-- Outras versões do texto: procura index.qmd (português), en.qmd, es.qmd e ja.qmd na mesma pasta.
-- Preenche `translations` (links sob o título, em _templates/title-block.html) e os hreflang do <head>.
-- A própria página nunca entra nos links, mesmo quando index.qmd não está em português.
-- Põe também a sugestão de idioma (_templates/lang-hint.html): sob o título nos posts e no começo da página inicial, que não usa o modelo do título.
-- `translation` com endereço completo no cabeçalho aponta para um original em outro site.
local VERSIONS = {
  { file = "index", code = "pt", label = "Ler em português" },
  { file = "en", code = "en", label = "Read in English" },
  { file = "es", code = "es", label = "Leer en español" },
  { file = "ja", code = "ja", label = "日本語で読む" },
}
local SITE = "https://dmourasi.github.io/blog/"

local function exists(name, draft)
  local file = io.open(name .. ".qmd", "r")
  if not file then return false end
  local yaml = file:read("a"):gsub("\r\n", "\n"):match("^%-%-%-\n.-\n%-%-%-") or ""; file:close()
  return draft or not yaml:match("\ndraft: true")
end

local function hint()
  local file = assert(io.open(quarto.project.directory .. "/_templates/lang-hint.html", "r"))
  local html = file:read("a"); file:close()
  return pandoc.RawBlock("html", html)
end

function Pandoc(doc)
  local meta = doc.meta
  local dir = quarto.doc.input_file:gsub("\\", "/"):match("/(posts/[^/]+/)[^/]+$") or quarto.doc.input_file:gsub("\\", "/"):match("/(jurema/)[^/]+$") or quarto.doc.input_file:gsub("\\", "/"):match("/(sobre/)[^/]+$")
  if meta.home then doc.blocks:insert(1, hint()); return doc end
  if not dir then return nil end
  local own = pandoc.utils.stringify(meta.lang or "pt"):sub(1, 2)
  local page = quarto.doc.input_file:match("([^/\\]+)%.%w+$")
  local links, heads = pandoc.List({}), {}
  local original = meta.translation and pandoc.utils.stringify(meta.translation) or ""
  if original:match("^https?:") then
    links:insert({ href = original, label = pandoc.utils.stringify(meta["translation-label"]), code = "en" })
  end
  for _, v in ipairs(VERSIONS) do
    local mine = v.file == page
    if mine or exists(v.file, meta.draft) then
      if not mine then links:insert({ href = v.file .. ".html", label = v.label, code = v.code }) end
      heads[#heads + 1] = '<link rel="alternate" hreflang="' .. (mine and own or v.code) .. '" href="' .. SITE .. dir .. (v.file == "index" and "" or v.file .. ".html") .. '">'
    end
  end
  if #links > 0 then meta.translations = links; meta["language-hint"] = pandoc.MetaBlocks({ hint() }) end
  if #heads > 1 then quarto.doc.include_text("in-header", table.concat(heads, "\n")) end
  return doc
end
