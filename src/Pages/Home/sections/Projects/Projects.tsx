import { Box, Button, Chip, Container, Grid2, Stack, Typography } from "@mui/material";
import { styled } from "@mui/system";
import SectionHeading from "../../../../components/SectionHeading/SectionHeading";
import { fontHeading } from "../../../../theme";

const StyledProjects = styled("section")({
  backgroundColor: "#000",
  paddingTop: "96px",
  paddingBottom: "96px",
});

const ProjectCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: "28px",
  borderRadius: "12px",
  height: "100%",
  display: "flex",
  flexDirection: "column",
  border: "1px solid rgba(255,255,255,0.06)",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)",
  transition: "box-shadow 0.3s ease, border-color 0.3s ease",
  "&:hover": {
    borderColor: theme.palette.secondary.main,
    boxShadow: "0px 8px 20px rgba(0, 0, 0, 0.7)",
  },
}));

interface Project {
  title: string;
  partner: string;
  status: "Published" | "In progress";
  description: string;
  stack: string;
  links: { label: string; href: string }[];
}

const PROJECTS: Project[] = [
  {
    title: "Environmental Risk in the Capibaribe River",
    partner: "Federal Rural University of Pernambuco (UFRPE)",
    status: "In progress",
    description:
      "Multivariate risk assessment of physical, chemical, and biological factors along the Capibaribe River. " +
      "Combines water sampling with sediment transport and deposition modelling to map how sediment characteristics " +
      "drive pollutant accumulation and shape microbial communities, identifying stretches of high environmental " +
      "and public health risk to inform management strategies.",
    stack: "R · tidyverse · vegan · FactoMineR · sf · Python · pandas · geopandas · Earth Engine · scipy",
    links: [],
  },
  {
    title: "Sediment Transport in the Brazilian Semi-Arid",
    partner: "Federal Rural University of Pernambuco (UFRPE)",
    status: "Published",
    description:
      "Simulated rainfall experiments quantifying hydraulic resistance and vegetal drag coefficients produced by soil, " +
      "litter, and semi-arid vegetation — including Caatinga shrubs and agroforestry crops — under inter-rill erosion " +
      "and low-Reynolds laminar flow. The results show how vegetation cover reduces flow velocity and sediment " +
      "detachment, yielding resistance parameters for erosion modelling and soil conservation in drylands.",
    stack: "R · tidyverse · ggplot2 · statistical modelling",
    links: [
      { label: "Catena (2026)", href: "https://doi.org/10.1016/j.catena.2026.109862" },
      { label: "Environ. Process. (2026)", href: "https://doi.org/10.1007/s40710-026-00859-6" },
    ],
  },
  {
    title: "Sleep, Mood and Light Exposure under COVID-19 Isolation",
    partner: "Federal University of Pernambuco (UFPE)",
    status: "Published",
    description:
      "Two-phase comparative study of how college students' sleep patterns changed during pandemic isolation, and how " +
      "those shifts related to mood, physical activity, and daily sunlight exposure. Sleep habits became measurably " +
      "more morning-oriented by the second year, with schedule shifts tracking variations in mood and light exposure.",
    stack: "R · tidyverse · vegan · FactoMineR",
    links: [
      { label: "Psychol. Health Med. (2022)", href: "https://www.tandfonline.com/doi/full/10.1080/13548506.2022.2159457" },
      { label: "Biol. Rhythm Res. (2023)", href: "https://www.tandfonline.com/doi/abs/10.1080/09291016.2023.2206125" },
    ],
  },
  {
    title: "Sarcopenia and Inflammatory Biomarkers",
    partner: "Jundiaí Medical School (FMJ)",
    status: "In progress",
    description:
      "Statistical modelling of the correlation between sarcopenia and systemic imbalance of inflammatory mediators. " +
      "The work examines how elevated pro-inflammatory cytokines combined with depleted anti-inflammatory markers " +
      "contribute to muscle mass loss, mapping inflammatory pathways to build a quantitative basis for future " +
      "therapeutic strategies.",
    stack: "R · Python · tidyverse · glmnet · randomForest · xgboost · scikit-learn",
    links: [],
  },
];

const Projects = () => {
  return (
    <StyledProjects>
      <Container maxWidth="lg">
        <SectionHeading
          title="Projects"
          subtitle="Applied statistics and bioinformatics across environmental, clinical, and behavioural research — in partnership with universities in Brazil and abroad."
        />

        <Grid2 container spacing={4}>
          {PROJECTS.map((project) => (
            <Grid2 key={project.title} size={{ xs: 12, md: 6 }}>
              <ProjectCard>
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <Chip
                    label={project.status}
                    size="small"
                    variant={project.status === "Published" ? "filled" : "outlined"}
                    color="secondary"
                    sx={{ fontWeight: 600 }}
                  />
                </Stack>

                <Typography
                  component="h3"
                  sx={{ fontFamily: fontHeading, fontSize: "22px", fontWeight: "bold", mb: 1 }}
                >
                  {project.title}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{ display: "block", color: "secondary.main", mb: 2, letterSpacing: "0.02em" }}
                >
                  {project.partner}
                </Typography>

                <Typography variant="body2" sx={{ fontSize: "15px", lineHeight: 1.65, opacity: 0.9 }}>
                  {project.description}
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    mt: 2,
                    color: "rgba(255,255,255,0.55)",
                    letterSpacing: "0.03em",
                    lineHeight: 1.7,
                  }}
                >
                  {project.stack}
                </Typography>

                {project.links.length > 0 && (
                  <Stack direction="row" spacing={1.5} sx={{ mt: "auto", pt: 3, flexWrap: "wrap", gap: 1.5 }}>
                    {project.links.map(({ label, href }) => (
                      <Button
                        key={href}
                        variant="contained"
                        color="secondary"
                        size="small"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ textTransform: "none" }}
                      >
                        {label}
                      </Button>
                    ))}
                  </Stack>
                )}
              </ProjectCard>
            </Grid2>
          ))}
        </Grid2>
      </Container>
    </StyledProjects>
  );
};

export default Projects;
