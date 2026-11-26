import { motion } from "framer-motion";
import {
  ArrowDown,
  MessageCircle,
  Sparkles,
  Zap,
  Cpu,
  Star,
} from "lucide-react";
import heroImg from "../../assets/logo.png";
import { whatsappLink } from "../../data/content.js";
import { fadeUpVariant } from "../../lib/animations";
import { scrollToId } from "../../lib/scrollTo";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen p-4 md:p-6 w-full overflow-hidden"
    >
      {/* ============================= */}
      {/* FUNDO EXTRAGAVANTE             */}
      {/* ============================= */}

      {/* Grid animado de fundo */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(168,85,247,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.18) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 25%, transparent 75%)",
        }}
      />

      {/* Orbs coloridos flutuantes */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-72 h-72 rounded-full bg-purple-600/25 blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-cyan-500/25 blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[150px] pointer-events-none"
      />

      {/* Sparkles piscando */}
      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${(i * 37 + 7) % 100}%`,
            top: `${(i * 53 + 11) % 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: i * 0.25,
            ease: "easeInOut",
          }}
        >
          <Star
            size={6 + (i % 3) * 3}
            className={
              i % 2 === 0
                ? "text-cyan-400 fill-cyan-400"
                : "text-purple-400 fill-purple-400"
            }
          />
        </motion.div>
      ))}

      {/* Linhas de glow topo / base */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-80" />

      {/* ============================= */}
      {/* CONTEÚDO PRINCIPAL             */}
      {/* ============================= */}

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUpVariant}
        className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12 p-4 sm:p-6 md:p-10 text-white w-full"
      >
        {/* ---------- TERMINAL ---------- */}
        <div className="w-full max-w-[20rem] sm:max-w-md lg:max-w-lg xl:max-w-xl flex justify-center mt-6 lg:mt-0 relative">
          {/* Glow cônico rotativo */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-8 rounded-[2rem] opacity-40 blur-3xl pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, #a855f7, #22d3ee, #6366f1, #a855f7)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
            style={{ transformPerspective: 1000 }}
            className="relative w-full rounded-2xl overflow-hidden border border-purple-500/40 bg-black/80 backdrop-blur-xl shadow-[0_0_60px_-15px_rgba(97,34,197,0.7),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
          >
            {/* Borda animada superior */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            />
            {/* Borda animada inferior */}
            <motion.div
              animate={{ x: ["200%", "-100%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
            />

            {/* Barra do terminal */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-gradient-to-r from-purple-500/15 via-transparent to-cyan-500/15">
              <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
              <span className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.9)]" />
              <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.9)]" />
              <span className="ml-3 text-xs text-gray-400 font-mono tracking-tight flex-1">
                devstack — zsh
              </span>
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <Zap size={12} className="text-purple-400" />
              </motion.div>
            </div>

            {/* Corpo do terminal */}
            <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed">
              <p className="text-purple-400">
                <span className="text-gray-500">$</span> npx
                create-devstack@latest
              </p>
              <p className="text-gray-400 mt-1">
                <span className="text-green-400">✔</span> Automação configurada
              </p>
              <p className="text-gray-400">
                <span className="text-green-400">✔</span> IoT conectado
              </p>
              <p className="text-gray-400">
                <span className="text-green-400">✔</span> APIs integradas
              </p>
              <p className="text-gray-400">
                <span className="text-green-400">✔</span> Soluções sob medida
              </p>

              <p className="text-purple-400 mt-3">
                <span className="text-gray-500">$</span> print(
                <span className="text-cyan-300">
                  &quot;Oferecemos o melhor serviço da região&quot;
                </span>
                )
                <span className="inline-block w-2 h-4 bg-purple-400 ml-1 align-middle animate-pulse" />
              </p>
            </div>
          </motion.div>

          {/* Badges flutuantes nas bordas do terminal */}
          <motion.div
            animate={{ y: [-6, 6, -6], rotate: [-2, 2, -2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-3 -right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500 text-black text-[10px] font-bold shadow-[0_0_25px_rgba(168,85,247,0.9)] whitespace-nowrap"
          >
            <Zap size={10} fill="black" /> +200% produtividade
          </motion.div>
          <motion.div
            animate={{ y: [6, -6, 6], rotate: [2, -2, 2] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-3 -left-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500 text-black text-[10px] font-bold shadow-[0_0_25px_rgba(34,211,238,0.9)] whitespace-nowrap"
          >
            <Cpu size={10} /> +50 automações
          </motion.div>
        </div>

        {/* ---------- TEXTO ---------- */}
        <div className="flex flex-col gap-6 md:gap-8 max-w-xl w-full text-center lg:text-left items-center lg:items-start">
          {/* Badge com shimmer */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-400 text-xs md:text-sm font-bold tracking-wide overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.25)]"
          >
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/40 to-transparent"
            />
            <Sparkles size={14} className="relative" />
            <span className="relative">Automação • IoT • Web</span>
          </motion.span>

          {/* Título gigante com glow triplo */}
          <div className="relative flex flex-col sm:flex-row items-center gap-4 md:gap-6">
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, 12, -12, 0],
                scale: [1, 1.08, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 blur-2xl bg-purple-500/70 rounded-full" />
              <div className="absolute inset-0 blur-xl bg-cyan-500/40 rounded-full" />
              <img
                src={heroImg}
                alt="Ícone DevStack"
                className="relative w-12 sm:w-16 md:w-20 drop-shadow-[0_0_30px_rgba(168,85,247,1)]"
              />
            </motion.div>
            <h1 className="relative text-4xl sm:text-5xl md:text-7xl font-black shrink-0 tracking-tighter leading-none">
              <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.35)]">
                &lt;Dev
              </span>
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.9)]">
                Stack
              </span>
              <span className="text-cyan-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.9)]">
                /&gt;
              </span>
            </h1>
          </div>

          <p className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug">
            Automatize o seu{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              dia a dia
            </span>{" "}
            com o nosso serviço.
          </p>

          <ul className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4 text-xs sm:text-sm font-medium opacity-90 border-t-2 lg:border-t-0 lg:border-l-2 border-purple-500 pt-4 lg:pt-0 lg:pl-6">
            <motion.li whileHover={{ x: 5 }} className="cursor-default">
              Scripts Automatizados
            </motion.li>
            <motion.li whileHover={{ x: 5 }} className="cursor-default">
              Sistemas Inteligentes
            </motion.li>
            <motion.li whileHover={{ x: 5 }} className="cursor-default">
              Integração de APIs
            </motion.li>
            <motion.li whileHover={{ x: 5 }} className="cursor-default">
              Soluções Sob Medida
            </motion.li>
          </ul>

          {/* CTAs extravagantes */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <a
              href={whatsappLink}
              className="decoration-0 cursor-pointer"
              target="_blank"
              rel="noreferrer external"
            >
              <motion.button
                whileHover={{
                  scale: 1.06,
                  boxShadow: "0px 0px 45px rgba(34, 211, 238, 0.8)",
                }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-cyan-400 text-black text-sm sm:text-base font-bold rounded-full w-max shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all cursor-pointer overflow-hidden"
              >
                <motion.div
                  animate={{ x: ["-100%", "250%"] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />
                <MessageCircle size={18} className="relative" />
                <span className="relative">Fale com um Especialista</span>
              </motion.button>
            </a>
            <button
              type="button"
              onClick={() => scrollToId("projetos")}
              className="relative px-6 sm:px-8 py-3 sm:py-4 border-2 border-purple-500/50 text-white text-sm sm:text-base font-bold rounded-full w-max hover:bg-purple-500/20 hover:border-purple-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)]"
            >
              Ver Projetos
            </button>
          </div>
        </div>
      </motion.div>

      {/* ---------- SCROLL INDICATOR ---------- */}
      <motion.button
        type="button"
        onClick={() => scrollToId("sobre")}
        aria-label="Rolar para a próxima seção"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer group"
      >
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[11px] tracking-[0.3em] uppercase font-bold"
        >
          Explorar
        </motion.span>
        <div className="relative p-2 rounded-full border border-purple-500/40 group-hover:border-cyan-400/70 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]">
          <ArrowDown size={18} />
        </div>
      </motion.button>
    </section>
  );
}

export default Hero;
