import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "../animated/Reveal";
import { projectdata } from "../sections/Projectdata.js";

import "./Project.css";
import "./Skills.css";

const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
};

const Project: React.FC = () => {
  const isSmallScreen = useMediaQuery("(max-width: 640px)");
  return (
    <section className="bg-[#0b0a0a] transition-colors duration-1000">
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

      <div className="flex justify-center w-full h-full mt-24">
        <div className="font-poppins flex flex-col items-start w-[74vw] h-full px-12 max-sm:px-4 gap-10 md:gap-20">
          {projectdata.map((project, index) => {
            const ProjectWrapper = isSmallScreen ? "div" : motion.div;
            const ProjectImageWrapper = isSmallScreen ? "a" : motion.a;

            return (
              <React.Fragment key={index}>
                <ProjectWrapper
                  className="flex items-center overflow-hidden"
                >
                  <ProjectImageWrapper
                    href={project.link}
                    data-cursor="project"
                    target="_blank"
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
