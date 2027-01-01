import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiCode, FiPenTool, FiBox, FiArrowUpRight } from "react-icons/fi";
import { handleTilt, resetTilt } from "../animated/tilt";

const groups = [
  { id: "build", title: "Development", icon: FiCode, description: "Responsive components, accessible markup and interfaces built to work across devices.", items: [
    ["React.js", "Component-driven interfaces"], ["JavaScript", "Interaction and application logic"], ["HTML", "Semantic structure"], ["CSS", "Responsive styling"], ["Tailwind CSS", "Design systems and layouts"]
  ] },
  { id: "design", title: "Design", icon: FiPenTool, description: "From a rough concept to polished screens: hierarchy, wireframes and thoughtful user flows.", items: [
    ["Figma", "Wireframes and prototypes"], ["UI design", "Visual hierarchy and systems"], ["UX design", "User flows and usability"], ["Web design", "Responsive digital experiences"]
  ] },
  { id: "motion", title: "Motion & 3D", icon: FiBox, description: "Motion with purpose, tactile feedback and playful three-dimensional experiments.", items: [
    ["GSAP", "Scroll and timeline animations"], ["Framer Motion", "Component interactions"], ["Three.js", "Interactive 3D scenes"], ["Spline", "3D visual exploration"]
  ] },
];

export default function Skills() {
  const [active, setActive] = useState("build");
  const reduced = useReducedMotion();
  const group = groups.find(item => item.id === active);
  return (
    <div className="pv-container skills-section">
      <div className="pv-section-head">
        <div><p className="pv-eyebrow"><span /> Skill Shop</p><h2 id="skills-title" className="pv-display">My digital toolkit<span>.</span></h2></div>
        <p>Three connected disciplines. Choose one to explore the tools and techniques I work with.</p>
      </div>
      <div className="skill-tabs" aria-label="Filter skills">
        {groups.map(({ id, title, icon: Icon }) => <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}><Icon aria-hidden="true" /> {title}<FiArrowUpRight className="skill-tab-arrow" aria-hidden="true" /></button>)}
      </div>
      <div className="skill-description" aria-live="polite"><p>{group.description}</p></div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} className="skills-grid" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .22 }}>
          {group.items.map(([name, summary]) => <article key={name} className="skill-tile pv-tilt" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
            <div className="skill-tile-icon"><group.icon aria-hidden="true" /></div>
            <h3>{name}</h3><p>{summary}</p>
          </article>)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
