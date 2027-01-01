import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "./App.css";

import MainSection from "./sections/MainSection";
import Motto from "./sections/Motto";
import AboutMe from "./sections/AboutMe";
import Skills from "./sections/Skiills";
import Project from "./sections/Project";
import ContactMe from "./sections/ContactMe";
import Blog from "./pages/Blog";
import SmoothScroll from "./animated/SmoothScroll";
import PortfolioCursor from "./animated/PortfolioCursor";

function AppContent() {
  return (
    <SmoothScroll>
      <PortfolioCursor />
      <main>
        <Routes>
          <Route path="/" element={
            <>
              <section className="min-h-screen">
                <MainSection />
              </section>

              <section id="motto" className="min-h-screen flex items-center justify-center bg-dark">
                <div className="relative z-10" data-cursor="motto">
                  <Motto />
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
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppContent />
      </Router>
    </MotionConfig>
  );
}
