import { Box, Container, Link, Stack, Typography } from "@mui/material";
import { styled } from "@mui/system";
import EmailIcon from "@mui/icons-material/Email";

const StyledContact = styled("div")({
  backgroundColor: "#000",
  paddingTop: "100px",
  paddingBottom: "100px",
});

const ContactRow = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
});

const Contact = () => {
  return (
    <StyledContact>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          color="primary.contrastText"
          sx={{ fontFamily: "Nexa", textAlign: "center", marginBottom: "20px" }}
        >
          Contact
        </Typography>
        <Typography
          variant="body1"
          color="primary.contrastText"
          sx={{ textAlign: "center", marginBottom: "48px", fontSize: "1.1rem", opacity: 0.85 }}
        >
          For consulting projects, research partnerships, or academic collaborations,
          feel free to reach out directly:
        </Typography>

        <Stack spacing={3} alignItems="center">
          <ContactRow>
            <EmailIcon sx={{ color: "secondary.main" }} />
            <Link
              href="mailto:dmouraslv@gmail.com"
              color="secondary"
              underline="hover"
              sx={{ fontSize: "1rem", fontFamily: "Avenir Next" }}
            >
              dmouraslv@gmail.com
            </Link>
          </ContactRow>
        </Stack>
      </Container>
    </StyledContact>
  );
};

export default Contact;
