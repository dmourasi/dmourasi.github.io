# Confere as cores do IDENTITY.md, seção 2. Rodar dentro de blog/: Rscript _R/check_tokens.R
# Falha (status 1) se um par ficar abaixo do limite ou se houver cor solta fora dos tokens.
source("_R/theme_notes.R")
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
  k <- notes_cols(m)
  k$well <- rgb(t(round(.14 * col2rgb(k$concrete) + .86 * col2rgb(k$paper))), maxColorValue = 255)   # igual a $well em base.scss
  data.frame(mode = m, pairs, ratio = round(mapply(function(f, b) ratio(k[[f]], k[[b]]), pairs$fg, pairs$bg), 2))
}))
out$ok <- ifelse(is.na(out$min), ifelse(out$ratio >= 3, "shape only", "never encode data"), ifelse(out$ratio >= out$min, "ok", "FAIL"))
print(out, row.names = FALSE)

files <- setdiff(c(list.files(c("_R", "_brand", "_templates", "_filters", "assets", "posts"), "\\.(R|js|css|html|md|lua|qmd|svg)$", recursive = TRUE, full.names = TRUE), "styles/base.scss", "index.qmd", "_quarto.yml"), c("_brand/index.html", "assets/favicon.svg", "assets/mark.svg", "assets/mark-dark.svg"))   # gerados dos tokens por _R/brand_page.R
loose <- unlist(lapply(files, function(f) { x <- readLines(f, warn = FALSE, encoding = "UTF-8"); i <- grep("#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\\b|\\brgba?\\([0-9]", x, perl = TRUE); if (length(i)) sprintf("%s:%d  %s", f, i, trimws(x[i])) }))
cat("\nLoose colours:", length(loose), "\n"); if (length(loose)) cat(loose, sep = "\n")
if (any(out$ok == "FAIL") || length(loose)) quit(status = 1)
