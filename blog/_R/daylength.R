# método: duracao_do_dia_cbm (referencias_codigo/implementacoes.yaml)
# Modelo CBM de Forsythe et al. (1995), mesmas constantes de geosphere::daylength.
daylength <- function(lat, doy) {
  rad  <- pi / 180
  decl <- asin(0.39795 * cos(0.2163108 + 2 * atan(0.9671396 * tan(0.00860 * (doy - 186)))))
  x <- (sin(0.8333 * rad) + sin(lat * rad) * sin(decl)) / (cos(lat * rad) * cos(decl))
  24 - (24 / pi) * acos(pmin(pmax(x, -1), 1))
}
