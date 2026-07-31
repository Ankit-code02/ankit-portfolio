import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import TechRibbon from "./components/sections/TechRibbon";
import Projects from "./components/sections/Projects";
import About from "./components/sections/About";
import SectionDivider from "./components/common/SectionDivider";
import Skills from "./components/sections/Skills";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Achievements from "./components/Achievements/Achievements";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
export default function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <TechRibbon />

      <SectionDivider number="02" title="SYSTEM PROFILE" />

      <About />

      <SectionDivider number="03" title="TECH STACK" />

      <Skills />

      <SectionDivider number="04" title="FEATURED PROJECTS" />

      <Projects />

      <SectionDivider number="05" title="EXPERIENCE" />

      <Experience />

      <SectionDivider number="06" title="EDUCATION" />

      <Education />

      <SectionDivider number="07" title="ACHIEVEMENTS" />

      <Achievements />

      <SectionDivider number="08" title="CONTACT" />

      <Contact />

      <Footer />
    </>
  );
}