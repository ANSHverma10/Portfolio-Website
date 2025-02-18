import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useInView } from "framer-motion";
import pimg1 from "../assets/images/ProjectIMG/pimg1.png";
import { Reveal } from "../animated/Reveal";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import "./Project.css";
import "./Skills.css";

const Project: React.FC = () => {
  const [isHover, setIsHover] = useState(false);
  const cursorSize = 100;

  const ref = useRef(null);
  const isinView = useInView(ref);

  useEffect(() => {
    console.log("is in view", isinView);
  }, [isinView]);

  const mousePosition = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const manageMouseMove = (e: MouseEvent) => {
    mousePosition.x.set(e.clientX - cursorSize / 2);
    mousePosition.y.set(e.clientY - cursorSize / 2);
  };

  useEffect(() => {
    window.addEventListener("mousemove", manageMouseMove);
    return () => window.removeEventListener("mousemove", manageMouseMove);
  }, []);

  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const updateScreenSize = () => {
      setIsSmallScreen(window.innerWidth <= 640);
    };

    updateScreenSize();
    window.addEventListener("resize", updateScreenSize);

    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  return (
    <>
      <section
        ref={ref}
        style={{
          background: "0b0a0a",
          transition: "1s background",
        }}
        id="projects"
      >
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

        <div className="flex justify-center w-full h-full mt-24">
          <div className="font-poppins flex flex-col items-start w-[74vw] h-full px-12 max-sm:px-0 ">
            <motion.div
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              className="flex items-center overflow-hidden transition-all duration-300 ease-in-out "
              initial={{ opacity: 1 }}
              whileHover={{ borderRadius: "40px", opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <motion.a
                href="https://t-shirt-customization-ecru.vercel.app/"
                initial={{ opacity: 0, y: -200 }}
                whileInView={{ opacity: 1, y: 0, scale: 1.02 }}
                transition={{ duration: 0.6, type: "tween" }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.img
                  src={pimg1}
                  alt="Project Image"
                  className="w-full h-auto"
                  initial={{ filter: "grayscale(1)" }}
                  whileHover={{ filter: "none" }}
                  transition={{ duration: 0.9 }}
                />
              </motion.a>
            </motion.div>

            <div className="text-white text-left w-full mt-4 flex flex-col items-start">
              <div className="flex mb-6 tracking-wider text-[17px] justify-start items-center gap-5 text-lg">
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="text-[#787878] px-3 py-1 border border-[#787878] rounded-3xl max-sm:text-sm "
                >
                  2024
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="text-[#787878] px-3 py-1 border border-[#787878] rounded-3xl max-sm:text-sm max-sm:w-[290px]"
                >
                  React JS • Tailwind CSS • Three JS
                </motion.p>
              </div>
              <div>
                <Reveal>
                  <h1 className="text-3xl font-bold mb-2">
                    T-shirt Customization
                  </h1>
                </Reveal>
                <Reveal>
                  <p>Front-End Development</p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Project;
