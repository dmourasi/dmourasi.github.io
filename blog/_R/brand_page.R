# Página de comparação da marca (IDENTITY.md, seção 4). Rodar dentro de blog/: Rscript _R/brand_page.R
source("_R/theme_dmoura.R")
svg <- function(id) paste(sub("^\\s+", "", readLines(sprintf("_brand/%s.svg", id), warn = FALSE)), collapse = "")
# no Night, o concreto some em tamanho pequeno: o chão da marca é misturado com um terço de ink
ground <- function(k, mode) if (mode == "dark") colorRampPalette(c(k$concrete, k$ink))(4)[2] else k$concrete
vars <- function(mode) { k <- dmoura_cols(mode); sprintf("--paper:%s;--ink:%s;--ink-muted:%s;--ground:%s;--sun:%s", k$paper, k$ink, k$ink_muted, ground(k, mode), k$sun) }
mark <- function(id, px, cls = "") sprintf('<span class="mark %s" style="width:%dpx;height:%dpx">%s</span>', cls, px, px, svg(if (px == 16) paste0(id, "-16") else id))
panel <- function(id, mode) sprintf('<div class="panel %s">
  <div class="big">%s</div>
  <div class="use">
    <p class="name s64">%s Daniel Moura</p><p class="name s32">%s Daniel Moura</p><p class="name s16">%s Daniel Moura</p>
    <p class="mono">%s%s%s</p><p class="cap">Uma cor: 64, 32 e 16 px</p>
  </div>
</div>', mode, mark(id, 256), mark(id, 64), mark(id, 32), mark(id, 16), mark(id, 64, "one"), mark(id, 32, "one"), mark(id, 16, "one"))
marks <- list(
  broto = c("1. Broto", "Um traço único nasce da junta e termina no ponto."),
  mandacaru = c("2. Mandacaru", "Haste com um só braço; o sol fica ao lado."),
  curva = c("3. Curva", "O traço é uma curva de acumulação, e o ponto é a observação."))
rows <- vapply(names(marks), function(id) sprintf('<section><h2>%s</h2><p>%s</p><div class="pair">%s%s</div></section>', marks[[id]][1], marks[[id]][2], panel(id, "light"), panel(id, "dark")), "")
writeLines(enc2utf8(sprintf('<!DOCTYPE html>
<!-- gerado por _R/brand_page.R -->
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Marca: três variações</title>
<link rel="stylesheet" href="../assets/fonts.css"><style>
:root, .light { %s } .dark { %s }
* { box-sizing: border-box; margin: 0 } body { background: var(--paper); color: var(--ink); font: 19px/1.5 "STIX Two Text", serif; padding: 48px max(20px, calc((100vw - 1240px) / 2)) 80px }
h1, h2 { font-weight: 400; line-height: 1.1 } h1 { font-size: 44px } h2 { font-size: 30px } section { margin-top: 64px }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px } .panel { background: var(--paper); color: var(--ink); border: 1px solid var(--ground); padding: 32px; display: flex; gap: 32px; align-items: center; flex-wrap: wrap }
.mark { display: inline-block; flex: none } .mark svg { display: block; width: 100%%; height: 100%% } .one { --ground: var(--ink); --sun: var(--ink) }
.name { display: flex; align-items: center; white-space: nowrap } .s64 { font-size: 40px; gap: 16px } .s32 { font-size: 23px; gap: 10px; margin-top: 18px } .s16 { font-size: 15px; gap: 6px; margin-top: 14px }
.mono { display: flex; align-items: end; gap: 18px; margin-top: 28px } .cap { color: var(--ink-muted); font-size: 15px; margin-top: 6px }
@media (max-width: 1100px) { .pair { grid-template-columns: 1fr } }
</style></head><body><h1>Marca: a planta na junta</h1><p>Cada variação em 256, 64, 32 e 16 px. A de 16 px é um desenho próprio, simplificado.</p>%s</body></html>', vars("light"), vars("dark"), paste(rows, collapse = "\n"))), "_brand/index.html", useBytes = TRUE)

# --- marca escolhida: mandacaru -------------------------------------------
# Um SVG usado como imagem não enxerga as variáveis CSS da página, então as cores entram aqui.
chosen <- "mandacaru"
fill <- function(id, mode) {
  k <- dmoura_cols(mode); x <- readLines(sprintf("_brand/%s.svg", id), warn = FALSE)
  for (v in list(c("ink", k$ink), c("sun", k$sun), c("ground", ground(k, mode)))) x <- gsub(sprintf("var(--%s)", v[1]), v[2], x, fixed = TRUE)
  x
}
writeLines(fill(chosen, "light"), "assets/mark.svg")
writeLines(fill(chosen, "dark"), "assets/mark-dark.svg")
# favicon: desenho de 16 px, que acompanha o tema claro ou escuro do navegador
x <- readLines(sprintf("_brand/%s-16.svg", chosen), warn = FALSE)
x <- gsub('fill="var\\(--([a-z]+)\\)"', 'class="\\1"', x)
css <- function(mode) { k <- dmoura_cols(mode); sprintf(".ink{fill:%s}.sun{fill:%s}", k$ink, k$sun) }
writeLines(append(x, sprintf("  <style>%s@media(prefers-color-scheme:dark){%s}</style>", css("light"), css("dark")), 1), "assets/favicon.svg")

# rodapé (assets/mark.css): o chão em pincel seco e o mandacaru da marca, usados como máscara, sem cor própria
set.seed(4)
bristle <- function(y) {
  x <- c(0, sort(runif(5, 0, 1600)), 1600); gap <- runif(6, 0, 34) * (abs(y - 4) > 1.2)
  sprintf("M%.0f %.2fL%.0f %.2f", x[-7] + gap, y + runif(6, -0.25, 0.25), x[-1], y + runif(6, -0.25, 0.25))
}
writeLines(sprintf('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 8" preserveAspectRatio="none"><path d="%s" fill="none" stroke="black" stroke-width=".9"/></svg>', paste(unlist(lapply(seq(1.4, 6.6, by = 0.75), bristle)), collapse = "")), "assets/horizon.svg")
stem <- regmatches(mark_svg <- paste(readLines("assets/mark.svg"), collapse = ""), regexpr('d="M30 57[^"]+"', mark_svg))
stopifnot(length(stem) == 1)
writeLines(sprintf('<svg xmlns="http://www.w3.org/2000/svg" viewBox="28 6 24 51" preserveAspectRatio="none"><path fill-rule="evenodd" %s/></svg>', stem), "assets/mandacaru.svg")
