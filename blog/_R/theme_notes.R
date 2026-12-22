# Tema dos gráficos do blog. As cores são lidas de styles/light.scss e styles/dark.scss.
suppressPackageStartupMessages(library(ggplot2))

systemfonts::register_font("STIX Two Text", plain = "assets/fonts/STIXTwoText.ttf")

read_tokens <- function(file) {
  x <- readLines(file, encoding = "UTF-8", warn = FALSE)
  m <- regmatches(x, regexec("^\\$([a-z-]+): (#[0-9a-f]{6});", x))
  m <- Filter(length, m)
  setNames(lapply(m, `[`, 3), gsub("-", "_", vapply(m, `[`, "", 2)))
}

notes_cols <- function(mode = c("light", "dark")) {
  k <- read_tokens(file.path("styles", paste0(match.arg(mode), ".scss")))
  k$rule <- colorRampPalette(c(k$paper, k$concrete))(3)[2]
  k
}

# Escala sequencial provisória do mapa; a definitiva é da etapa 4 do IDENTITY.md.
notes_ramp <- function() { k <- notes_cols("light"); c(k$ink, k$sun, k$paper) }

theme_notes <- function(mode = "light", base_size = 13) {
  k <- notes_cols(mode)
  theme_minimal(base_size = base_size, base_family = "STIX Two Text") +
    theme(
      plot.background = element_rect(fill = k$paper, colour = NA),
      panel.grid.minor = element_blank(),
      panel.grid.major = element_line(colour = k$rule, linewidth = 0.35),
      text = element_text(colour = k$ink),
      axis.text = element_text(colour = k$ink_muted),
      axis.title = element_text(colour = k$ink_muted),
      strip.text = element_text(colour = k$ink, hjust = 0, size = rel(1.05)),
      legend.position = "none"
    )
}
