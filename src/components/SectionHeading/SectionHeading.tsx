import { Box, Typography } from "@mui/material";
import { fontHeading } from "../../theme";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

/** Shared section title: heading + green rule + optional subtitle. */
const SectionHeading = ({ title, subtitle, align = "center" }: SectionHeadingProps) => (
  <Box sx={{ mb: 6, textAlign: align }}>
    <Typography
      variant="h2"
      color="primary.contrastText"
      sx={{ fontFamily: fontHeading, fontSize: { xs: "2rem", md: "2.75rem" } }}
    >
      {title}
    </Typography>
    <Box
      sx={{
        width: 72,
        height: 4,
        backgroundColor: "secondary.main",
        borderRadius: 2,
        mt: 2,
        mb: subtitle ? 3 : 0,
        mx: align === "center" ? "auto" : 0,
      }}
    />
    {subtitle && (
      <Typography
        variant="body1"
        color="primary.contrastText"
        sx={{ opacity: 0.8, maxWidth: 720, mx: align === "center" ? "auto" : 0, fontSize: "1.05rem" }}
      >
        {subtitle}
      </Typography>
    )}
  </Box>
);

export default SectionHeading;
