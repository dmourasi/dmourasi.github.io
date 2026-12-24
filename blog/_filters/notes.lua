-- Notas e referências na margem, sem JavaScript (IDENTITY.md, seções 3 e 8).
-- Tela larga: a nota fica na margem, ao lado do bloco que a chama.
-- Tela estreita: a mesma nota aparece ao fim da seção (cada título de nível 2 fecha uma).
-- Cada chamada gera dois links, um por largura, para o destino visível em cada caso.
local cited, entries = {}, {}
-- textos lidos por leitores de tela
local WORDS = {
  pt = { back = "Voltar para a %s no texto", note = "nota %d", cite = "citação %d", list = "Notas desta seção" },
  en = { back = "Back to %s in the text", note = "note %d", cite = "citation %d", list = "Notes to this section" },
  es = { back = "Volver a la %s en el texto", note = "nota %d", cite = "cita %d", list = "Notas de esta sección" },
  ja = { back = "本文の%sに戻る", note = "注%d", cite = "引用%d", list = "この節の注" },
}

-- Formata chamadas e referências com o CSL do post, antes do Quarto.
local function format_citations(doc)
  for _, r in ipairs(pandoc.utils.references(doc)) do cited[r.id] = true end
  if not next(cited) then return end
  local mini, seen = pandoc.Blocks({}), {}
  doc:walk({ Cite = function(c)
    for _, k in ipairs(c.citations) do
      if cited[k.id] and not seen[k.id] then
        seen[k.id] = true
        mini:insert(pandoc.Para({ pandoc.Cite({ pandoc.Str(k.id) }, { pandoc.Citation(k.id, "NormalCitation") }) }))
      end
    end
  end })
  local meta = pandoc.Meta({ bibliography = doc.meta.bibliography, csl = doc.meta.csl })
  local n = 0
  pandoc.utils.citeproc(pandoc.Pandoc(mini, meta)):walk({ Div = function(d)
    local key = d.identifier:match("^ref%-(.+)$")
    if key then
      n = n + 1
      -- o número do CSL sai daqui e volta como link, junto da nota
      local body = pandoc.Blocks(d.content):walk({ Span = function(s) if s.classes:includes("csl-left-margin") then return {} end end })
      entries[key] = { n = n, body = pandoc.utils.blocks_to_inlines(body) }
    end
  end })
end

local function call(label, id, ref, class, role)
  local out = {}
  for _, w in ipairs({ "wide", "narrow" }) do
    out[#out + 1] = pandoc.Link(label, "#" .. id .. "-" .. w, "", pandoc.Attr(ref .. "-" .. w, { class, "on-" .. w }, { role = role }))
  end
  return out
end

function Pandoc(doc)
  if not quarto.doc.is_format("html") then return nil end
  format_citations(doc)
  local words = WORDS[doc.meta.lang and pandoc.utils.stringify(doc.meta.lang):sub(1, 2)] or WORDS.en
  local out, pending, section, fn, uses = pandoc.Blocks({}), {}, 1, 0, 0
  local shown = {}

  local function item(n, w)
    local back = pandoc.Link(n.label, "#" .. n.ref .. "-" .. w, "", pandoc.Attr("", { "note-label" }, { ["aria-label"] = words.back:format(n.what) }))
    local content = pandoc.Inlines({ back, pandoc.Space() }); content:extend(n.body)
    return pandoc.Div({ pandoc.Plain(content) }, pandoc.Attr(n.id .. "-" .. w, { "note" }))
  end
  local function flush()
    if #pending > 0 then
      local list = pandoc.Blocks({})
      for _, n in ipairs(pending) do list:insert(item(n, "narrow")) end
      out:insert(pandoc.Div(list, pandoc.Attr("", { "section-notes" }, { role = "doc-endnotes", ["aria-label"] = words.list })))
    end
    pending, shown, section = {}, {}, section + 1
  end

  for _, block in ipairs(doc.blocks) do
    if block.t == "Header" and block.level <= 2 then flush() end
    local here = {}
    local function add(n) here[#here + 1] = n; pending[#pending + 1] = n end
    block = pandoc.Blocks({ block }):walk({
      traverse = "topdown",
      Note = function(note)
        fn = fn + 1
        local label = { pandoc.Superscript(tostring(fn)) }
        local n = { id = "note-" .. fn, ref = "noteref-" .. fn, label = label, what = words.note:format(fn), body = pandoc.utils.blocks_to_inlines(note.content) }
        add(n)
        return call(label, n.id, n.ref, "footnote-ref", "doc-noteref"), false
      end,
      Cite = function(c)
        local mine = {}
        for _, k in ipairs(c.citations) do
          local e = entries[k.id]
          if not e then return nil end
          uses = uses + 1
          local label, id, ref = { pandoc.Str("[" .. e.n .. "]") }, "ref-" .. k.id .. "-" .. section, "citeref-" .. uses
          if not shown[k.id] then
            shown[k.id] = true
            add({ id = id, ref = ref, label = label, what = words.cite:format(e.n), body = e.body })
          end
          if #mine > 0 then mine[#mine + 1] = pandoc.Str(", ") end
          for _, l in ipairs(call(label, id, ref, "cite-ref", "doc-biblioref")) do mine[#mine + 1] = l end
        end
        return mine, false
      end,
    })
    out:extend(block)
    if #here > 0 then
      local list = pandoc.Blocks({})
      for _, n in ipairs(here) do list:insert(item(n, "wide")) end
      out:insert(pandoc.Div(list, pandoc.Attr("", { "column-margin", "margin-notes" })))
    end
  end
  flush()
  doc.blocks = out
  return doc
end
