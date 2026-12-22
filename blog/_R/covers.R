# Gera as imagens de cada post a partir da própria análise. Rodar dentro de blog/.
#   card.png   1200x630, imagem de compartilhamento (og:image) e reserva sem JavaScript
#   plate.png  prancha da página inicial e da abertura do post
source("_R/theme_notes.R")
source("_R/daylength.R")
suppressPackageStartupMessages(library(vegan))
k <- notes_cols("night")
font <- "STIX Two Text"
ramp <- c(k$green, "#e0b26a")

save_png <- function(p, file, w, h, dpi = 200)
  ggsave(file, p, width = w, height = h, units = "px", dpi = dpi, bg = k$bg, device = ragg::agg_png)
bare <- theme_void(base_family = font) + theme(legend.position = "none")

# --- daylight: uma curva por latitude, de Recife a Sapporo ----------------
lats <- seq(-8.05, 43.06, length.out = 45)
d <- expand.grid(doy = 1:365, lat = lats)
d$h <- daylength(d$lat, d$doy)
p <- ggplot(d, aes(doy, h, group = lat, colour = lat)) +
  geom_line(linewidth = 0.25, alpha = 0.6) +
  geom_line(data = d[d$lat %in% range(lats), ], linewidth = 1) +
  scale_colour_gradientn(colours = ramp) +
  annotate("text", x = 172, y = 15.95, label = "Sapporo", colour = ramp[2], family = font, size = 5.4) +
  annotate("text", x = 172, y = 11.1, label = "Recife", colour = ramp[1], family = font, size = 5.4) +
  coord_cartesian(ylim = c(8.6, 16.3), expand = FALSE) + bare + theme(plot.margin = margin(24, 0, 24, 0))
save_png(p, "posts/daylight-recife-sapporo/card.png", 1200, 630)

# --- pca: biplot com e sem padronização -----------------------------------
# método: pca_prcomp (referencias_codigo/implementacoes.yaml)
data(varechem)
biplot_data <- function(scaled, how) {
  m <- prcomp(varechem, scale. = scaled)
  s <- m$x[, 1:2]; r <- m$rotation[, 1:2]
  s <- s / max(abs(s)); r <- r / max(sqrt(rowSums(r^2)))
  share <- round(100 * m$sdev[1]^2 / sum(m$sdev^2))
  how <- sprintf("%s: %d%% on the first axis", how, share)
  list(s = data.frame(x = s[, 1], y = s[, 2], how), r = data.frame(x = r[, 1], y = r[, 2], v = rownames(r), how))
}
a <- biplot_data(FALSE, "Raw units"); b <- biplot_data(TRUE, "Standardised")
s <- rbind(a$s, b$s); r <- rbind(a$r, b$r); r$len <- sqrt(r$x^2 + r$y^2)
s$how <- factor(s$how, unique(s$how)); r$how <- factor(r$how, levels(s$how))
circle <- data.frame(t = seq(0, 2 * pi, length.out = 200))
pca <- function(size) ggplot() +
  geom_path(data = circle, aes(cos(t), sin(t)), colour = k$rule, linewidth = 0.5) +
  geom_hline(yintercept = 0, colour = k$rule, linewidth = 0.35) + geom_vline(xintercept = 0, colour = k$rule, linewidth = 0.35) +
  geom_point(data = s, aes(x, y), colour = k$green, size = 1.5, alpha = 0.75) +
  geom_segment(data = r, aes(0, 0, xend = x, yend = y, alpha = len), colour = "#e0b26a", linewidth = 0.55,
               arrow = arrow(length = unit(4, "pt"), type = "closed")) +
  ggrepel::geom_text_repel(data = r[r$len > 0.12, ], aes(x + 0.1 * x / len, y + 0.1 * y / len, label = v), colour = "#ffffff", family = font,
                           size = size, seed = 1, segment.colour = NA, box.padding = 0.1, force = 0.4, force_pull = 3, bg.colour = k$bg, bg.r = 0.18, max.overlaps = Inf) +
  scale_alpha(range = c(0.35, 1)) + facet_wrap(~how) + coord_equal(xlim = c(-1.12, 1.12), ylim = c(-1.12, 1.12)) + bare +
  theme(strip.text = element_text(colour = k$ink, size = size * 3.1, margin = margin(b = 8)), panel.spacing = unit(14, "pt"))
save_png(pca(3.9) + theme(plot.margin = margin(18, 14, 14, 14)), "posts/pca-units/plate.png", 1700, 960, 220)
save_png(pca(3.4) + theme(plot.margin = margin(12, 14, 8, 14)), "posts/pca-units/card.png", 1200, 630, 170)

# --- rarefaction: 50 parcelas ---------------------------------------------
# método: rarefacao_hurlbert (referencias_codigo/implementacoes.yaml)
data(BCI)
n <- min(rowSums(BCI))
rc <- rarecurve(BCI, step = 5, tidy = TRUE)
at <- data.frame(x = n, y = as.numeric(rarefy(BCI, n)))
rc$rich <- rep(at$y, times = as.integer(table(rc$Site)[unique(as.character(rc$Site))]))
rare <- function(base) ggplot(rc, aes(Sample, Species, group = Site, colour = rich)) +
  geom_vline(xintercept = n, colour = "#ffffff", linewidth = 0.4) +
  geom_line(linewidth = 0.4, alpha = 0.8) +
  geom_point(data = at, aes(x, y, colour = y), inherit.aes = FALSE, size = 1.5) +
  annotate("text", x = n - 12, y = 6, label = sprintf("%d trees, the smallest plot", n), hjust = 1, colour = "#ffffff", family = font, size = base / 3) +
  scale_colour_gradientn(colours = ramp) +
  scale_x_continuous(expand = expansion(c(0, 0.02))) + scale_y_continuous(limits = c(0, NA), expand = expansion(c(0, 0.03))) +
  labs(x = "Trees sampled", y = "Species found") + theme_notes("night", base) +
  theme(plot.margin = margin(22, 22, 16, 16))
save_png(rare(13), "posts/rarefaction/plate.png", 1200, 1180, 200)
save_png(rare(12), "posts/rarefaction/card.png", 1200, 630, 170)
