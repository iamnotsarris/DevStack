import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { team } from "../../data/content";
import useMobile from "../../hooks/useIsMobile";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

function Team() {
  const isMobile = useMobile();
  return (
    <section
      id="equipe"
      className="scroll-mt-24 py-12 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto w-full mb-4 md:mb-8"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="relative bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col h-full p-6 sm:p-8 md:p-10 text-center overflow-hidden"
      >
        {/* Orbs de fundo */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute top-0 left-1/4 w-64 h-64 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="hidden md:block absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-cyan-500/15 blur-[100px] pointer-events-none"
        />

        {/* Borda superior animada */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        />

        <div className="relative">
          <SectionHeading kicker="Quem constrói" title="Equipe" />
          <div className="flex flex-wrap justify-center gap-10 md:gap-14">
            {team.map((member, idx) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                whileHover={{ y: -8 }}
                className="group flex flex-col items-center"
              >
                {/* Avatar com glow duplo rotativo */}
                <div className="relative mb-4">
                  {/* Glow cônico rotativo no hover */}
                  {!isMobile && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 6 + idx,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-2 rounded-full opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500"
                      style={{
                        background:
                          "conic-gradient(from 0deg, #a855f7, #22d3ee, #a855f7)",
                      }}
                    />
                  )}
                  {/* Anel de gradiente estático */}
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-cyan-400 p-[2px] shadow-[0_0_25px_rgba(168,85,247,0.5)]"
                  >
                    <div className="w-full h-full bg-black rounded-full flex items-center justify-center overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </motion.div>

                  {/* Badge de status */}
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-cyan-400 border-2 border-black shadow-[0_0_10px_rgba(34,211,238,1)]"
                  />
                </div>

                <h3 className="text-lg md:text-xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                  {member.name}
                </h3>
                <p className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold tracking-wider text-[10px] md:text-xs mt-1 mb-3 uppercase">
                  {member.role}
                </p>
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-[14rem] md:max-w-xs">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Team;
