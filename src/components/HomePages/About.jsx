import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { stats } from "../../data/content";
import useMobile from "../../hooks/useIsMobile";
import {
  fadeUpVariant,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

function About() {
  const isMobile = useMobile();
  return (
    <section
      id="sobre"
      className="scroll-mt-24 py-12 md:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full relative"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="relative bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col h-full p-6 sm:p-8 md:p-10 overflow-hidden"
      >
        {/* Orbs de fundo */}
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute -top-20 -right-20 w-64 h-64 rounded-full bg-purple-600/20 blur-[100px] pointer-events-none"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-cyan-500/15 blur-[110px] pointer-events-none"
        />

        {/* Borda superior animada */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
        />
        <motion.div
          animate={{ x: ["200%", "-100%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        />

        <div className="relative">
          <SectionHeading
            kicker="Quem somos"
            title="Mais Sobre Nós"
            align="left"
          />
          <motion.p
            variants={fadeUpVariant}
            className="text-base md:text-lg text-gray-300 leading-relaxed text-center md:text-left"
          >
            A DevStack nasceu da necessidade de otimizar processos repetitivos e
            transformar ideias complexas em sistemas ágeis. Nosso foco principal
            é utilizar tecnologias modernas e arquiteturas escaláveis para
            entregar não apenas código, mas sim{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              tempo e produtividade
            </span>{" "}
            para os nossos clientes.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-10">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                whileHover={{
                  y: -6,
                  rotateX: 4,
                  rotateY: -4,
                  boxShadow:
                    "0px 15px 40px -10px rgba(97, 34, 197, 0.5), 0px 0px 25px rgba(34, 211, 238, 0.25)",
                  borderColor: "rgba(168,85,247,0.5)",
                }}
                style={{ transformPerspective: 1000 }}
                className="relative flex flex-col items-center md:items-start gap-1 p-4 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 overflow-hidden cursor-default"
              >
                {/* Brilho interno no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-purple-500/20 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {!isMobile && (
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{
                      duration: 2 + idx * 0.3,
                      repeat: Infinity,
                    }}
                    className="absolute top-2 right-2"
                  >
                    <Sparkles size={10} className="text-cyan-400" />
                  </motion.div>
                )}

                <span className="relative text-2xl md:text-3xl font-black bg-gradient-to-br from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                  {stat.value}
                </span>
                <span className="relative text-xs md:text-sm text-gray-400 text-center md:text-left">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
