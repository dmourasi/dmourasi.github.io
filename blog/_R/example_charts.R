# Um exemplo de cada escala do tema. Rodar dentro de blog/: Rscript _R/example_charts.R
# Dados simulados. As imagens e a página index.html saem em _charts/, fora do Git.
source("_R/theme_dmoura.R")
set.seed(2026)

# 1. dispersão: escala sequencial
trees <- data.frame(diameter = rlnorm(140, 3.1, 0.45))
trees$height <- 1.3 + 28 * (1 - exp(-0.045 * trees$diameter)) + rnorm(140, sd = 1.6)
trees$age <- 2.4 * trees$diameter + rnorm(140, sd = 9)
scatter <- function(mode) ggplot(trees, aes(diameter, height, colour = age)) +
  geom_point(size = 2.4) + scale_colour_dmoura_seq(mode, breaks = c(40, 80, 120), labels = c("40", "80", "120 years")) +
  labs(x = "Diameter (cm)", y = "Height (m)") + theme_dmoura(mode)

# 2. linhas: dois sítios em destaque
sites <- expand.grid(month = 1:12, site = LETTERS[1:9])
sites$cover <- 45 + rnorm(9, sd = 9)[sites$site] + (14 + rnorm(9, sd = 4)[sites$site]) * cos(2 * pi * (sites$month - 4) / 12) + rnorm(nrow(sites), sd = 1.5)
lines <- function(mode, narrow = FALSE) { k <- dmoura_cols(mode); hl <- sites[sites$site %in% c("D", "H"), ]; end <- hl[hl$month == 12, ]
  ggplot(sites, aes(month, cover, group = site, colour = site)) + geom_line(linewidth = 0.5) + geom_line(data = hl, linewidth = 1.3) +
    annotate("text", x = 12.15, y = end$cover, label = paste("Site", end$site), hjust = 0, colour = ifelse(end$site == "D", k$sun_text, k$leaf), family = dmoura_font(), size = 4.2) +
    scale_colour_dmoura_highlight(c("D", "H"), mode, guide = "none") + scale_x_continuous(breaks = c(1, 4, 7, 10), labels = month.abb[c(1, 4, 7, 10)], expand = expansion(c(0.02, if (narrow) 0.22 else 0.12))) +
    labs(x = NULL, y = "Canopy cover (%)") + theme_dmoura(mode) }

# 3. intervalos de confiança de 95%, com a distribuição t
growth <- data.frame(treatment = rep(c("Control", "Shade", "Water", "Shade and water"), each = 12))
growth$cm <- rnorm(48, mean = c(Control = 6, Shade = 6.8, Water = 9.5, `Shade and water` = 11.4)[growth$treatment], sd = 2.1)
ci <- do.call(rbind, lapply(split(growth, growth$treatment), function(d) { t <- t.test(d$cm); data.frame(treatment = d$treatment[1], mean = mean(d$cm), lo = t$conf.int[1], hi = t$conf.int[2]) }))
intervals <- function(mode) { k <- dmoura_cols(mode)
  ggplot(ci, aes(mean, reorder(treatment, mean))) + geom_point(data = growth, aes(cm, treatment), colour = k$ink_muted, alpha = 0.45, size = 1.5) +
    geom_linerange(aes(xmin = lo, xmax = hi), colour = k$ink, linewidth = 1.1) + geom_point(size = 3.2, colour = k$ink) +
    labs(x = "Growth in six months (cm)", y = NULL) + theme_dmoura(mode) + theme(panel.grid.major.y = element_blank()) }

# 4. facetas: escala categórica, com forma além da cor
soil <- expand.grid(rep = 1:22, habitat = c("Forest", "Edge", "Pasture", "River bank"), season = c("Dry season", "Rainy season"))
soil$ph <- rnorm(nrow(soil), c(4.6, 5.2, 5.9, 6.4)[soil$habitat], 0.28)
soil$carbon <- 34 - 9 * (soil$ph - 4.5) * c(0.6, 1.1)[soil$season] + rnorm(nrow(soil), sd = 2.6)
facets <- function(mode, narrow = FALSE) ggplot(soil, aes(ph, carbon, colour = habitat, shape = habitat)) +
  geom_point(size = 2.1) + facet_wrap(~season, ncol = if (narrow) 1 else 2) + scale_colour_dmoura(mode) + scale_shape_manual(values = c(16, 17, 15, 18)) +
  labs(x = "Soil pH", y = "Carbon (g/kg)") + theme_dmoura(mode) + theme(panel.spacing = unit(20, "pt")) +
  if (narrow) guides(colour = guide_legend(nrow = 2), shape = guide_legend(nrow = 2))

charts <- list(scatter = scatter, lines = lines, intervals = intervals, facets = facets)
for (n in names(charts)) save_dmoura(charts[[n]], file.path("_charts", n), c("column", "page", "narrow"), c("light", "dark"), narrow_ratio = if (n == "facets") 1.6 else 0.9)

k <- lapply(c(light = "light", dark = "dark"), dmoura_cols)
row <- function(mode) sprintf('<section style="background:%s;color:%s"><h2>%s</h2>%s</section>', k[[mode]]$paper, k[[mode]]$ink, c(light = "Light", dark = "Night")[[mode]],
  paste(sprintf('<div><img src="%1$s-column%2$s.png" width="656" alt="%1$s"><img src="%1$s-narrow%2$s.png" width="340" alt="%1$s, phone"></div>', names(charts), if (mode == "dark") "-dark" else ""), collapse = "\n"))
writeLines(c('<!doctype html><html lang="en"><meta charset="utf-8"><title>Chart theme</title><style>body{margin:0;font-family:"STIX Two Text",Georgia,serif}section{padding:2rem}h2{font-weight:400}div{display:flex;flex-wrap:wrap;gap:2rem;align-items:flex-start;margin-bottom:2.5rem}img{max-width:100%}</style>',
  row("light"), row("dark"), "</html>"), "_charts/index.html", useBytes = TRUE)
cat(length(list.files("_charts", "\\.(svg|png)$")), "files in _charts/\n")
