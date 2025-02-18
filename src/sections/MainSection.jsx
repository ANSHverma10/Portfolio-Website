import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import Navbar from "../components/NavBar";
import headerImage from "../assets/images/headerimage.jpg";
import "./MainSection.css";
import { getCollapseUtilityClass } from "@mui/material";

const MainSection = () => {
  const [currentState, setCurrentState] = useState(0); // State to track transitions
  const textLinesRef = useRef([]); // Ref for text lines

  useEffect(() => {
    // Initial state transitions
    const firstTransition = setTimeout(() => setCurrentState(1), 350);
    const secondTransition = setTimeout(() => setCurrentState(2), 1450);

    return () => {
      clearTimeout(firstTransition);
      clearTimeout(secondTransition);
    };
  }, []);

  useEffect(() => {
    if (currentState === 2) {
      // GSAP animation for text reveal with a gentle curve and smart animation
      gsap.fromTo(
        textLinesRef.current,
        { opacity: 0, y: 100 }, // Initial state (hidden below and transparent)
        {
          opacity: 1,
          y: 0,
          duration: 0.8, // Setting the duration to 800ms
          stagger: 0.2, // Delay between animations for each line
          ease: "power1.out", // Gentle curve with acceleration toward the end
        }
      );
    }
  }, [currentState]);

  // const myText = new SplitType('h1')
  // gsap.to()

  return (
    <>
      <div className="font-poppins relative h-screen w-full">
        {/* Navbar fades in after the third state */}
        <div
          className={`navbar ${
            currentState === 2 ? "opacity-100" : "opacity-0"
          } transition-opacity duration-[800ms] fixed top-0 w-full z-50`}
        >
          <Navbar />
        </div>

        <div className="h-screen max-sm:m-[-100px] flex justify-center items-center bg-[#0b0a0a] relative ">
          {/* Image transition from full screen to a smaller rounded square */}
          <div
            className={` background-element
            absolute z-10 transition-transform ease-in-out
            ${currentState === 0 ? "scale-[5]" : ""} 
            ${currentState === 1 ? "scale-[1.7]" : ""} 
            ${currentState === 2 ? "scale-[1.4]" : ""}
            ${currentState === 0 ? "opacity-100" : "opacity-0"} 
            ${currentState === 1 ? "opacity-100" : ""} 
            ${currentState === 2 ? "opacity-70" : ""}
            duration-[1000ms] ${
              currentState === 1 ? "duration-[1000ms]" : "duration-[800ms]"
            } 
            rounded-[20px]
              `}
              style={{
                backgroundImage: `url(${headerImage})`,

              }}


          ></div>

          {/* Main Text */}
          <div
            className={`absolute items-center text-center space-y-7 text-white font-bold transition-opacity ease-in-out duration-[800ms] ${
              currentState === 2 ? "opacity-100" : "opacity-0"
            } z-20`}
          >
            <h1
              className="text-[9vw] font-bold leading-none max-sm:text-[4rem]"
              ref={(el) => (textLinesRef.current[0] = el)} // Add ref to each text line
            >
              HEY I'M ANSH
            </h1>
            <h1
              className="text-[9vw] font-bold leading-none text-transparent stroke-white max-sm:text-[4rem]"
              ref={(el) => (textLinesRef.current[1] = el)} // Add ref to each text line
            >
              HEY I'M ANSH
            </h1>
            <h1
              className="text-[9vw] font-bold leading-none max-sm:text-[4rem]"
              ref={(el) => (textLinesRef.current[2] = el)} // Add ref to each text line
            >
              HEY I'M ANSH
            </h1>
          </div>

          {/* Scroll down indicator */}
          {currentState === 2 && (
            <div
              className="scr-txt relative bottom-2 rotate-90 text-white font-extralight  text-[12px] tracking-wider z-20"
            >
              Scroll Down
            </div>
          )}
        </div>
      </div>

     
    </>
  );
};

export default MainSection;
