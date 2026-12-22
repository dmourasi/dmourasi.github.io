# Laje de concreto da abertura dos posts. Rodar dentro de blog/: Rscript _R/concrete.R
# As cores vêm dos tokens. `seed` permite uma laje por post (etapa 6 do IDENTITY.md).
source("_R/theme_notes.R")

# ruído suave: grade aleatória interpolada
smooth_noise <- function(w, h, cell_x, cell_y) {
  gx <- ceiling(w / cell_x) + 2; gy <- ceiling(h / cell_y) + 2
  g <- matrix(runif(gx * gy) - 0.5, gx)
  axis <- function(n, cell) { u <- (seq_len(n) - 1) / cell; i <- floor(u); f <- u - i; list(i = i + 1, s = f^2 * (3 - 2 * f)) }
  x <- axis(w, cell_x); y <- axis(h, cell_y)
  a <- g[x$i, y$i] * (1 - x$s) + g[x$i + 1, y$i] * x$s
  b <- g[x$i, y$i + 1] * (1 - x$s) + g[x$i + 1, y$i + 1] * x$s
  sweep(a, 2, 1 - y$s, `*`) + sweep(b, 2, y$s, `*`)
}

concrete <- function(mode, seed, w = 1800, h = 132, boards = 4) {
  set.seed(seed)
  amp <- if (mode == "dark") 0.5 else 1
  v <- smooth_noise(w, h, 190, 120) * 22 + smooth_noise(w, h, 60, 3) * 10 + smooth_noise(w, h, 14, 160) * 8 + matrix(rnorm(w * h, sd = 1.6), w)
  size <- h / boards; row <- floor((seq_len(h) - 1) / size)
  v <- sweep(v, 2, (runif(boards) - 0.5)[row + 1] * 12, `+`)                    # cada tábua da fôrma tem seu tom
  v[, which(diff(row) == 1) + 1] <- v[, which(diff(row) == 1) + 1] - 24          # marca entre tábuas
  v <- sweep(v, 2, -46 * pmax(0, (seq_len(h) / h - 0.55) / 0.45)^1.5, `+`)       # sombra na face de baixo
  joint <- round(w * 0.31); v[joint + 0:2, ] <- v[joint + 0:2, ] - 70; v[joint + 3, ] <- v[joint + 3, ] + 26   # junta
  for (x in seq(70, w, by = 236)) if (abs(x - joint) > 30) {                     # furos de amarração
    d <- outer((seq_len(w) - x)^2, (seq_len(h) - size * 1.5)^2, `+`)
    v[d < 25] <- v[d < 25] - 80
  }
  v[, 1:2] <- v[, 1:2] + 30
  base <- col2rgb(notes_cols(mode)$concrete)[, 1]
  a <- array(0, c(w, h, 3)); for (i in 1:3) a[, , i] <- pmin(255, pmax(0, base[i] + v * amp)) / 255
  aperm(a, c(2, 1, 3))
}
for (m in c("light", "dark"))
  magick::image_write(magick::image_read(concrete(m, 4)), sprintf("assets/concrete%s.webp", if (m == "dark") "-dark" else ""), format = "webp", quality = 88)
