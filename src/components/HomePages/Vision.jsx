import { motion } from "framer-motion";
import { Zap, Globe } from "lucide-react";
import SectionHeading from "./SectionHeading";
import useMobile from "../../hooks/useIsMobile";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

const visions = [
  {
    icon: Zap,
    title: "Eliminar o Trabalho Manual",
    description: (
      <>
        Automatizando tarefas repetitivas para que nossos clientes possam focar
        no que realmente importa:{" "}
        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
          estratégia e criatividade
        </span>
        .
      </>
    ),
  },
  {
    icon: Globe,
    title: "Acessibilidade Tecnológica",
    description: (
      <>
        Levar soluções de automação, IoT, Sistemas de Gestão e controle
        automáticos na palma da sua mão.{" "}
        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
          Antes restritas a grandes corporações, para negócios de todos os
          tamanhos.
        </span>
      </>
    ),
  },
];

function Vision() {
  const isMobile = useMobile();

  return (
    <section className="py-12 md:py-24 px-4 sm:px-6 max-w-5xl mx-auto w-full relative">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="relative bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col h-full p-6 sm:p-8 md:p-10 overflow-hidden"
      >
        {/* Orb roxo */}
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none"
        />

        {/* Sparkles */}
        {!isMobile &&
          [...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{ left: `${10 + i * 15}%`, top: `${15 + (i % 3) * 25}%` }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.4,
              }}
            >
              <div className="w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]" />
            </motion.div>
          ))}

        <div className="relative">
          <SectionHeading
            kicker="Nossa missão"
            title="O que queremos mudar"
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {visions.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={staggerItem}
                  whileHover={{
                    y: -6,
                    boxShadow:
                      "0px 15px 40px -10px rgba(97, 34, 197, 0.5), 0px 0px 20px rgba(34, 211, 238, 0.2)",
                    borderColor: "rgba(168,85,247,0.4)",
                  }}
                  className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] p-5 md:p-6 rounded-2xl border border-white/10 overflow-hidden transition-colors"
                >
                  {/* Glow no hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Ícone flutuante */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 3 + idx,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center mb-4 text-purple-400 group-hover:text-cyan-400 group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10 transition-all duration-300 shadow-[0_0_20px_rgba(97,34,197,0.2)]"
                  >
                    <Icon size={20} />
                  </motion.div>

                  <h3 className="relative text-lg md:text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                    {v.title}
                  </h3>
                  <p className="relative text-sm md:text-base text-gray-400 leading-relaxed">
                    {v.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Vision;
