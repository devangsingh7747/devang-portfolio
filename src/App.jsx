import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundGlow from "./components/BackgroundGlow";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <ScrollToTop />
      <Footer />
    </>
  );
}

export default App;