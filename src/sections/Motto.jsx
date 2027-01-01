import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDownRight } from "react-icons/fi";
import { useScrollNavigation } from "../animated/scrollNavigation";

export default function Motto() {
  const reduced = useReducedMotion();
  const scroll = useScrollNavigation();
  return (
    <div className="pv-container intro-section">
      <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55 }} className="intro-layout">
        <div>
          <p className="pv-eyebrow"><span /> My approach</p>
          <h2 className="pv-display intro-heading">Good design feels right.<br /> <span>Great code makes it work.</span></h2>
        </div>
        <div className="intro-aside">
          <p>I bring design and development together to create digital experiences that look thoughtful, feel intuitive and work beautifully.</p>
          <button className="pv-text-link" onClick={() => scroll("about")}>A little about me <FiArrowDownRight aria-hidden="true" /></button>
        </div>
      </motion.div>
      <div className="intro-principles">
        {[
          ["Design with intent", "Clear, purposeful experiences with the user at the centre."],
          ["Build with care", "Responsive, maintainable interfaces that perform."],
          ["Make it move", "Interaction and motion that add character, not friction."],
        ].map(([heading, copy]) => <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>)}
      </div>
    </div>
  );
}
