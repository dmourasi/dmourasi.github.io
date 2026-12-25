-- O Quarto só copia para o site a imagem do <img>. A versão de celular, no <source>, é declarada aqui.
-- O caminho vai completo porque o Quarto resolveria um relativo a partir da pasta do filtro.
function RawBlock(el)
  local post = pandoc.path.directory(quarto.doc.input_file)
  for file in el.text:gmatch('srcset="(figures/[^"]+)"') do quarto.doc.add_resource(pandoc.path.join({ post, file })) end
end
