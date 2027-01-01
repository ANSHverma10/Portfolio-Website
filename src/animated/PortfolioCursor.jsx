import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function PortfolioCursor() {
  const x = useMotionValue(-150);
  const y = useMotionValue(-150);
  const springX = useSpring(x, { stiffness: 650, damping: 42, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 650, damping: 42, mass: 0.45 });
  const [mode, setMode] = useState("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastMode = "default";
    let shown = false;

    function hide() {
      shown = false;
      setVisible(false);
    }

    function move(event) {
      if (event.pointerType !== "mouse" || !finePointer.matches || reduced.matches) {
        if (shown) hide();
        return;
      }
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest("input, textarea, select, [contenteditable]")) { if (shown) hide(); return; }
      const nextMode = target?.closest("[data-cursor]")?.dataset.cursor ||
        (target?.closest("a, button, input, textarea, select") ? "interactive" : "default");
      if (nextMode !== lastMode) {
        lastMode = nextMode;
        setMode(nextMode);
      }
      if (!shown) {
        springX.jump(event.clientX);
        springY.jump(event.clientY);
        shown = true;
        setVisible(true);
      }
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    finePointer.addEventListener("change", hide);
    reduced.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      finePointer.removeEventListener("change", hide);
      reduced.removeEventListener("change", hide);
    };
  }, [x, y, springX, springY]);

  const size = mode === "project" ? 78 : mode === "interactive" ? 22 : 13;
  return (
    <motion.div aria-hidden="true" className={`portfolio-cursor ${mode === "project" ? "portfolio-cursor--project" : ""}`} style={{ x: springX, y: springY }}>
      <motion.div
        className={`portfolio-cursor__dot ${mode === "project" ? "portfolio-cursor__project" : ""}`}
        initial={false}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0, scale: visible ? 1 : 0.4 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      >
        {mode === "project" && <span className="portfolio-cursor-label">View <FiArrowUpRight aria-hidden="true" /></span>}
      </motion.div>
    </motion.div>
  );
}
