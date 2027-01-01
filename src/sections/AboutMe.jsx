import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

import image1 from "../assets/images/AboutsectionIMG/img7.jpeg";
import image2 from "../assets/images/AboutsectionIMG/img8.jpeg";
import image5 from "../assets/images/AboutsectionIMG/img8.jpg";
import image3 from "../assets/images/AboutsectionIMG/img9.jpeg";
import image4 from "../assets/images/AboutsectionIMG/meimg3.jpg";


const photos = [image1, image2, image3, image5, image4];

export default function AboutMe() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  function advance(step) {
    setDirection(step);
    setIndex((current) => (current + step + photos.length) % photos.length);
  }
  return (
    <div className="pv-light">
      <div className="pv-container about-layout">
        <div className="about-visual">
          <div className="photo-stage">
            <div className="photo-back photo-back--two" aria-hidden="true" />
            <div className="photo-back photo-back--one" aria-hidden="true" />
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={index}
                src={photos[index]}
                alt={`Ansh Verma, photo ${index + 1}`}
                className="about-photo"
                initial={
                  reduced
                    ? false
                    : { x: direction * 50, opacity: 0, rotate: direction * 5 }
                }
                animate={{ x: 0, opacity: 1, rotate: -2 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { x: direction * -70, opacity: 0, rotate: direction * -8 }
                }
                transition={{ duration: reduced ? 0 : 0.23 }}
                drag={reduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 45)
                    advance(info.offset.x < 0 ? 1 : -1);
                }}
                loading="lazy"
                draggable={false}
              />
            </AnimatePresence>
            <span className="photo-caption">Ansh Verma</span>
          </div>
          <div className="photo-controls">
            <span aria-live="polite">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(photos.length).padStart(2, "0")}{" "}
              <span className="photo-hint">· Swipe or tap arrows</span>
            </span>
            <div>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() => advance(-1)}
              >
                <FiArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() => advance(1)}
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <p className="pv-eyebrow">
            <span /> About me
          </p>
          <h2 id="about-title" className="pv-display">
            A developer.
            <br /> A designer.
            <br />
            <span>A curious human.</span>
          </h2>
          <p className="pv-lead">
            I’m Ansh Verma, a frontend developer and UI/UX designer from India.
            I turn ideas into polished, interactive experiences with React,
            thoughtful design and motion.
          </p>
          <p>
            I enjoy working at the intersection of visual design and engineering
            — from wireframes to responsive, usable interfaces. Beyond the
            screen, you’ll find me sketching portraits, playing football or
            exploring something new.
          </p>
          <div className="about-interests" aria-label="Interests and practice">
            <span>Frontend engineering</span>
            <span>UI/UX</span>
            <span>Creative coding</span>
            <span>Sketching</span>
          </div>
          <a
            className="pv-text-link"
            href="https://www.linkedin.com/in/ansh-verma-7a0257258/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
