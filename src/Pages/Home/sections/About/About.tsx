import { Box, Container, Grid2, styled, Typography, IconButton, Stack } from "@mui/material";
import Portrait from "../../../../assets/imagens/photo.jpg";
import StyledButton from "../../../../components/StyledButton/StyledButton";
import SectionHeading from "../../../../components/SectionHeading/SectionHeading";
import { Instagram, LinkedIn, GitHub } from "@mui/icons-material";
import OrcidIcon from './icon/orcid.webp';
import MediumIcon from './icon/medium.webp';

const StyledAbout = styled("section")({
  backgroundColor: "#000",
  paddingTop: "96px",
  paddingBottom: "96px",
});

const StyledImg = styled("img")(({ theme }) => ({
  width: "100%",
  maxWidth: "320px",
  // height:auto is required: the width/height HTML attributes (kept for CLS)
  // become presentational hints, and a non-auto height makes aspect-ratio a no-op.
  height: "auto",
  aspectRatio: "1 / 1",
  objectFit: "cover",
  borderRadius: "50%",
  border: `5px solid ${theme.palette.secondary.main}`,
}));

const PROFILES = [
  { label: "Currículo Lattes", href: "https://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=K4447453D6" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=WBGFXcUAAAAJ&hl=pt-BR" },
  { label: "Web of Science", href: "https://www.webofscience.com/wos/author/record/P-2744-2018" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daniel-moura-m-sc-a6b82b144/", icon: <LinkedIn sx={{ fontSize: 34 }} /> },
  { label: "GitHub", href: "https://github.com/dmourasi", icon: <GitHub sx={{ fontSize: 34 }} /> },
  { label: "ORCID", href: "https://orcid.org/0000-0002-5800-8190", icon: <Box component="img" src={OrcidIcon} alt="" width={30} height={30} /> },
  { label: "Medium", href: "https://medium.com/@dmouraslv", icon: <Box component="img" src={MediumIcon} alt="" width={30} height={30} /> },
  { label: "Instagram", href: "https://www.instagram.com/daniel_forense/", icon: <Instagram sx={{ fontSize: 34 }} /> },
];

const About = () => {
  return (
    <StyledAbout>
      <Container maxWidth="lg">
        <SectionHeading title="About Me" />

        <Grid2 container spacing={6} alignItems="center">
          {/* alignItems: the column is a flex container, so without this the img
              stretches to the text column's height and the circle becomes an ellipse. */}
          <Grid2 size={{ xs: 12, md: 4 }} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <StyledImg src={Portrait} alt="Portrait of Daniel Moura" width={683} height={683} loading="lazy" />
          </Grid2>

          <Grid2 size={{ xs: 12, md: 8 }}>
            <Box sx={{ color: "primary.contrastText", fontSize: "1.05rem" }}>
              <Typography variant="body1" paragraph sx={{ fontSize: "inherit" }}>
                I am a Data Scientist and Bioinformatician specializing in the intersection of rigorous
                statistical modeling and complex biological, environmental, and forensic datasets. My focus
                is on transforming raw scientific data into robust predictive models, scalable pipelines, and
                actionable insights.
              </Typography>

              <Typography variant="body1" paragraph sx={{ fontSize: "inherit" }}>
                Currently, I am a PhD candidate in Applied Statistics at UFRPE (Brazil), advancing my research
                as a Visiting PhD Researcher at Hokkaido University (Japan). Previously, I earned a Master of
                Science from Ghent University (Belgium) and a Bachelor's degree from UFPE (Brazil), which
                included studies at Eötvös Loránd University (Hungary).
              </Typography>

              <Typography variant="body1" sx={{ fontSize: "inherit" }}>
                Technically, my data stack is deeply anchored in R and Python. I specialize in building
                reproducible research workflows and applying advanced analytical frameworks, including machine
                learning architectures, multivariate statistics, spatial modeling, and structural equation
                modeling (SEM). Recently, I have expanded my analytical infrastructure to include LLM integrations
                and autonomous AI agents, enabling advanced workflow automation and intelligent data retrieval.
                I leverage this combined toolset to solve high-complexity data problems across life sciences,
                environmental sciences, forensic biology, and biostatistics.
              </Typography>
            </Box>

            <Grid2 container spacing={2} sx={{ mt: 4 }}>
              {PROFILES.map(({ label, href }) => (
                <Grid2 key={label} size={{ xs: 12, sm: 4 }}>
                  <StyledButton onClick={() => window.open(href, "_blank", "noopener,noreferrer")}>
                    {label}
                  </StyledButton>
                </Grid2>
              ))}
            </Grid2>

            <Stack direction="row" spacing={1} sx={{ mt: 3 }} justifyContent={{ xs: "center", md: "flex-start" }}>
              {SOCIALS.map(({ label, href, icon }) => (
                <IconButton
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  sx={{ color: "primary.contrastText", opacity: 0.7, '&:hover': { opacity: 1, color: "secondary.main" } }}
                >
                  {icon}
                </IconButton>
              ))}
            </Stack>
          </Grid2>
        </Grid2>
      </Container>
    </StyledAbout>
  );
};

export default About;
