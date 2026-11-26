import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { process } from "../../data/content";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

function Process() {
  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <SectionHeading
          kicker="Como trabalhamos"
          title="Do Problema à Solução"
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {/* Linha horizontal glow decorativa atrás dos cards (desktop) */}
          <motion.div
            animate={{
              backgroundPosition: ["0% 50%", "200% 50%"],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent, #a855f7, #22d3ee, transparent)",
              backgroundSize: "200% 100%",
              boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)",
            }}
          />

          {process.map((item, idx) => (
            <motion.div
              key={item.step}
              variants={staggerItem}
              whileHover={{
                y: -8,
                boxShadow:
                  "0px 15px 40px -10px rgba(97, 34, 197, 0.5), 0px 0px 25px rgba(34, 211, 238, 0.25)",
                borderColor: "rgba(168,85,247,0.5)",
              }}
              className="group relative bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-7 flex flex-col h-full overflow-hidden transition-colors"
            >
              {/* Grid no hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(34,211,238,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.25) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                  maskImage:
                    "radial-gradient(circle at bottom left, black, transparent 70%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at bottom left, black, transparent 70%)",
                }}
              />

              {/* Glow no hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Número gigante com gradiente */}
              <span className="relative text-4xl md:text-5xl font-black bg-gradient-to-br from-purple-500/50 via-fuchsia-500/30 to-cyan-500/50 bg-clip-text text-transparent mb-3 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:drop-shadow-[0_0_25px_rgba(34,211,238,0.7)] transition-all duration-300">
                {item.step}
              </span>
              <h3 className="relative text-base md:text-lg font-bold mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                {item.title}
              </h3>
              <p className="relative text-sm text-gray-400 leading-relaxed">
                {item.description}
              </p>

              {idx < process.length - 1 && (
                <span className="hidden lg:block absolute top-12 -right-4 w-8 h-px bg-gradient-to-r from-cyan-400/60 to-transparent shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Process;
