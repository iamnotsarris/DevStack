import { motion } from "framer-motion";
import { techStacks } from "../../data/content";

function TechMarquee() {
  return (
    <section className="relative w-full py-8 overflow-hidden flex items-center border-y border-white/5 bg-white/5 [mask-image:_linear-gradient(to_right,transparent_0,_black_10%,_black_90%,transparent_100%)]">
      {/* Glow superior */}
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_15px_rgba(168,85,247,0.9)]"
      />
      {/* Glow inferior */}
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.9)]"
      />

      <motion.div
        className="flex items-center gap-10 md:gap-16 whitespace-nowrap px-8"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ ease: "linear", duration: 35, repeat: Infinity }}
      >
        {[...techStacks, ...techStacks].map((tech, idx) => (
          <motion.img
            key={`${tech.alt}-${idx}`}
            src={tech.src}
            alt={tech.alt}
            width={40}
            height={40}
            loading="lazy"
            decoding="async"
            whileHover={{ scale: 1.15, y: -3 }}
            className="h-8 md:h-10 w-auto opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer object-contain drop-shadow-[0_0_15px_rgba(168,85,247,0)] hover:drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]"
          />
        ))}
      </motion.div>
    </section>
  );
}

export default TechMarquee;
