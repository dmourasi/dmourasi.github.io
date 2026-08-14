import { Box, Container, Grid2, styled, Typography } from "@mui/material";
import Avatar from "../../../../assets/imagens/avatar.jpg";
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import DownloadIcon from '@mui/icons-material/Download';
import StyledButton from "../../../../components/StyledButton/StyledButton";
import { fontHeading } from "../../../../theme";

const StyledHero = styled("section")(({ theme }) => ({
  position: "relative",
  minHeight: "100dvh",
  display: "flex",
  alignItems: "center",
  backgroundColor: theme.palette.primary.main,
  backgroundImage: `url(${Avatar})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  paddingTop: "80px",
  paddingBottom: "48px",
  // Scrim: guarantees WCAG-level contrast for the white text regardless of
  // how bright the photo behind it happens to be.
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(90deg, rgba(20,20,20,0.92) 0%, rgba(20,20,20,0.80) 45%, rgba(20,20,20,0.35) 100%)",
    [theme.breakpoints.down('md')]: {
      background: "rgba(20,20,20,0.82)",
    },
  },
}));

const Hero = () => {
  return (
    <StyledHero>
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid2 container>
          <Grid2 size={{ xs: 12, md: 8 }}>
            <Typography
              color="primary.contrastText"
              component="p"
              variant="h5"
              sx={{ fontFamily: fontHeading, letterSpacing: "0.06em", mb: 1 }}
            >
              Daniel Moura
            </Typography>

            <Typography
              color="primary.contrastText"
              variant="h1"
              fontWeight="bold"
              sx={{
                fontFamily: fontHeading,
                fontSize: { xs: '2.1rem', md: '3.4rem' },
                lineHeight: 1.1,
                mb: 2,
              }}
            >
              Data Scientist &amp; Biostatistician
            </Typography>

            <Typography
              color="primary.contrastText"
              variant="body1"
              sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, mb: 4, maxWidth: '560px', opacity: 0.92 }}
            >
              Statistical modeling and bioinformatics applied to health and the environment.
              Biologist and PhD candidate in Applied Statistics, currently a Visiting
              Researcher at Hokkaido University.
            </Typography>

            <Grid2 container spacing={2} sx={{ maxWidth: { xs: '100%', md: '720px' } }} alignItems="stretch">
              <Grid2 size={{ xs: 12, sm: 4 }}>
                <StyledButton onClick={() => { window.location.href = "mailto:dmouraslv@gmail.com"; }}>
                  <MailOutlineIcon fontSize="small" />
                  Hire for Consulting
                </StyledButton>
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 4 }}>
                <StyledButton
                  onClick={() => { window.open("/Daniel_Moura_CV.pdf", "_blank", "noopener,noreferrer"); }}
                >
                  <DownloadIcon fontSize="small" />
                  Download CV
                </StyledButton>
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 4 }}>
                <StyledButton
                  onClick={() => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                >
                  View Projects
                </StyledButton>
              </Grid2>
            </Grid2>

            <Box sx={{ mt: 4 }}>
              <Typography
                color="primary.contrastText"
                variant="caption"
                sx={{ display: 'block', opacity: 0.75, letterSpacing: '0.05em' }}
              >
                R · Python · Multivariate Analysis · Bioinformatics · Machine Learning
              </Typography>
            </Box>
          </Grid2>
        </Grid2>
      </Container>
    </StyledHero>
  );
};

export default Hero;
