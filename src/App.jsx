import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "./App.css";
import "./PortfolioV2.css";
import MainSection from "./sections/MainSection";
import Motto from "./sections/Motto";
import AboutMe from "./sections/AboutMe";
import Skills from "./sections/Skiills";
import Project from "./sections/Project";
import ContactMe from "./sections/ContactMe";
import SmoothScroll from "./animated/SmoothScroll";
import PortfolioCursor from "./animated/PortfolioCursor";
import Companion from "./components/Companion";

function Home() {
  return (
    <SmoothScroll>
      <a className="skip-link" href="#motto">Skip to content</a>
      <PortfolioCursor />
      <main>
        <section id="home" aria-label="Introduction"><MainSection /></section>
        <section id="motto"><Motto /></section>
        <section id="about" aria-labelledby="about-title"><AboutMe /></section>
        <section id="skills" aria-labelledby="skills-title"><Skills /></section>
        <section id="projects" aria-labelledby="projects-title"><Project /></section>
        <section id="Contact-me" aria-labelledby="contact-title"><ContactMe /></section>
      </main>
      <Companion />
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </MotionConfig>
  );
}
