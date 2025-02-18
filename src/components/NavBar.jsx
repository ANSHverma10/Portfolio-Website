import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightIcon, PhoneIcon } from "@heroicons/react/24/outline";

const Navbar = () => {
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="relative flex items-center justify-between font-poppins font-extralight px-4 py-2 md:px-10 lg:px-52 rounded-xl">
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
        {/* Projects and Resume Links */}
        <div className="flex gap-4 md:gap-6 lg:gap-9 max-sm:hidden max-sm:pt-6">
          <a
            href="#projects"
            className="relative text-white font-extralight text-sm md:text-lg lg:text-[19px] group"
          >
            Projects
            <span className="absolute left-0 bottom-0 h-[2px] w-full bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-450 ease-out group-hover:ease-in-out group-hover:duration-[650ms] group-hover:transform-gpu"></span>
          </a>
          {/* <button className="relative text-white font-extralight text-sm md:text-lg lg:text-[19px] group focus:outline-none">
            Resume
            <span className="absolute left-0 bottom-0 h-[2px] w-full bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-450 ease-out group-hover:ease-in-out group-hover:duration-[650ms] group-hover:transform-gpu"></span>
          </button> */}
        </div>

        {/* Contact Button for Desktop and Phone Icon for Mobile */}
        <div className="relative">
            <div
              className="buttonContainer"
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
            >
              <motion.div
                className="circle"
                animate={{ scale: isHover ? 70 : 1 }}
                transition={{ ease: "easeIn", duration: 0.2 }}
              ></motion.div>
              <a href="#Contact-me">
                <motion.button
                  className="title"
                  animate={{
                    x: isHover ? -8 : 8,
                    color: isHover ? "#fff" : "",
                  }}
                >
                  Contact ME
                </motion.button>
              </a>
              <motion.div
                className="iconContainer"
                animate={{ x: isHover ? 0 : 24 }}
              >
                <ArrowRightIcon className="icon" />
              </motion.div>
            </div>

          
        </div>
      </div>
    </div>
  );
};

export default Navbar;
