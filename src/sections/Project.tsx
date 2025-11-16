import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useInView } from "framer-motion";
import { Reveal } from "../animated/Reveal";
import { projectdata } from "../sections/Projectdata.js";

import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import "./Project.css";
import "./Skills.css";

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);

  return matches;
};

const Project: React.FC = () => {
  const isSmallScreen = useMediaQuery("(max-width: 640px)");
  const cursorSize = 100;

  const [isHover, setIsHover] = useState(false);
  const mousePosition = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const ref = useRef(null);
  const isinView = useInView(ref);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePosition.x.set(e.clientX - cursorSize / 2);
      mousePosition.y.set(e.clientY - cursorSize / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={ref} id="projects" className="bg-[#0b0a0a] transition-colors duration-1000">
      <div>
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 75 },
            visible: { opacity: 1, y: 0 },
          }}
          initial="hidden"
          animate="visible"
          className="head tracking-wide font-poppins flex my-10 justify-center text-transparent text-6xl font-bold max-sm:text-4xl"
        >
          ---- New Pursuits ----
        </motion.h1>
      </div>

      {!isSmallScreen && (
        <motion.div
          className="cursor"
          initial={false}
          style={{
            x: mousePosition.x,
            y: mousePosition.y,
            width: cursorSize,
            height: cursorSize,
          }}
          animate={{ scale: isHover ? 1 : 0 }}
          transition={{ duration: 0.1, type: "tween" }}
        >
          <ArrowUpRightIcon className="icon-r" />
        </motion.div>
      )}

      <div className="flex justify-center w-full h-full mt-24">
        <div className="font-poppins flex flex-col items-start w-[74vw] h-full px-12 max-sm:px-4 gap-10 md:gap-20">
          {projectdata.map((project, index) => {
            const ProjectWrapper = isSmallScreen ? "div" : motion.div;
            const ProjectImageWrapper = isSmallScreen ? "a" : motion.a;

            return (
              <React.Fragment key={index}>
                <ProjectWrapper
                  onMouseEnter={() => setIsHover(true)}
                  onMouseLeave={() => setIsHover(false)}
                  className="flex items-center overflow-hidden"
                >
                  <ProjectImageWrapper
                    href={project.link}
                    target="blank"
                    rel="noopener noreferrer"
                    {...(!isSmallScreen && {
                      initial: { opacity: 0, y: 100 },
                      whileInView: { opacity: 1, y: 0 },
                      whileHover: { scale: 1.02 },
                      viewport: { once: true },
                      transition: { duration: 0.6 },
                    })}
                  >
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-auto rounded-md md:rounded-xl"
                      {...(!isSmallScreen && {
                        initial: { filter: "grayscale(1)" },
                        whileHover: { filter: "none" },
                        transition: { duration: 0.5 },
                      })}
                    />
                  </ProjectImageWrapper>
                </ProjectWrapper>

                <div className="text-white text-left w-full mt-4 flex flex-col items-start">
                  <div className="flex mb-6 tracking-wider text-[17px] justify-start items-center gap-5 text-lg">
                    <p className="text-[#787878] px-3 py-1 border border-[#787878] rounded-3xl max-sm:text-sm">
                      {project.year}
                    </p>
                    <p className="text-[#787878] px-3 py-1 border border-[#787878] rounded-3xl max-sm:text-sm max-sm:w-[290px]">
                      {project.techStack}
                    </p>
                  </div>
                  <div>
                    <Reveal>
                      <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
                    </Reveal>
                    <Reveal>
                      <p>{project.role}</p>
                    </Reveal>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
