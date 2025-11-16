import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import InfiniteText from "../animated/InfiniteText";

const Motto = ({ setIsMottoHovered }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoverEffect, setHoverEffect] = useState([]);
  const mottoRef = useRef(null);

  // Scrolling animations (to be used later)
  const { scrollYProgress } = useScroll();
  const yPos = useTransform(scrollYProgress, [0, 1], [0, -100]); // Adjust values as needed

  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        setIsVisible(entry.isIntersecting);
      });
    },
    { threshold: 0.1 }
  );

  const currentRef = mottoRef.current;

  if (currentRef) observer.observe(currentRef);

  return () => {
    if (currentRef && currentRef instanceof Element) {
      observer.unobserve(currentRef);
    }
  };
}, []);


  

  return (
    <>
    <div className="relative">
      {/* Infinite Text as a background element */}
      

      {/* Motto section */}
      <div
        ref={mottoRef}
        className="relative z-10 md:px-10  text-white font-poppins max-sm:leading-tight text-left space-y-24 max-sm:space-y-6 transition-opacity duration-700"
        onMouseEnter={() => setIsMottoHovered(true)} // Trigger cursor change on hover
        onMouseLeave={() => setIsMottoHovered(false)} // Revert cursor on leave
      >
        <motion.div className="space-y-8 max-sm:space-y-2 max-sm:px-8" style={{ y: yPos }}>
          {/* Add motion to headings */}
          <motion.h1
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y:-100 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-relaxed"
          >
            Crafting seamless digital Experiences
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y:-100 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-relaxed"
          >
            that engage, empower, and elevate
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y:-100 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-relaxed"
          >
            through design and innovation.
          </motion.h1>
        </motion.div>

        <motion.div className="space-y-8 max-sm:space-y-2 max-sm:px-8" style={{ y: yPos }}>
          <motion.h1
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y:-100 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-relaxed"
          >
            Because life's too short for boring
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y:-100}}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold leading-relaxed"
          >
            websites!
          </motion.h1>
        </motion.div>
      </div>
      

    </div>
   
</>
  );
};

export default Motto;
