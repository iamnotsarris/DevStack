import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bot, Code2, LayoutDashboard, ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services } from "../../data/content";
import useMobile from "../../hooks/useIsMobile";
import {
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../../lib/animations";

const icons = { Bot, Code2, LayoutDashboard };

const MotionLink = motion.create(Link);

function Services() {
  const isMobile = useMobile();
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
                  y: -8,
                  boxShadow:
                    "0px 20px 50px -15px rgba(97, 34, 197, 0.65), 0px 0px 30px rgba(34, 211, 238, 0.25)",
                }}
                whileTap={{ scale: 0.985 }}
                className="group relative flex flex-col h-full overflow-hidden bg-black/50 backdrop-blur-md border border-white/15 rounded-2xl p-6 md:p-8 no-underline text-inherit cursor-pointer shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-purple-400/60 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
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

                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <motion.div
                  className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 group-hover:w-full transition-all duration-700"
                  style={{
                    boxShadow: "0 0 10px rgba(168, 85, 247, 0.8)",
                  }}
                />

                <div className="relative mb-6 w-fit">
                  {!isMobile && (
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
                  )}
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-purple-500/15 border border-purple-400/35 flex items-center justify-center text-purple-300 group-hover:scale-110 group-hover:bg-black group-hover:border-purple-400 group-hover:text-cyan-400 transition-all duration-300">
                    <Icon size={26} />
                  </div>
                </div>

                <h3 className="relative text-lg md:text-xl font-bold mb-2 md:mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all duration-300">
                  {service.title}
                </h3>
                <p className="relative text-sm md:text-base text-gray-400 leading-relaxed mb-6 grow">
                  {service.description}
                </p>

                <div className="relative mt-auto pt-2">
                  <div className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600/25 via-fuchsia-600/15 to-cyan-500/15 border border-purple-400/40 text-white text-sm font-semibold shadow-[0_4px_15px_rgba(0,0,0,0.3)] group-hover:from-purple-600 group-hover:via-fuchsia-600 group-hover:to-cyan-500 group-hover:border-cyan-300/80 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] transition-all duration-300">
                    <span>Acessar serviço</span>
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 border border-white/15 text-cyan-300 group-hover:bg-black/25 group-hover:border-white/30 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight size={16} />
                    </span>
                  </div>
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
