import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ScrollContext } from "./scrollNavigation";

// children is an arbitrary React node; this project does not declare PropTypes.
// eslint-disable-next-line react/prop-types
export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lenis = null;

    function stop() {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    }

    function start() {
      stop();
      if (reduced.matches) return;
      lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      function raf(time) {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      }
      frame = requestAnimationFrame(raf);
    }

    start();
    reduced.addEventListener("change", start);
    return () => {
      reduced.removeEventListener("change", start);
      stop();
    };
  }, []);

  const scrollToSection = useCallback((id, { immediate = false } = {}) => {
    const target = document.getElementById(id);
    if (!target) return false;
    if (lenisRef.current) {
      // A route change can replace the page before the ResizeObserver runs.
      if (immediate) lenisRef.current.resize();
      lenisRef.current.scrollTo(target, { immediate, offset: -100 });
    } else {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
    return true;
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const id = location.state?.scrollTo || location.hash.slice(1);
      if (id && scrollToSection(id, { immediate: true })) return;
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(0, { immediate: true });
      } else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.hash, location.state, scrollToSection]);

  return (
    <ScrollContext.Provider value={scrollToSection}>
      {children}
    </ScrollContext.Provider>
  );
}
