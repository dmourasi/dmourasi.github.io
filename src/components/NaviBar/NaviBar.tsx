import { AppBar, MenuItem, styled, Toolbar, IconButton, Drawer, Box, Typography } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from "react";
import { fontHeading } from "../../theme";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  minHeight: "48px",
  padding: "0 20px",
  boxShadow: "none",
  backgroundColor: "#303030",
  [theme.breakpoints.down('sm')]: {
    padding: "4px 20px",
  },
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  fontSize: "16px",
  fontFamily: fontHeading,
  padding: "10px 0",
  textAlign: "center",
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  '&:hover': {
    backgroundColor: "#464646",
  },
  [theme.breakpoints.down('sm')]: {
    padding: "10px 0",
    fontSize: "14px",
  },
}));

const StyledDrawer = styled(Drawer)({
  '& .MuiDrawer-paper': {
    backgroundColor: "#333333",
    color: "white",
  },
});

const NaviBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        component="nav"
        aria-label="Main navigation"
        sx={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <StyledToolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            sx={{ display: { xs: "flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            component="button"
            onClick={() => handleScroll("hero")}
            aria-label="Back to top"
            sx={{
              fontFamily: fontHeading,
              fontWeight: "bold",
              fontSize: "16px",
              letterSpacing: "0.08em",
              color: "white",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            DANIEL MOURA
          </Typography>

          <Box sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1, justifyContent: "flex-end" }}>
            {SECTIONS.map(({ id, label }) => (
              <StyledMenuItem key={id} onClick={() => handleScroll(id)} sx={{ flex: "0 0 auto", px: 3 }}>
                {label}
              </StyledMenuItem>
            ))}
          </Box>
        </StyledToolbar>
      </AppBar>

      <StyledDrawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <Box sx={{ width: 250 }} role="presentation">
          {SECTIONS.map(({ id, label }) => (
            <StyledMenuItem key={id} onClick={() => handleScroll(id)}>
              {label}
            </StyledMenuItem>
          ))}
        </Box>
      </StyledDrawer>
    </>
  );
};

export default NaviBar;
