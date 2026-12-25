# Gera as imagens de cada post a partir da própria análise. Rodar dentro de blog/.
#   card.png   1200x630, imagem de compartilhamento (og:image) e reserva sem JavaScript
#   plate.png  prancha da abertura do post; plate-narrow.png, a mesma para celular
#   assets/home-data.js   números das ilustrações da página inicial (assets/home-art.js)
source("_R/theme_dmoura.R")
source("_R/daylength.R")
suppressPackageStartupMessages(library(vegan))
font <- dmoura_font()
bare <- theme_void(base_family = font) + theme(legend.position = "none")
save_png <- function(p, k, file, w, h, dpi = 200)
  ggsave(file, p, width = w, height = h, units = "px", dpi = dpi, bg = k$paper, device = ragg::agg_png)
# prancha nos dois modos; o cartão de compartilhamento é sempre claro
save_plates <- function(f, post, w, h, dpi, narrow = FALSE)
  for (m in c("light", "dark")) save_png(f(dmoura_cols(m), m), dmoura_cols(m), sprintf("posts/%s/plate%s%s.png", post, if (narrow) "-narrow" else "", if (m == "dark") "-dark" else ""), w, h, dpi)
light <- dmoura_cols("light")

# --- daylight: uma curva por latitude, de Recife a Sapporo ----------------
lats <- seq(-8.05, 43.06, length.out = 45)
d <- expand.grid(doy = 1:365, lat = lats)
d$h <- daylength(d$lat, d$doy)
p <- ggplot(d, aes(doy, h, group = lat)) +
  geom_line(linewidth = 0.25, alpha = 0.4, colour = light$ink) +
  geom_line(data = d[d$lat == max(lats), ], linewidth = 1, colour = light$ink) +
  geom_line(data = d[d$lat == min(lats), ], linewidth = 1, colour = light$sun) +
  annotate("text", x = 172, y = 15.95, label = "Sapporo", colour = light$ink, family = font, size = 5.4) +
  annotate("text", x = 172, y = 11.1, label = "Recife", colour = light$sun_text, family = font, size = 5.4) +
  coord_cartesian(ylim = c(8.6, 16.3), expand = FALSE) + bare + theme(plot.margin = margin(24, 0, 24, 0))
save_png(p, light, "posts/daylight-recife-sapporo/card.png", 1200, 630)

# --- pca: biplot com e sem padronização -----------------------------------
# método: pca_prcomp (referencias_codigo/implementacoes.yaml)
data(varechem)
biplot_data <- function(scaled, how) {
  m <- prcomp(varechem, scale. = scaled)
  s <- m$x[, 1:2]; r <- m$rotation[, 1:2]
  if (sum(r[, 2]) < 0) { s[, 2] <- -s[, 2]; r[, 2] <- -r[, 2] }   # o sinal de um componente é arbitrário: a maioria das variáveis fica para cima
  s <- s / max(abs(s)); r <- r / max(sqrt(rowSums(r^2)))
  share <- round(100 * m$sdev[1]^2 / sum(m$sdev^2))
  how <- sprintf("%s: %d%% on the first axis", how, share)
  list(s = data.frame(x = s[, 1], y = s[, 2], how), r = data.frame(x = r[, 1], y = r[, 2], v = rownames(r), how))
}
a <- biplot_data(FALSE, "Raw units"); b <- biplot_data(TRUE, "Standardised")
s <- rbind(a$s, b$s); r <- rbind(a$r, b$r); r$len <- sqrt(r$x^2 + r$y^2)
s$how <- factor(s$how, unique(s$how)); r$how <- factor(r$how, levels(s$how))
circle <- data.frame(t = seq(0, 2 * pi, length.out = 200))
top <- r$v[which.max(ifelse(r$how == levels(r$how)[1], r$len, 0))]   # variável que domina nas unidades originais
r$hi <- r$v == top
pca <- function(k, size, ncol = 2) ggplot() +
  geom_path(data = circle, aes(cos(t), sin(t)), colour = k$rule, linewidth = 0.5) +
  geom_hline(yintercept = 0, colour = k$rule, linewidth = 0.35) + geom_vline(xintercept = 0, colour = k$rule, linewidth = 0.35) +
  geom_point(data = s, aes(x, y), colour = k$ink_muted, size = 1.5, alpha = 0.6) +
  geom_segment(data = r, aes(0, 0, xend = x, yend = y, colour = hi), linewidth = 0.55,
               arrow = arrow(length = unit(4, "pt"), type = "closed")) +
  ggrepel::geom_text_repel(data = r[r$len > 0.12, ], aes(x + 0.1 * x / len, y + 0.1 * y / len, label = v, colour = hi), family = font,
                           size = size, seed = 1, segment.colour = NA, box.padding = 0.1, force = 0.4, force_pull = 3, bg.colour = k$paper, bg.r = 0.18, max.overlaps = Inf) +
  scale_colour_manual(values = c(`FALSE` = k$ink, `TRUE` = k$sun_text)) + facet_wrap(~how, ncol = ncol) + coord_equal(xlim = c(-1.12, 1.12), ylim = c(-1.12, 1.12)) + bare +
  theme(strip.text = element_text(colour = k$ink, size = size * 3.1, margin = margin(b = 8)), panel.spacing = unit(14, "pt"))
