import { motion } from "framer-motion";
import { MessageCircle, Sparkles, ArrowUpRight, Heart } from "lucide-react";
import logo from "../../assets/logo.webp";
import { navLinks, whatsappLink } from "../../data/content";
import { scrollToId } from "../../lib/scrollTo";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-4 sm:px-6 md:px-10 pt-4 overflow-hidden">
      {/* ============================= */}
      {/* ORBS DE FUNDO                  */}
      {/* ============================= */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -20, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 25, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute -bottom-20 right-1/4 w-80 h-80 rounded-full bg-cyan-500/15 blur-[120px] pointer-events-none"
      />

      {/* Borda superior animada */}
      <motion.div
        animate={{ x: ["-100%", "200%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute top-4 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_12px_rgba(168,85,247,0.9)]"
      />
      <motion.div
        animate={{ x: ["200%", "-100%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="absolute top-4 left-0 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />

      {/* ============================= */}
      {/* CONTEÚDO                       */}
      {/* ============================= */}
      <div className="relative max-w-7xl mx-auto border-t border-white/10 pt-10 md:pt-12 pb-8 flex flex-col md:flex-row md:items-start md:justify-between gap-10 text-center md:text-left">
        {/* ---------- LOGO + DESCRIÇÃO ---------- */}
        <div className="flex flex-col items-center md:items-start gap-3 max-w-xs mx-auto md:mx-0">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            {/* Logo com glow duplo */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 blur-lg bg-purple-500/60 rounded-full" />
              <img
                src={logo}
                alt="DevStack"
                loading="lazy"
                decoding="async"
                className="relative w-8 h-8 object-contain drop-shadow-[0_0_15px_rgba(168,85,247,0.8)] group-hover:scale-110 transition-transform"
              />
            </motion.div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                &lt;Dev
              </span>
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.9)]">
                Stack
              </span>
              <span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.9)]">
                /&gt;
              </span>
            </span>
          </motion.div>

          <p className="text-sm text-gray-400 leading-relaxed">
            Automação, IoT e desenvolvimento web sob medida para{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              transformar processos em resultado
            </span>
            .
          </p>

          {/* Badge "disponível" */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold tracking-wider"
          >
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]"
            />
            DISPONÍVEL PARA NOVOS PROJETOS
          </motion.div>
        </div>

        {/* ---------- NAVEGAÇÃO ---------- */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="relative inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            <Sparkles size={10} className="text-purple-400" />
            Navegação
          </motion.span>
          {navLinks.map((link) => (
            <motion.button
              key={link.id}
              type="button"
              onClick={() => scrollToId(link.id)}
              whileHover={{ x: 5 }}
              className="group relative text-sm text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1"
            >
              <span className="relative">
                {link.label}
                {/* Underline animado */}
                <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              </span>
              <ArrowUpRight
                size={12}
                className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-cyan-400"
              />
            </motion.button>
          ))}
        </div>

        {/* ---------- CONTATO ---------- */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            className="relative inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
          >
            <Sparkles size={10} className="text-cyan-400" />
            Contato
          </motion.span>
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="group relative flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              <div className="absolute inset-0 blur-md bg-cyan-500/60 rounded-full" />
              <MessageCircle
                size={16}
                className="relative text-cyan-400 group-hover:text-white transition-colors"
              />
            </motion.div>
            <span className="relative">
              WhatsApp
              <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            </span>
          </motion.a>

          {/* Link rápido com glow */}
          <motion.button
            type="button"
            onClick={() => scrollToId("contato")}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 20px rgba(97, 34, 197, 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="relative mt-1 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/40 text-[11px] font-bold text-white tracking-wider overflow-hidden"
          >
            <motion.div
              animate={{ x: ["-100%", "250%"] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            />
            <span className="relative">Fale com a equipe →</span>
          </motion.button>
        </div>
      </div>

      {/* ============================= */}
      {/* COPYRIGHT                      */}
      {/* ============================= */}
      <div className="relative border-t border-white/5 pt-6 pb-2">
        {/* Linha glow sob o copyright */}
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_10px_rgba(168,85,247,0.8)]"
        />

        <p className="text-xs sm:text-sm text-center font-bold text-gray-500 flex items-center justify-center gap-1 flex-wrap">
          <span>
            &copy;{" "}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              &lt;DevStack/&gt;
            </span>{" "}
            {year}. Todos os Direitos Reservados.
          </span>
          <span className="hidden sm:inline text-gray-600">·</span>
          <span className="flex items-center gap-1">
            Feito com{" "}
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="inline-flex"
            >
              <Heart
                size={12}
                className="text-purple-400 fill-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,1)]"
              />
            </motion.span>{" "}
            e muito <span className="text-cyan-400">código</span>
          </span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
