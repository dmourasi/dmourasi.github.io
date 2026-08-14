import { Box, Container, Grid2, Link, Stack, Typography } from "@mui/material";
import { styled } from "@mui/system";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import CheckIcon from "@mui/icons-material/Check";
import SectionHeading from "../../../../components/SectionHeading/SectionHeading";
import { fontHeading } from "../../../../theme";

const StyledContact = styled("section")({
  backgroundColor: "#0a0a0a",
  paddingTop: "96px",
  paddingBottom: "64px",
});

const ServiceCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  border: "1px solid rgba(255,255,255,0.06)",
  borderRadius: "12px",
  padding: "22px",
  height: "100%",
}));

const SERVICES = [
  {
    title: "Statistical analysis for research",
    body: "Study design, model selection, and analysis for papers, theses, and grant reports — including multivariate methods, mixed models, and structural equation modelling.",
  },
  {
    title: "Environmental & risk assessment",
    body: "Water, soil, and sediment data analysis, spatial modelling, and risk mapping for environmental monitoring and impact studies.",
  },
  {
    title: "Bioinformatics & ML pipelines",
    body: "Reproducible pipelines in R and Python for biological and clinical datasets, from data cleaning to predictive modelling and validation.",
  },
  {
    title: "Review & second opinion",
    body: "Independent review of an existing analysis, reviewer responses on statistical methods, and reproducibility audits of published results.",
  },
];

const Contact = () => {
  return (
    <StyledContact>
      <Container maxWidth="lg">
        <SectionHeading
          title="Work With Me"
          subtitle="I take on consulting projects, research partnerships, and academic collaborations. Tell me about your data and what you need to answer — I will reply with a scope and a realistic timeline."
        />

        <Grid2 container spacing={3} sx={{ mb: 7 }}>
          {SERVICES.map(({ title, body }) => (
            <Grid2 key={title} size={{ xs: 12, sm: 6 }}>
              <ServiceCard>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <CheckIcon sx={{ color: "secondary.main", fontSize: 22, mt: "2px" }} />
                  <Box>
                    <Typography
                      component="h3"
                      sx={{ fontFamily: fontHeading, fontWeight: "bold", fontSize: "17px", color: "primary.contrastText", mb: 1 }}
                    >
                      {title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "primary.contrastText", opacity: 0.8, lineHeight: 1.6 }}>
                      {body}
                    </Typography>
                  </Box>
                </Stack>
              </ServiceCard>
            </Grid2>
          ))}
        </Grid2>

        <Stack spacing={2} alignItems="center">
          <Stack direction="row" spacing={1.5} alignItems="center">
            <EmailIcon sx={{ color: "secondary.main" }} />
            <Link
              href="mailto:dmouraslv@gmail.com?subject=Consulting%20enquiry"
              color="secondary"
              underline="hover"
              sx={{ fontSize: "1.15rem", fontWeight: 500 }}
            >
              dmouraslv@gmail.com
            </Link>
          </Stack>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <LinkedInIcon sx={{ color: "secondary.main" }} />
            <Link
              href="https://www.linkedin.com/in/daniel-moura-m-sc-a6b82b144/"
              target="_blank"
              rel="noopener noreferrer"
              color="secondary"
              underline="hover"
              sx={{ fontSize: "1rem" }}
            >
              linkedin.com/in/daniel-moura
            </Link>
          </Stack>
          <Typography variant="body2" sx={{ color: "primary.contrastText", opacity: 0.6, pt: 1, textAlign: "center" }}>
            Based in Recife, Brazil · currently in Sapporo, Japan · working remotely with partners worldwide
          </Typography>
        </Stack>

        <Box
          component="footer"
          sx={{
            mt: 8,
            pt: 3,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            textAlign: "center",
          }}
        >
          <Typography variant="caption" sx={{ color: "primary.contrastText", opacity: 0.45 }}>
            © {new Date().getFullYear()} Daniel Moura
          </Typography>
        </Box>
      </Container>
    </StyledContact>
  );
};

export default Contact;
