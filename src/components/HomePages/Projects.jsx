import { motion } from "framer-motion";
import { Sparkles, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../../data/content";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

function Projects() {
  return (
    <section
      id="projetos"
      className="scroll-mt-24 py-12 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <SectionHeading kicker="Portfólio" title="Projetos Desenvolvidos" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              variants={staggerItem}
              whileHover={{
                y: -12,
                rotateX: 3,
                rotateY: -3,
                boxShadow:
                  "0px 25px 60px -15px rgba(97, 34, 197, 0.7), 0px 0px 35px rgba(34, 211, 238, 0.3)",
                borderColor: "rgba(168,85,247,0.6)",
              }}
              style={{ transformPerspective: 1000 }}
              className="group relative bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col h-full cursor-default overflow-hidden transition-colors"
            >
              {/* Borda superior animada */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 3 + idx,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
              />

              {/* Glow no hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Sparkle flutuante */}
              <motion.div
                animate={{
                  opacity: [0.3, 1, 0.3],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4 + idx * 0.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-4 right-4 text-cyan-400/60"
              >
                <Sparkles size={14} />
              </motion.div>

              <span className="relative text-[10px] md:text-xs font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-wider mb-2 uppercase">
                {project.tag}
              </span>
              <h3 className="relative text-xl md:text-2xl font-bold mb-3 md:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                {project.title}
              </h3>
              <p className="relative text-sm md:text-base text-gray-400 mb-6 grow">
                {project.description}
              </p>
              <div className="relative flex gap-2 opacity-80 text-xs md:text-sm flex-wrap">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-white/10 border border-white/5 px-3 py-1 rounded-full group-hover:border-purple-500/30 group-hover:bg-purple-500/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Card placeholder extravagante */}
          <motion.div
            variants={staggerItem}
            whileHover={{
              borderColor: "rgba(168,85,247,0.6)",
              boxShadow: "0px 15px 40px -10px rgba(97, 34, 197, 0.5)",
            }}
            className="group relative border border-dashed border-white/20 rounded-2xl p-6 md:p-8 flex flex-col h-full items-start justify-center gap-3 text-gray-400 overflow-hidden transition-colors"
          >
            {/* Orb interno */}
            <motion.div
              animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-purple-600/20 blur-[80px] pointer-events-none"
            />

            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, -8, 8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-[0_0_25px_rgba(97,34,197,0.5)]"
            >
              <Rocket size={22} />
            </motion.div>
            <h3 className="relative text-lg md:text-xl font-bold text-white bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Novo projeto a caminho
            </h3>
            <p className="relative text-sm md:text-base">
              Estamos desenvolvendo novas soluções. Em breve, mais novidades por
              aqui.
            </p>

            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative mt-2 flex items-center gap-2 text-xs font-bold text-cyan-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]" />
              EM BREVE
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Projects;
