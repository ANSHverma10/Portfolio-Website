import React from "react";
import { Reveal } from "../animated/Reveal";
import { RevealC } from "../animated/Reveal copy";
import { skillsData } from "./skillsData"; // Import the skills data
import "./Skills.css";

const Skills = () => {
  return (
    <div className="w-screen px-4 sm:px-8 font-poppins">
      <div className="text-white font-poppins">
        {/* Section Title */}
        <h1 className="head tracking-wide text-transparent text-4xl sm:text-6xl m-10 font-bold text-center">
          ---- Skill Shop ----
        </h1>
      </div>

      {/* Dynamically Render Sections */}
      {Object.keys(skillsData).map((key) => {
        const section = skillsData[key];
        return (
          <div
            key={key}
            className="mt-12 space-y-12 sm:flex sm:justify-center sm:items-start sm:space-y-0 sm:space-x-24"
          >
            <div>
              <RevealC>
                <h2 className="text-2xl sm:text-3xl font-bold text-white text-center sm:text-left">
                  {section.title}
                </h2>
              </RevealC>
              <hr className="font-bold w-[200px] sm:w-[300px] mx-auto sm:mx-0 mt-4" />
              <p className="font-light mt-6 text-lg sm:text-xl max-w-xl text-white text-center sm:text-left">
                {section.description}
              </p>
            </div>
            <div className="text-[30px] sm:text-[50px] font-extrabold leading-tight text-[#A5A5A5] text-center sm:text-left">
              <ul className="space-y-2">
                {section.skills.map((skill, index) =>
                  skill === "....................................." ? (
                    <li
                      key={index}
                      className="text-[#0B0A0A]" // Adjust the color to blend with the background
                    >
                      {skill}
                    </li>
                  ) : (
                    <Reveal key={index}>
                      <li>{skill}</li>
                    </Reveal>
                  )
                )}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Skills;
