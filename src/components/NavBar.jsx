import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiDownload, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useScrollNavigation } from "../animated/scrollNavigation";
import "./Navbar.css";

// eslint-disable-next-line react/prop-types
function Magnetic({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 22 });
  const springY = useSpring(y, { stiffness: 300, damping: 22 });
  const reduced = useReducedMotion();

  function move(event) {
    if (reduced || event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - left - width / 2) * 0.23);
    y.set((event.clientY - top - height / 2) * 0.23);
  }

  function reset() { x.set(0); y.set(0); }

  return (
    <span className={`portfolio-nav__magnet ${className}`} onPointerMove={move} onPointerLeave={reset}>
      <motion.span style={{ x: springX, y: springY }}>{children}</motion.span>
    </span>
  );
}

// eslint-disable-next-line react/prop-types
function RollingText({ children }) {
  return (
    <span className="portfolio-nav__roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export default function Navbar() {
  const scrollToSection = useScrollNavigation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active,setActive] = useState("");

  useEffect(() => {
    let frame=0;
    function update() {
      setScrolled(window.scrollY > 24);
      const current=["Contact-me","projects","skills","about"].find(id=>document.getElementById(id)?.getBoundingClientRect().top<=160);
      setActive(current||"");
    }
    function schedule() { cancelAnimationFrame(frame); frame=requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll", schedule, { passive:true });
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);};
  }, []);


  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event) { if (event.key === "Escape") setMenuOpen(false); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function goSection(id) {
    setMenuOpen(false);
    scrollToSection(id);
  }

  return (
    <nav className={`portfolio-nav ${scrolled || menuOpen ? "portfolio-nav--solid" : ""}`} aria-label="Main navigation">
      <div className="portfolio-nav__inner">
        <Link to="/" className="portfolio-nav__brand" onClick={(event) => { event.preventDefault(); goSection("home"); }}>Ansh V<span aria-hidden="true" className="nav-dot">.</span></Link>
        <div className="portfolio-nav__desktop">
          <Magnetic><button className="portfolio-nav__link" aria-current={active==="about"?"location":undefined} onClick={() => goSection("about")}><RollingText>About</RollingText></button></Magnetic>
          <Magnetic><button className="portfolio-nav__link" aria-current={active==="skills"?"location":undefined} onClick={() => goSection("skills")}><RollingText>Skills</RollingText></button></Magnetic>
          <Magnetic><button className="portfolio-nav__link" aria-current={active==="projects"?"location":undefined} onClick={() => goSection("projects")}><RollingText>Work</RollingText></button></Magnetic>
          <Magnetic><a href="/ANSH_VERMA_RESUME.pdf" download className="portfolio-nav__link portfolio-nav__resume"><FiDownload aria-hidden="true" /><RollingText>Resume</RollingText></a></Magnetic>
          <Magnetic><button className="portfolio-nav__contact" aria-current={active==="Contact-me"?"location":undefined} onClick={() => goSection("Contact-me")}><span className="portfolio-nav__contact-dot" aria-hidden="true" /><RollingText>Contact</RollingText><FiArrowUpRight aria-hidden="true" /></button></Magnetic>
        </div>
        <button className="portfolio-nav__toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="portfolio-mobile-menu" onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <FiX /> : <FiMenu />}</button>
      </div>
      <div id="portfolio-mobile-menu" className="portfolio-nav__mobile" hidden={!menuOpen}>
        <button aria-current={active==="about"?"location":undefined} onClick={() => goSection("about")}>About</button>
        <button aria-current={active==="skills"?"location":undefined} onClick={() => goSection("skills")}>Skills</button>
        <button aria-current={active==="projects"?"location":undefined} onClick={() => goSection("projects")}>Work</button>
        <a href="/ANSH_VERMA_RESUME.pdf" download onClick={() => setMenuOpen(false)}>Resume <FiDownload aria-hidden="true" /></a>
        <button aria-current={active==="Contact-me"?"location":undefined} onClick={() => goSection("Contact-me")}>Contact <FiArrowUpRight aria-hidden="true" /></button>
      </div>
    </nav>
  );
}