save_plates(function(k, m) pca(k, 3.9) + theme(plot.margin = margin(18, 14, 14, 14)), "pca-units", 1700, 960, 220)
save_plates(function(k, m) pca(k, 4.2, 1) + theme(plot.margin = margin(6, 2, 6, 2)), "pca-units", 1020, 2040, 288, narrow = TRUE)
save_png(pca(light, 3.4) + theme(plot.margin = margin(12, 14, 8, 14)), light, "posts/pca-units/card.png", 1200, 630, 170)

# --- rarefaction: 50 parcelas ---------------------------------------------
# método: rarefacao_hurlbert (referencias_codigo/implementacoes.yaml)
data(BCI)
n <- min(rowSums(BCI))
rc <- rarecurve(BCI, step = 5, tidy = TRUE)
small <- as.character(rc$Site) == rownames(BCI)[which.min(rowSums(BCI))]   # a menor parcela define o limite
large <- as.character(rc$Site) == rownames(BCI)[which.max(rowSums(BCI))]
ended <- function(i) rc[i, ][which.max(rc$Sample[i]), ]                       # último ponto: árvores e espécies da parcela
rare <- function(k, mode, base, short = FALSE) ggplot(rc, aes(Sample, Species, group = Site)) +
  geom_vline(xintercept = n, colour = k$ink_muted, linewidth = 0.4) +
  geom_line(data = rc[!small & !large, ], linewidth = 0.4, alpha = 0.55, colour = k$ink) +
  geom_line(data = rc[large, ], linewidth = 1.1, colour = k$leaf) + geom_line(data = rc[small, ], linewidth = 1.1, colour = k$sun) +
  annotate("text", x = n - 12, y = ended(small)$Species + 3, label = sprintf(if (short) "%d trees" else "Smallest plot, %d trees", n), hjust = 1, colour = k$sun_text, family = font, size = base / 3) +
  annotate("text", x = ended(large)$Sample, y = ended(large)$Species - 27, label = sprintf(if (short) "%d trees" else "Largest plot, %d trees", ended(large)$Sample), hjust = 1, colour = k$leaf, family = font, size = base / 3) +
  scale_x_continuous(expand = expansion(c(0, 0.02))) + scale_y_continuous(limits = c(0, NA), expand = expansion(c(0, 0.03))) +
  labs(x = "Trees sampled", y = "Species found") + theme_dmoura(mode, base) +
  theme(plot.margin = margin(22, 22, 16, 16))
save_plates(function(k, m) rare(k, m, 13), "rarefaction", 1200, 1180, 200)
save_plates(function(k, m) rare(k, m, 12, short = TRUE) + theme(plot.margin = margin(6, 4, 4, 4)), "rarefaction", 1020, 1020, 288, narrow = TRUE)
save_png(rare(light, "light", 12), light, "posts/rarefaction/card.png", 1200, 630, 170)

# --- números das ilustrações da página inicial ----------------------------
pts <- function(x, y) lapply(seq_along(x), function(i) round(c(x[i], y[i]), 3))
tree <- function(d) list(sites = pts(d$s$x, d$s$y), vars = pts(d$r$x, d$r$y))
curve <- function(d) { i <- unique(c(1, 2, 4, seq(7, nrow(d), by = 3), nrow(d))); i <- i[i <= nrow(d)]; pts(d$Sample[i], round(d$Species[i], 1)) }
home <- list(
  pca = list(raw = tree(a), std = tree(b), names = a$r$v, top = which(a$r$v == top) - 1),
  rare = list(n = n, curves = unname(lapply(split(rc, rc$Site), curve)), small = which(levels(factor(rc$Site)) == rc$Site[small][1]) - 1, large = which(levels(factor(rc$Site)) == rc$Site[large][1]) - 1))
writeLines(c("// Gerado por _R/covers.R a partir das análises dos posts. Não editar.", paste0("window.homeData = ", jsonlite::toJSON(home, auto_unbox = TRUE, digits = 3), ";")), "assets/home-data.js", useBytes = TRUE)
