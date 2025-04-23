import React, { useRef, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import meimg from "../assets/images/AboutsectionIMG/meimg.png";
import meimg2 from "../assets/images/AboutsectionIMG/meimg2.png";
import meimg3 from "../assets/images/AboutsectionIMG/meimg3.jpg";
import meimg4 from "../assets/images/AboutsectionIMG/meimg4.png";
import meimg5 from "../assets/images/AboutsectionIMG/meimg5.jpg"; // Ensure the path and filename are correct
import mesmallimg from "../assets/images/AboutsectionIMG/mesmallimg.jpg";

const AboutMe = () => {
  const containerRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false); // State to track animation

  return (
    <motion.div
      className="font-p bg-white h-screen space-x-24 max-sm:space-x-0 max-sm:flex-col flex rounded-[50px] items-center justify-center relative"
      ref={containerRef}
      initial={{ scale: 0.8, opacity: 0, y: 200 }}
      whileInView={
        !hasAnimated && {
          scale: 1,
          opacity: 1,
          y: 0,
        }
      }
      onViewportEnter={() => {
        if (!hasAnimated) {
          setHasAnimated(true); // Set animation to true after it runs once
        }
      }}
      transition={{
        type: "spring",
        stiffness: 40,
        mass: 1,
      }}
    >
      <div className="relative w-[30vw] h-auto flex  flex-col max-sm:flex-row justify-center max-md:w-[60vw] max-md:h-auto">
        {/* First Image */}
        <motion.img
          src={meimg5}
          alt="About Me 3"
          className="w-full max-sm:hidden border-[3px] hover:cursor-grab border-black rounded-[100%] absolute"
          drag
          dragTransition={{ type: "spring" }}
          dragConstraints={containerRef}
          dragElastic={1}
          initial={{ scale: 0.4, y: 0, opacity: 0 }}
          animate={{ rotate: 360 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            rotate: {
              repeat: Infinity,
              duration: 14,
              ease: "linear",
            },
            scale: { duration: 0.5, ease: "easeInOut" },
          }}
        />

        {/* Other Images */}
        <motion.img
          src={meimg4}
          alt="About Me 4"
          className="w-full border-[3px] hover:cursor-grab border-black rounded-3xl absolute max-sm:hidden max-md:hidden"
          drag
          dragConstraints={containerRef}
          dragElastic={0.23}
          whileInView={
            hasAnimated
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0.5, scale: 0.9, y: 300 }
          }
          transition={{ type: "spring", stiffness: 100, duration: 0.5 }}
        />
        <motion.img
          src={meimg3}
          alt="About Me 3"
          className="w-full border-[3px] hover:cursor-grab border-black rounded-3xl absolute max-sm:hidden max-md:hidden"
          drag
          dragConstraints={containerRef}
          dragElastic={0.23}
          whileInView={
            hasAnimated
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0.5, scale: 0.9, y: 300 }
          }
          transition={{ type: "spring", stiffness: 100, duration: 0.5 }}
        />
        <motion.img
          src={meimg}
          alt="About Me"
          className="w-full border-[3px] hover:cursor-grab border-black rounded-3xl absolute max-sm:hidden max-md:hidden"
          drag
          dragConstraints={containerRef}
          dragElastic={0.23}
          whileInView={
            hasAnimated
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0.5, scale: 0.9, y: 300 }
          }
          transition={{ type: "spring", stiffness: 100, duration: 1 }}
        />
        <motion.img
          src={meimg2}
          alt="About Me 2"
          className="w-full border-[3px] hover:cursor-grab border-black rounded-3xl absolute max-sm:hidden max-md:hidden"
          drag
          dragConstraints={containerRef}
          dragElastic={0.23}
          whileInView={
            hasAnimated
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0.5, scale: 0.9, y: 300 }
          }
          transition={{ type: "spring", stiffness: 100, duration: 1.5 }}
        />
        {/* the small size image */}
        <div className="max-sm:w-screen max-sm:flex max-sm:justify-center bg-cover mb-8 md:hidden lg:hidden">
          <div className="w-[calc(100%-30px)] h-[300px] overflow-hidden rounded-lg relative">
            <motion.img
              src={mesmallimg}
              alt="About me 6"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Text content */}
      <div className="relative  z-10 text-left max-sm:text-center max-sm:px-4 max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: -100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl max-sm:text-4xl max-sm:mb-4 font-bold max-md:text-5xl"
        >
          A brief intro, who am I??
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, x: 150 }}
          whileInView={
            hasAnimated ? { opacity: 1, x: 0 } : { opacity: 0, x: 150 }
          }
          transition={{ type: "spring", stiffness: 200, duration: 0.7 }}
          className="mt-14 max-sm:mt-4 max-sm:text-lg text-2xl text-left max-sm:text-center max-md:text-xl"
        >
          I am a self-taught frontend developer, web designer, and UI/UX
          enthusiast from India. I specialize in creating modern, interactive
          designs that connect with users. I enjoy helping startups and brands
          bring their digital visions to life ⚡.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 150 }}
          whileInView={
            hasAnimated ? { opacity: 1, x: 0 } : { opacity: 0, x: 150 }
          }
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 10,
            duration: 1.3,
          }}
          className="mt-14 max-sm:mt-4 max-sm:text-lg text-2xl text-left max-sm:text-center max-md:text-xl"
        >
          When I'm not coding or designing, you'll find me immersed in portrait
          sketching, playing football, exploring the latest in tech, or enjoying
          some anime and reading 📚. Keeping life creative and inspiring is what
          keeps me going.
        </motion.p>
        <motion.div className="mt-9 w-8 h-8 max-sm:hidden" initial={{ y: 0 }}
            whileHover={{
              y: 5,
            }}>
          <a
            href="https://www.linkedin.com/in/ansh-verma-7a0257258/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="relative text-3xl"
            
          >
            <FaLinkedin />
          </a>
        </motion.div>
      </div>
      {/* linkdin icon */}
      {/* Scroll Button */}
      <div className="absolute max-sm:hidden bottom-10 left-[87vw] transform text-black text-[16px] tracking-wider z-20">
        Drag Image to unlock.
      </div>
    </motion.div>
  );
};

export default AboutMe;
