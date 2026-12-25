# Tema, escalas e exportação dos gráficos do blog (IDENTITY.md, seção 7).
# Exemplo completo: Rscript _R/example_charts.R. Rodar sempre a partir de blog/.
#
#   theme_dmoura(mode)                        aparência
#   scale_colour_dmoura_highlight("Recife")   um grupo em laranja, os demais em cinza;
#                                             com dois, o segundo sai em verde
#   scale_colour_dmoura(mode)                 até quatro grupos sem ordem
#   scale_fill_dmoura_seq(mode)               variável contínua
#   save_dmoura(f, "arquivo")                 SVG e PNG, na largura da coluna e da página
#   fig_dmoura(f, alt)                        o gráfico dentro de um post
#
# `f` é uma função do modo ("light" ou "dark"). Se tiver o argumento `narrow`,
# recebe TRUE na versão para celular e pode, por exemplo, empilhar as facetas.
suppressPackageStartupMessages(library(ggplot2))

# --- cores: lidas de styles/light.scss e styles/dark.scss ---
read_tokens <- function(file) {
  x <- readLines(file, encoding = "UTF-8", warn = FALSE)
  m <- regmatches(x, regexec("^\\$([a-z-]+): (#[0-9a-f]{6});", x))
  m <- Filter(length, m)
  setNames(lapply(m, `[`, 3), gsub("-", "_", vapply(m, `[`, "", 2)))
}

dmoura_cols <- function(mode = c("light", "dark")) {
  k <- read_tokens(file.path("styles", paste0(match.arg(mode), ".scss")))
  k$rule <- colorRampPalette(c(k$paper, k$concrete))(3)[2]
  k
}

# --- letra: a do site; sem o arquivo, a serifada do sistema ---
dmoura_font <- function(file = "assets/fonts/STIXTwoText.ttf") {
  name <- "STIX Two Text"
  if (name %in% systemfonts::registry_fonts()$family || name %in% systemfonts::system_fonts()$family) return(name)
  if (!file.exists(file)) return("serif")
  systemfonts::register_font(name, plain = file)
  name
}

# --- tema ---
theme_dmoura <- function(mode = "light", base_size = 12) {
  k <- dmoura_cols(mode)
  theme_minimal(base_size = base_size, base_family = dmoura_font()) +
    theme(
      plot.background = element_rect(fill = k$paper, colour = NA),
      panel.grid.minor = element_blank(),
      panel.grid.major = element_line(colour = k$rule, linewidth = 0.35),
      text = element_text(colour = k$ink),
      axis.text = element_text(colour = k$ink_muted, size = rel(0.9)),
      axis.title = element_text(colour = k$ink_muted),
      strip.text = element_text(colour = k$ink, hjust = 0, size = rel(1.05)),
      legend.position = "top", legend.justification = "left", legend.title = element_blank(),
      legend.text = element_text(colour = k$ink, size = rel(0.95)), legend.margin = margin(0, 0, 0, 0)
    )
}

# --- escalas ---
# Destaque: o primeiro grupo em laranja, o segundo (se houver) em verde, os outros em cinza.
dmoura_highlight <- function(aesthetics, highlight, mode, ...) {
  if (length(highlight) > 2) stop("O destaque aceita até dois grupos; com ", length(highlight), ", use scale_", aesthetics, "_dmoura().", call. = FALSE)
  k <- dmoura_cols(mode)
  scale_colour_manual(..., values = setNames(c(k$sun, k$leaf)[seq_along(highlight)], highlight), na.value = k$ink_muted, aesthetics = aesthetics)
}
scale_colour_dmoura_highlight <- function(highlight, mode = "light", ...) dmoura_highlight("colour", highlight, mode, ...)
scale_fill_dmoura_highlight <- function(highlight, mode = "light", ...) dmoura_highlight("fill", highlight, mode, ...)

