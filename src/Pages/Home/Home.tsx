import { Box } from "@mui/material";
import NaviBar from "../../components/NaviBar/NaviBar";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Contact from "./sections/Contact/Contact";

// Offsets anchor targets so the fixed navbar never covers a section heading.
const anchor = { scrollMarginTop: "56px" };

const Home = () => {
  return (
    <>
      <NaviBar />
      <Box component="main">
        <Box id="hero" sx={anchor}>
          <Hero />
        </Box>
        <Box id="about" sx={anchor}>
          <About />
        </Box>
        <Box id="skills" sx={anchor}>
          <Skills />
        </Box>
        <Box id="projects" sx={anchor}>
          <Projects />
        </Box>
        <Box id="contact" sx={anchor}>
          <Contact />
        </Box>
      </Box>
    </>
  );
};

export default Home;
