import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { FiDownload } from "react-icons/fi"; // Import download icon

const Navbar = () => {
  const [isHover, setIsHover] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const ref = useRef(null);
  const contactRef = useRef(null);
  const [contactPosition, setContactPosition] = useState({ x: 0, y: 0 });

  const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;

  const mouseMOve = (e) => {
    if (!isDesktop) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const mouseLeave = () => {
    if (!isDesktop) return;
    setPosition({ x: 0, y: 0 });
  };

  const handleContactMove = (e) => {
    if (!isDesktop) return;
    const { clientX, clientY } = e;
    const { width, height, left, top } =
      contactRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setContactPosition({ x, y });
  };

  const handleContactLeave = () => {
    if (!isDesktop) return;
    setContactPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <div className="relative flex items-center justify-between font-poppins font-extralight px-7 py-5 md:px-10 lg:px-40 rounded-xl">
      <div className="absolute inset-0 bg-transparent rounded-xl"></div>

      {/* Navbar Brand */}
      <a
        href="/"
        className="relative z-10 text-white text-lg md:text-2xl lg:text-[28px] m-3 md:m-5 lg:m-7 font-bold transition-all ease-in duration-300"
      >
        Ansh V
      </a>

      {/* Navbar Links and Contact Button */}
      <div className="relative z-10 flex items-center gap-6 md:gap-10 lg:gap-14">
        {/* Projects Link */}
        <motion.div className="flex gap-4 md:gap-6 lg:gap-9 max-sm:hidden max-sm:pt-6">
          <a
            href="#projects"
            className="relative text-white font-extralight text-sm md:text-lg lg:text-[19px] group"
            onMouseMove={mouseMOve}
            onMouseLeave={mouseLeave}
            ref={ref}
          >
            <motion.span
              animate={{ x, y }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="inline-block"
            >
              Projects
            </motion.span>
          </a>
        </motion.div>

        {/* Resume Download button */}
        <a
          href="/ANSH VERMA_resumer.pdf"
          download
          className="relative text-white font-extralight text-lg md:text-lg lg:text-[19px] group flex items-center gap-1 hover:underline transition-all duration-200 ease-in-out"
        >
          <FiDownload className="text-white text-base md:text-lg" />
          Resume
        </a>

        
        {/* Contact Button with Magnetic Effect (Desktop Only) */}
        <motion.div
          className="buttonContainer"
          ref={contactRef}
          onMouseEnter={() => {
            if (isDesktop) setIsHover(true);
          }}
          onMouseLeave={() => {
            if (isDesktop) {
              setIsHover(false);
              handleContactLeave();
            }
          }}
          onMouseMove={(e) => {
            if (isDesktop) handleContactMove(e);
          }}
          animate={{
            x: isDesktop ? contactPosition.x : 0,
            y: isDesktop ? contactPosition.y : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <motion.div
            className="circle"
            animate={{ scale: isDesktop && isHover ? 100 : 1 }}
            transition={{ ease: "easeIn", duration: 0.2 }}
          ></motion.div>
          <a href="#Contact-me">
            <motion.button
              className="title"
              animate={{
                x: isHover && isDesktop ? -8 : 8,
                color: isHover && isDesktop ? "#fff" : "",
              }}
            >
              Contact ME
            </motion.button>
          </a>
          <motion.div
            className="iconContainer"
            animate={{ x: isHover && isDesktop ? 0 : 24 }}
          >
            <ArrowRightIcon className="icon" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Navbar;
