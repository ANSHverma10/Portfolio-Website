import { motion, useReducedMotion } from "framer-motion";

const lines = [
  ["Crafting seamless digital Experiences", "that engage, empower, and elevate", "through design and innovation."],
  ["Because life's too short for boring", "websites!"],
];

export default function Motto() {
  const reduced = useReducedMotion();
  return (
    <div className="relative w-full max-w-5xl mx-auto px-6 md:px-10 text-white font-poppins text-left space-y-16 md:space-y-24">
      {lines.map((group, index) => (
        <motion.div
          key={index}
          className="space-y-2 md:space-y-5"
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : 0.1 } } }}
        >
          {group.map(line => (
            <div key={line} className="overflow-hidden py-1">
              <motion.p
                className="text-3xl md:text-5xl font-bold leading-tight md:leading-relaxed"
                variants={{
                  hidden: { opacity: 0, y: reduced ? 0 : "100%" },
                  visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {line}
              </motion.p>
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
