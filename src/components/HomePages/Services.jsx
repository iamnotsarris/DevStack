import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bot,
  Cpu,
  Code2,
  Workflow,
  ScanFace,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services } from "../../data/content";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

const icons = { Bot, Cpu, Code2, Workflow, ScanFace, LayoutDashboard };

const MotionLink = motion(Link);

function Services() {
  return (
    <section
      id="servicos"
      className="scroll-mt-24 py-12 md:py-24 px-4 sm:px-6 max-w-7xl mx-auto w-full"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <SectionHeading kicker="O que fazemos" title="Nossos Serviços" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => {
            const Icon = icons[service.icon];
            return (
              <MotionLink
                key={service.title}
                to={service.link}
                variants={staggerItem}
                whileHover={{
                  y: -10,
                  boxShadow:
                    "0px 20px 50px -15px rgba(97, 34, 197, 0.6), 0px 0px 30px rgba(34, 211, 238, 0.2)",
                }}
                className="group relative flex flex-col h-full overflow-hidden bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 no-underline text-inherit cursor-pointer transition-all duration-300 hover:border-purple-500/50 hover:bg-black/60"
              >
                {/* Grid decorativo no fundo */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(168,85,247,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.25) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                    maskImage:
                      "radial-gradient(circle at top right, black, transparent 70%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at top right, black, transparent 70%)",
                  }}
                />

                {/* Brilho gradiente no hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Borda superior animada no hover */}
                <motion.div
                  className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 group-hover:w-full transition-all duration-700"
                  style={{
                    boxShadow: "0 0 10px rgba(168, 85, 247, 0.8)",
                  }}
                />

                {/* Ícone com glow cônico rotativo */}
                <div className="relative mb-6 w-fit">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8 + idx,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #a855f7, #22d3ee, #6366f1, #a855f7)",
                    }}
                  />
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-black group-hover:border-purple-400 group-hover:text-cyan-400 transition-all duration-300">
                    <Icon size={26} />
                  </div>
                </div>

                {/* Conteúdo */}
                <h3 className="relative text-lg md:text-xl font-bold mb-2 md:mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="relative text-sm md:text-base text-gray-400 leading-relaxed mb-6 grow">
                  {service.description}
                </p>

                {/* Rodapé */}
                <div className="relative mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-sm font-bold text-purple-500/70 group-hover:text-cyan-400 transition-colors">
                  <span>Acessar serviço</span>
                  <motion.span
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <ArrowRight
                      size={18}
                      className="transform group-hover:translate-x-1 transition-transform duration-300"
                    />
                  </motion.span>
                </div>
              </MotionLink>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

export default Services;
