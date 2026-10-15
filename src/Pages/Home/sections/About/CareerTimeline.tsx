import { Box, Typography } from "@mui/material";
import { timeline } from "../../../../data/timeline";

const LINE = "rgba(255, 255, 255, 0.2)";
const DOT = 9;
const OFFSET = `-${DOT / 2 + 0.5}px`; // centra o ponto no eixo de 1px
const GAP = "28px";
const COLS = timeline.length;

// Cada item tem o seu ponto (coluna = ordem de início). O texto pode ocupar até
// 2 colunas se o próximo item do mesmo lado estiver longe o bastante.
const placed = timeline.map((e, i) => {
  const next = timeline.findIndex((o, j) => j > i && o.side === e.side);
  const free = next === -1 ? COLS - i : next - i;
  return { ...e, col: i + 1, span: Math.min(2, free) };
});

// Colunas cujo texto não pode se estender (vizinho do mesmo lado colado) ganham
// um pouco mais de largura, para os blocos ficarem com altura parecida.
const columns = placed.map((e) => (e.span === 1 ? "1.3fr" : "1fr")).join(" ");

// lg+: eixo horizontal central; indústria acima, academia abaixo.
// abaixo de lg: lista vertical única, em ordem cronológica.
const CareerTimeline = () => (
  <Box>
    <Box
      component="ol"
      sx={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        position: "relative",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", lg: columns },
        gridTemplateRows: { lg: "auto 1px auto" },
        // eixo central (pseudo-elemento participa do grid)
        "&::after": {
          content: '""',
          display: { xs: "none", lg: "block" },
          gridColumn: "1 / -1",
          gridRow: 2,
          background: LINE,
        },
        // eixo vertical (abaixo de lg)
        "&::before": {
          content: '""',
          display: { xs: "block", lg: "none" },
          position: "absolute",
          left: `${DOT / 2}px`,
          top: 0,
          bottom: 0,
          width: "1px",
          background: LINE,
        },
      }}
    >
      {placed.map((e) => {
        const up = e.side === "industry";
        return (
          <Box
            component="li"
            key={e.title}
            sx={{
              position: "relative",
              gridColumn: { lg: `${e.col} / span ${e.span}` },
              gridRow: { lg: up ? 1 : 3 },
              alignSelf: { lg: up ? "end" : "start" },
              paddingLeft: { xs: "28px", lg: 0 },
              paddingRight: { lg: "16px" },
              paddingBottom: { xs: GAP, lg: up ? GAP : 0 },
              paddingTop: { lg: up ? 0 : GAP },
              "&:last-of-type": { paddingBottom: { xs: 0, lg: up ? GAP : 0 } },
              // ponto
              "&::after": {
                content: '""',
                position: "absolute",
                left: 0,
                top: { xs: "6px", lg: up ? "auto" : OFFSET },
                bottom: { lg: up ? OFFSET : "auto" },
                width: `${DOT}px`,
                height: `${DOT}px`,
                borderRadius: "50%",
                boxSizing: "border-box",
                background: e.ongoing ? "#4f8e3e" : "#000",
                border: e.ongoing ? "1px solid #4f8e3e" : "1px solid rgba(255,255,255,0.8)",
              },
            }}
          >
            <Typography sx={{ fontFamily: "Nexa", fontSize: "13px", color: e.ongoing ? "#4caf50" : "rgba(255,255,255,0.55)" }}>
              {e.period}
            </Typography>
            <Typography sx={{ fontFamily: "Avenir Next", fontSize: "15px", lineHeight: 1.3, marginTop: "5px", color: "#fff" }}>
              {e.title}
            </Typography>
            <Typography sx={{ fontFamily: "Avenir Next", fontSize: "13px", lineHeight: 1.35, marginTop: "4px", color: "rgba(255,255,255,0.55)" }}>
              {e.org}
            </Typography>
            {e.abroad && (
              <Typography sx={{ fontFamily: "Avenir Next", fontSize: "12px", lineHeight: 1.35, marginTop: "3px", color: "rgba(255,255,255,0.4)" }}>
                / {e.abroad}
              </Typography>
            )}
          </Box>
        );
      })}
    </Box>
  </Box>
);

export default CareerTimeline;
