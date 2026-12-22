# Chão de concreto da abertura dos posts: textura que se repete na horizontal sem emenda.
# A junta, de onde nasce a planta, fica em assets/slab.css. Rodar dentro de blog/: Rscript _R/concrete.R
# As cores vêm dos tokens. `seed` permite uma laje por post (etapa 6 do IDENTITY.md).
source("_R/theme_dmoura.R")

# ruído suave: grade aleatória interpolada
smooth_noise <- function(w, h, cell_x, cell_y) {
  gx <- round(w / cell_x); cell_x <- w / gx; gy <- ceiling(h / cell_y) + 2
  g <- matrix(runif(gx * gy) - 0.5, gx); g <- rbind(g, g[1:2, ])   # a última coluna repete a primeira
  axis <- function(n, cell) { u <- (seq_len(n) - 1) / cell; i <- floor(u); f <- u - i; list(i = i + 1, s = f^2 * (3 - 2 * f)) }
  x <- axis(w, cell_x); y <- axis(h, cell_y)
  a <- g[x$i, y$i] * (1 - x$s) + g[x$i + 1, y$i] * x$s
  b <- g[x$i, y$i + 1] * (1 - x$s) + g[x$i + 1, y$i + 1] * x$s
  sweep(a, 2, 1 - y$s, `*`) + sweep(b, 2, y$s, `*`)
}

concrete <- function(mode, seed, w = 1800, h = 132) {
  set.seed(seed)
  amp <- if (mode == "dark") 0.6 else 1
  v <- smooth_noise(w, h, 260, 90) * 24 + smooth_noise(w, h, 48, 30) * 16 + smooth_noise(w, h, 9, 8) * 9 + matrix(rnorm(w * h, sd = 2.6), w)
  disc <- function(x, y, r) outer((seq_len(w) - x)^2, (seq_len(h) - y)^2, `+`) < r^2
  for (i in 1:90) v[disc(runif(1, 4, w - 4), runif(1, 6, h - 4), runif(1, 0.8, 2.2))] <- -34   # bolhas de ar da cura
  v <- sweep(v, 2, -26 * pmax(0, (seq_len(h) / h - 0.55) / 0.45)^1.5, `+`)                      # sombra na parte de baixo
  for (x in seq(w / 6, w - 1, by = w / 3)) v[disc(x, h * 0.8, 6)] <- -80                         # furos de amarração
  v[, 1:2] <- v[, 1:2] + 30                                                                      # quina iluminada
  base <- col2rgb(dmoura_cols(mode)$concrete)[, 1]
  a <- array(0, c(w, h, 3)); for (i in 1:3) a[, , i] <- pmin(255, pmax(0, base[i] + v * amp)) / 255
  aperm(a, c(2, 1, 3))
}
for (m in c("light", "dark"))
  magick::image_write(magick::image_read(concrete(m, 4)), sprintf("assets/concrete%s.webp", if (m == "dark") "-dark" else ""), format = "webp", quality = 88)
