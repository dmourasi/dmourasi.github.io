# Confere as cores do IDENTITY.md, seção 2. Rodar dentro de blog/: Rscript _R/check_tokens.R
# Falha (status 1) se um par ficar abaixo do limite ou se houver cor solta fora dos tokens.
source("_R/theme_dmoura.R")
lum <- function(h) { v <- col2rgb(h)[, 1] / 255; sum(c(.2126, .7152, .0722) * ifelse(v <= .04045, v / 12.92, ((v + .055) / 1.055)^2.4)) }
ratio <- function(a, b) { l <- sort(c(lum(a), lum(b))); (l[2] + .05) / (l[1] + .05) }
pairs <- read.table(header = TRUE, text = "
fg        bg       min
ink       paper    4.5
ink_muted paper    4.5
sun_text  paper    4.5
leaf      paper    3
sun       paper    3
ink       well     4.5
ink_muted well     4.5
sun_text  well     4.5
ink       concrete 4.5
sun       concrete NA
leaf      concrete NA")
out <- do.call(rbind, lapply(c("light", "dark"), function(m) {
  k <- dmoura_cols(m)
  k$well <- rgb(t(round(.14 * col2rgb(k$concrete) + .86 * col2rgb(k$paper))), maxColorValue = 255)   # igual a $well em base.scss
  data.frame(mode = m, pairs, ratio = round(mapply(function(f, b) ratio(k[[f]], k[[b]]), pairs$fg, pairs$bg), 2))
}))
out$ok <- ifelse(is.na(out$min), ifelse(out$ratio >= 3, "shape only", "never encode data"), ifelse(out$ratio >= out$min, "ok", "FAIL"))
print(out, row.names = FALSE)

# escala categórica: distância em OKLab (x100) entre todos os pares, na visão comum e em três
# daltonismos simulados (Machado et al. 2009, em colorspace). Mínimos: 15 na comum, 8 nos demais.
de <- function(x, i) { m <- farver::decode_colour(x, to = "oklab") * 100; sqrt(sum((m[i[1], ] - m[i[2], ])^2)) }
sees <- list(typical = identity, protan = colorspace::protan, deutan = colorspace::deutan, tritan = colorspace::tritan)
cvd <- do.call(rbind, lapply(c("light", "dark"), function(m) {
  p <- dmoura_palette(m)
  d <- vapply(sees, function(f) min(combn(length(p), 2, function(i) de(f(p), i))), 0)
  data.frame(mode = m, t(round(d, 1)), contrast = round(min(vapply(p, ratio, 0, b = dmoura_cols(m)$paper)), 2), ok = d[["typical"]] >= 15 && all(d[-1] >= 8) && all(vapply(p, ratio, 0, b = dmoura_cols(m)$paper) >= 3))
}))
cat("\nCategorical scale, worst pair\n"); print(cvd, row.names = FALSE)
seq_ok <- vapply(c("light", "dark"), function(m) all(vapply(c(0.1, 0.5), function(s) { l <- diff(farver::decode_colour(colorRampPalette(dmoura_ramp(m, start = s), space = "Lab")(20), to = "oklab")[, 1]); all(l < 0) || all(l > 0) }, NA)), NA)
two <- vapply(c("light", "dark"), function(m) { k <- dmoura_cols(m); min(vapply(sees, function(f) min(de(f(c(k$sun, k$leaf)), 1:2), de(f(c(k$leaf, k$ink_muted)), 1:2)), 0)) }, 0)
cat("\nHighlight pair, orange and green, worst distance (min 8):", paste(names(two), round(two, 1)), "\n")
cat("Sequential scale, lightness always in one direction:", paste(names(seq_ok), seq_ok), "\n")

files <- setdiff(c(list.files(c("_R", "_brand", "_templates", "_filters", "assets", "posts"), "\\.(R|js|css|html|md|lua|qmd|svg)$", recursive = TRUE, full.names = TRUE), "styles/base.scss", "index.qmd", "_quarto.yml"), c("_brand/index.html", "assets/favicon.svg", "assets/mark.svg", "assets/mark-dark.svg"))   # gerados dos tokens por _R/brand_page.R
loose <- unlist(lapply(files, function(f) { x <- readLines(f, warn = FALSE, encoding = "UTF-8"); i <- grep("#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b|\\brgba?\\([0-9]", x, perl = TRUE); if (length(i)) sprintf("%s:%d  %s", f, i, trimws(x[i])) }))
cat("\nLoose colours:", length(loose), "\n"); if (length(loose)) cat(loose, sep = "\n")
# tamanhos de letra: só os da escala (IDENTITY.md, seção 13); em, a base em % e o select do celular (16 px, para o iPhone não ampliar) ficam de fora
sizes <- unlist(lapply(c("styles/base.scss", "assets/mark.css"), function(f) { x <- readLines(f, warn = FALSE, encoding = "UTF-8"); m <- regmatches(x, gregexpr("(?<![-$])font-size: *[^;}]+", x, perl = TRUE)); sprintf("%s:%d  %s", f, rep(seq_along(m), lengths(m)), unlist(m)) }))
sizes <- grep("var\\(--text-|[0-9]em$|[0-9]%$|: 16px$", sizes, value = TRUE, invert = TRUE)
cat("\nLoose font sizes:", length(sizes), "\n"); if (length(sizes)) cat(sizes, sep = "\n")
if (!all(cvd$ok) || any(two < 8) || !all(seq_ok) || any(out$ok == "FAIL") || length(loose) || length(sizes)) quit(status = 1)
