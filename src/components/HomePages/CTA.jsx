import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { whatsappLink } from "../../data/content";
import { fadeUpVariant, viewportOnce } from "../../lib/animations";
import useMobile from "../../hooks/useIsMobile";

function CTA() {
  const isMobile = useMobile();
  return (
    <section
      id="contato"
      className="scroll-mt-24 py-12 md:py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUpVariant}
        className="relative overflow-hidden bg-linear-to-br from-purple-500/15 via-black/60 to-blue-600/15 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 md:p-16 text-center flex flex-col items-center gap-6"
      >
        {/* Orbs flutuantes */}
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute -top-20 -left-20 w-64 h-64 rounded-full bg-purple-600/30 blur-[100px] pointer-events-none"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-cyan-500/25 blur-[110px] pointer-events-none"
        />

        {/* Grid animado */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        />

        {/* Sparkles piscando */}
        {!isMobile &&
          [...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute pointer-events-none"
              style={{
                left: `${(i * 41 + 15) % 100}%`,
                top: `${(i * 53 + 20) % 100}%`,
              }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.3, 0] }}
              transition={{
                duration: 2.5 + (i % 2),
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Sparkles
                size={8 + (i % 3) * 4}
                className={i % 2 === 0 ? "text-purple-400" : "text-cyan-400"}
              />
            </motion.div>
          ))}

        {/* Borda animada superior */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
        />
        {/* Borda animada inferior */}
        <motion.div
          animate={{ x: ["200%", "-100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        />

        {/* Kicker com shimmer */}
        <motion.span className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-400 text-[11px] md:text-xs font-bold tracking-[0.25em] uppercase overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)]">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"
          />
          <motion.span
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]"
          />
          <span className="relative">Vamos conversar</span>
        </motion.span>

        <h2 className="relative text-3xl md:text-5xl font-black tracking-tight max-w-2xl leading-tight">
          Pronto para{" "}
          <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]">
            automatizar
          </span>{" "}
          o seu negócio?
        </h2>

        <p className="relative text-base md:text-lg text-gray-300 max-w-xl">
          Fale agora com a nossa equipe e descubra como transformar{" "}
          <span className="font-bold text-white">processos manuais</span> em{" "}
          <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            sistemas inteligentes
          </span>
          .
        </p>

        <motion.a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.06,
            boxShadow:
              "0px 0px 45px rgba(97, 34, 197, 0.8), 0px 0px 60px rgba(34, 211, 238, 0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          className="relative z-10 flex items-center gap-2 mt-2 px-8 py-4 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-500 text-black text-base font-bold rounded-full shadow-[0_0_30px_rgba(97,34,197,0.6)] transition-all cursor-pointer overflow-hidden"
        >
          {/* Shimmer contínuo */}
          <motion.div
            animate={{ x: ["-100%", "250%"] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
          />
          <MessageCircle size={20} className="relative" />
          <span className="relative">Fale com um Especialista</span>
        </motion.a>
      </motion.div>
    </section>
  );
}

export default CTA;
