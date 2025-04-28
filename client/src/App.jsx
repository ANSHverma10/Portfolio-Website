import { useEffect, useState } from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import { animate, motion, useScroll } from "framer-motion";

//sections import
import MainSection from "./sections/MainSection";
import Motto from "./sections/Motto";
// import InfiniteText from "./animated/InfiniteText";
import AboutMe from "./sections/AboutMe";
import Skills from "./sections/Skiills";
import Project from "./sections/Project";
import smoothscroll from "smoothscroll-polyfill";
import ContactMe from "./sections/ContactMe";
// import Resume from "./pages/Resume";

function App() {
  const { scrollYProgress } = useScroll();

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMottoHovered, setIsMottoHovered] = useState(false);

  useEffect(() => {
    smoothscroll.polyfill(); // Polyfill for smooth scrolling behavior
  }, []);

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

      <main >
        <section className="min-h-screen">
          <MainSection />
        </section>

        <section className="min-h-screen flex items-center justify-center bg-dark">
          <div className="relative z-10">
            <Motto setIsMottoHovered={setIsMottoHovered} />
          </div>
          {/* <div className="absolute top-3/4 inset-0 z-0 overflow-hidden max-sm:hidden">
            <InfiniteText />
          </div> */}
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
      </main>
      
    </>
  );
}

export default App;