# Categórica: ordem fixa. Os pares são conferidos para daltonismo em _R/check_tokens.R.
dmoura_palette <- function(mode = "light") unlist(dmoura_cols(mode)[c("data_blue", "data_ochre", "data_rose", "data_violet")], use.names = FALSE)
dmoura_discrete <- function(aesthetics, mode, ...) {
  pal <- dmoura_palette(mode)
  discrete_scale(aesthetics, palette = function(n) {
    if (n > length(pal)) stop("A escala categórica tem ", length(pal), " cores e o gráfico pede ", n, ". Use facetas ou o destaque.", call. = FALSE)
    pal[seq_len(n)]
  }, ...)
}
scale_colour_dmoura <- function(mode = "light", ...) dmoura_discrete("colour", mode, ...)
scale_fill_dmoura <- function(mode = "light", ...) dmoura_discrete("fill", mode, ...)

# Sequencial: o valor baixo se aproxima do fundo e o alto, do texto. `reverse` inverte.
# `start` é a distância do fundo na ponta baixa: maior em ponto e linha, que somem se forem claros.
dmoura_ramp <- function(mode = "light", reverse = FALSE, start = 0.1) {
  k <- dmoura_cols(mode)
  r <- c(colorRampPalette(c(k$paper, k$sun), space = "Lab")(101)[round(100 * start) + 1], k$sun, k$ink)
  if (reverse) rev(r) else r
}
dmoura_bar <- function() guide_colourbar(theme = theme(legend.key.width = unit(11, "lines"), legend.key.height = unit(0.5, "lines")))
scale_colour_dmoura_seq <- function(mode = "light", reverse = FALSE, guide = dmoura_bar(), ...) scale_colour_gradientn(..., colours = dmoura_ramp(mode, reverse, 0.5), guide = guide)
scale_fill_dmoura_seq <- function(mode = "light", reverse = FALSE, guide = dmoura_bar(), ...) scale_fill_gradientn(..., colours = dmoura_ramp(mode, reverse), guide = guide)

# --- exportação ---
# Larguras em pixels de tela: a do texto do post, a da figura larga e a do celular.
dmoura_widths <- c(column = 656, page = 940, narrow = 340)

draw_dmoura <- function(f, mode, narrow) if ("narrow" %in% names(formals(f))) f(mode, narrow = narrow) else f(mode)

save_dmoura <- function(f, file, widths = c("column", "page"), modes = "light", formats = c("svg", "png"), ratio = 0.6, narrow_ratio = 0.9) {
  dir.create(dirname(file), showWarnings = FALSE, recursive = TRUE)
  grid <- expand.grid(width = widths, mode = modes, format = formats, stringsAsFactors = FALSE)
  out <- sprintf("%s-%s%s.%s", file, grid$width, ifelse(grid$mode == "dark", "-dark", ""), grid$format)
  for (i in seq_along(out)) {
    g <- grid[i, ]; narrow <- g$width == "narrow"
    w <- dmoura_widths[[g$width]] / 96
    ggsave(out[i], draw_dmoura(f, g$mode, narrow), width = w, height = w * (if (narrow) narrow_ratio else ratio), units = "in",
           dpi = if (narrow) 288 else 192, bg = dmoura_cols(g$mode)$paper, device = if (g$format == "svg") svglite::svglite else ragg::agg_png)
  }
  invisible(out)
}

# Num post: grava as imagens em figures/, ao lado do texto, e escreve o HTML que
# escolhe entre claro e Night e entre tela larga e celular. Sem JavaScript.
fig_dmoura <- function(f, alt, width = "column", ratio = 0.6, narrow_ratio = 0.9, name = knitr::opts_current$get("label")) {
  post <- dirname(knitr::current_input(dir = TRUE))
  save_dmoura(f, file.path(post, "figures", name), c(width, "narrow"), c("light", "dark"), "png", ratio, narrow_ratio)
  esc <- function(x) gsub("\"", "&quot;", gsub("<", "&lt;", gsub("&", "&amp;", x, fixed = TRUE), fixed = TRUE), fixed = TRUE)
  w <- dmoura_widths[[width]]
  pic <- function(mode) {
    d <- if (mode == "dark") "-dark" else ""
    sprintf('<picture class="chart only-%s"><source media="(max-width: 767px)" srcset="figures/%s-narrow%s.png" width="%d" height="%d"><img src="figures/%s-%s%s.png" width="%d" height="%d" alt="%s"></picture>',
            mode, name, d, dmoura_widths[["narrow"]], round(dmoura_widths[["narrow"]] * narrow_ratio), name, width, d, w, round(w * ratio), esc(alt))
  }
  knitr::raw_html(paste0(pic("light"), pic("dark")))
}
