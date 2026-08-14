import { Box, Container, Grid2, Typography } from "@mui/material";
import { styled } from "@mui/system";
import SectionHeading from "../../../../components/SectionHeading/SectionHeading";
import { fontHeading } from "../../../../theme";

import pythonIcon from './technical/python.webp';
import rIcon from './technical/r_project.webp';
import perlIcon from './technical/perl.webp';
import sqlIcon from './technical/sql.webp';
import scrumIcon from './technical/scrum.webp';
import machineIcon from './technical/machine.webp';

import biostatsIcon from './expertise/biostats.webp';
import computIcon from './expertise/comput.webp';
import enviIcon from './expertise/envi.webp';
import forensicIcon from './expertise/forensic.webp';
import microIcon from './expertise/micro.webp';
import physioIcon from './expertise/physio.webp';

const StyledSkills = styled("section")({
  backgroundColor: "#0a0a0a",
  paddingTop: "96px",
  paddingBottom: "96px",
});

const SkillBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.primary.contrastText,
  padding: "20px 10px",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  fontFamily: fontHeading,
  fontSize: "16px",
  fontWeight: "bold",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)",
  height: "120px",
  border: "1px solid rgba(255,255,255,0.06)",
  transition: "border-color 0.25s ease, transform 0.25s ease",
  "&:hover": {
    borderColor: theme.palette.secondary.main,
    transform: "translateY(-3px)",
  },
  "& img": {
    marginBottom: "8px",
  },
  "& span": {
    fontSize: "17px",
    lineHeight: 1.2,
  },
}));

const TOOLS = [
  { icon: pythonIcon, label: "Python" },
  { icon: rIcon, label: "R" },
  { icon: sqlIcon, label: "SQL" },
  { icon: perlIcon, label: "Perl" },
  { icon: machineIcon, label: "Machine Learning" },
  { icon: scrumIcon, label: "Scrum" },
];

const EXPERTISE = [
  { icon: biostatsIcon, label: "Biostatistics" },
  { icon: computIcon, label: "Computational Biology" },
  { icon: physioIcon, label: "Physiology & Behavior" },
  { icon: enviIcon, label: "Environmental Science" },
  { icon: microIcon, label: "Microbiology" },
  { icon: forensicIcon, label: "Forensic Biology" },
];

const ColumnTitle = ({ children }: { children: string }) => (
  <Typography
    variant="h4"
    color="primary.contrastText"
    sx={{ fontFamily: fontHeading, mb: 3, textAlign: 'center', fontSize: '26px' }}
  >
    {children}
  </Typography>
);

const SkillGrid = ({ items }: { items: { icon: string; label: string }[] }) => (
  <Grid2 container spacing={3}>
    {items.map(({ icon, label }) => (
      <Grid2 key={label} size={{ xs: 6, md: 6 }}>
        <SkillBox>
          <img src={icon} alt="" width="50" height="50" loading="lazy" />
          <span>{label}</span>
        </SkillBox>
      </Grid2>
    ))}
  </Grid2>
);

const Skills = () => {
  return (
    <StyledSkills>
      <Container maxWidth="lg">
        <SectionHeading title="Skills" />

        <Grid2 container spacing={6}>
          <Grid2 size={{ xs: 12, md: 6 }}>
            <ColumnTitle>Tools &amp; Methods</ColumnTitle>
            <SkillGrid items={TOOLS} />
            <Typography
              variant="caption"
              color="primary.contrastText"
              sx={{ display: 'block', mt: 3, textAlign: 'center', opacity: 0.6, lineHeight: 1.8 }}
            >
              tidyverse · ggplot2 · vegan · FactoMineR · lavaan · sf · pandas · scikit-learn ·
              xgboost · geopandas · Google Earth Engine · Quarto · Git
            </Typography>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <ColumnTitle>Expertise Topics</ColumnTitle>
            <SkillGrid items={EXPERTISE} />
            <Typography
              variant="caption"
              color="primary.contrastText"
              sx={{ display: 'block', mt: 3, textAlign: 'center', opacity: 0.6, lineHeight: 1.8 }}
            >
              multivariate analysis · structural equation modeling · spatial modeling ·
              experimental design · reproducible research
            </Typography>
          </Grid2>
        </Grid2>
      </Container>
    </StyledSkills>
  );
};

export default Skills;
