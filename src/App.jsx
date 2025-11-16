import { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import { motion, useScroll } from "framer-motion";


// Sections import
import MainSection from "./sections/MainSection";
import Motto from "./sections/Motto";
import AboutMe from "./sections/AboutMe";
import Skills from "./sections/Skiills";
import Project from "./sections/Project";
import smoothscroll from "smoothscroll-polyfill";
import ContactMe from "./sections/ContactMe";
import Blog from "./pages/Blog";

function AppContent() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMottoHovered, setIsMottoHovered] = useState(false);

  useEffect(() => {
    smoothscroll.polyfill();
    
    // Handle scroll when navigating with state
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", mouseMove);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  const cursorVariants = {
    default: {
      x: isMottoHovered ? mousePosition.x - 100 : mousePosition.x - 14,
      y: isMottoHovered ? mousePosition.y - 100 : mousePosition.y - 14,
      width: isMottoHovered ? "200px" : "28px",
      height: isMottoHovered ? "200px" : "28px",
      mixBlendMode: "difference",
    },
  };

  return (
    <>
      <motion.div 
        className="cursor fixed top-0 left-0 rounded-full bg-white z-1000"
        variants={cursorVariants}
        animate="default"
      ></motion.div>

      <main>
        <Routes>
          <Route path="/" element={
            <>
              <section className="min-h-screen">
                <MainSection />
              </section>

              <section className="min-h-screen flex items-center justify-center bg-dark">
                <div className="relative z-10">
                  <Motto setIsMottoHovered={setIsMottoHovered} />
                </div>
              </section>

              <section>
                <AboutMe />
              </section>
              <section className="mt-[170px]">
                <Skills />
              </section>
              <section id="projects" className="my-[70px]">
                <Project />
              </section>
              <section id="Contact-me" className="mt-[170px]">
                <ContactMe />
              </section>
            </>
          } />

          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;