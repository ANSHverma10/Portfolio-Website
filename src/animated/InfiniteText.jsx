import React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame
} from "framer-motion";
import { useRef } from "react";
import { wrap } from "@motionone/utils";
import PropTypes from "prop-types";

function ParallaxText({ children, baseVelocity = 100 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 100
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  // Increase the range for the wrap to reduce glitches
  const x = useTransform(baseX, (v) => `${wrap(-10, -50, v)}%`);

  const directionFactor = useRef(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="parallax absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none font-extralight">
      <motion.div className="scroller flex whitespace-nowrap" style={{ x }}>
        {/* Increase the spacing between text to smooth out the animation */}
        <span className="text-9xl text-gray-300 opacity-40 mx-4">{children}</span>
        <span className="text-9xl text-gray-300 opacity-40 mx-4">{children}</span>
        <span className="text-9xl text-gray-300 opacity-40 mx-4">{children}</span>
        <span className="text-9xl text-gray-300 opacity-40 mx-4">{children}</span>
        <span className="text-9xl text-gray-300 opacity-40 mx-4">{children}</span>
      </motion.div>
    </div>
  );
}

ParallaxText.propTypes = {
  children: PropTypes.string.isRequired,
  baseVelocity: PropTypes.number
};

const InfiniteText = () => {
  return (
    <ParallaxText baseVelocity={-5}>Ansh Verma - </ParallaxText>
  );
};

export default InfiniteText;
