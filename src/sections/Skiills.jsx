import React from "react";
import { Reveal } from "../animated/Reveal";
import { RevealC } from "../animated/Reveal copy";
import { skillsData } from "./skillsData";
import "./Skills.css";

const Skills = () => {
  return (
    <div className="w-screen px-4 sm:px-8 font-poppins">
      <div className="text-white font-poppins">
        <h1 className="head tracking-wide text-transparent text-4xl sm:text-6xl m-10 font-bold text-center">
          ---- Skill Shop ----
        </h1>
      </div>

      {Object.keys(skillsData).map((key) => {
        const section = skillsData[key];

        return (
          <div
            key={key}
            className="
              mt-12 
              flex flex-col sm:flex-row 
              sm:justify-center 
              sm:items-start 
              sm:space-x-24 
              space-y-12 sm:space-y-0
            "
          >
            {/* LEFT COLUMN */}
            <div className="w-full sm:w-[45%] text-center sm:text-left sm:pl-20">
              <RevealC>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {section.title}
                </h2>
              </RevealC>

              <hr className="font-bold w-[200px] sm:w-[300px] mx-auto sm:mx-0 mt-4" />

              <p className="font-light mt-6 text-lg sm:text-xl max-w-xl text-white">
                {section.description}
              </p>
            </div>

            {/* RIGHT COLUMN (SKILLS LIST) */}
            <div className="w-full sm:w-[40%] text-center sm:text-left">
              <ul className="space-y-2 text-[30px] sm:text-[50px] font-extrabold leading-tight text-[#A5A5A5]">
                {section.skills.map((skill, index) =>
                  skill === "....................................." ? (
                    <li key={index} className="text-[#0B0A0A]">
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
