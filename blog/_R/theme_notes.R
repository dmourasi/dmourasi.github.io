# Tema dos gráficos do blog. Mesmas cores de styles/*.scss.
suppressPackageStartupMessages(library(ggplot2))

systemfonts::register_font("STIX Two Text", plain = "assets/fonts/STIXTwoText.ttf")

notes_cols <- function(mode = c("light", "dark", "night")) {
  switch(match.arg(mode),
    light = list(bg = "#f6f8f5", ink = "#1b211e", muted = "#59635d", rule = "#d3dbd1", green = "#4f8e3e", kraft = "#a87722"),
    dark  = list(bg = "#1a201e", ink = "#e2e8e1", muted = "#a0aca4", rule = "#35403b", green = "#7fbf6b", kraft = "#d3a862"),
    night = list(bg = "#101615", ink = "#ffffff", muted = "#a0aca4", rule = "#2a3431", green = "#7fbf6b", kraft = "#d3a862")
  )
}

theme_notes <- function(mode = "light", base_size = 13) {
  k <- notes_cols(mode)
  theme_minimal(base_size = base_size, base_family = "STIX Two Text") +
    theme(
      plot.background = element_rect(fill = k$bg, colour = NA),
      panel.grid.minor = element_blank(),
      panel.grid.major = element_line(colour = k$rule, linewidth = 0.35),
      text = element_text(colour = k$ink),
      axis.text = element_text(colour = k$muted),
      axis.title = element_text(colour = k$muted),
      strip.text = element_text(colour = k$ink, hjust = 0, size = rel(1.05)),
      legend.position = "none"
    )
}
