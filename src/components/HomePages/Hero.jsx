import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  MessageCircle,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import Mascote from "../../assets/Mascote.png";
import { whatsappLink } from "../../data/content.js";
import { fadeUpVariant } from "../../lib/animations";
import { scrollToId } from "../../lib/scrollTo";
import useMobile from "../../hooks/useIsMobile.js";

const CAPABILITIES = [
  { label: "Scripts Automatizados", icon: Terminal },
  { label: "Sistemas Inteligentes", icon: Cpu },
  { label: "Integração de APIs", icon: Workflow },
  { label: "Soluções Sob Medida", icon: Layers },
];

const TERMINAL_TABS = {
  automacao: {
    file: "devstack — zsh",
    command: "npx create-devstack@latest --prod",
    logs: [
      "Automação de fluxos configurada",
      "Sensores & dispositivos IoT conectados",
      "APIs e webhooks sincronizados",
      "Infraestrutura sob medida ativa",
    ],
    output: '"Oferecemos o melhor serviço da região"',
    latency: "12ms",
  },
  iot: {
    file: "edge-node — python3",
    command: "python3 monitor_edge.py --cluster=local",
    logs: [
      "Telemetria em tempo real iniciada",
      "Controladores embarcados online",
      "Alertas inteligentes habilitados",
      "Dashboard operacional sincronizado",
    ],
    output: '"Operação autônoma 24/7 em execução"',
    latency: "8ms",
  },
};

function Hero() {
  const isMobile = useMobile();
  const [activeTab, setActiveTab] = useState("automacao");
  const currentTerminal = TERMINAL_TABS[activeTab];

  return (
    <section
      id="home"
      className="relative flex flex-col justify-between min-h-[calc(100vh-6.5rem)] px-4 sm:px-8 lg:px-14 py-10 md:py-14 w-full overflow-hidden"
    >
      {/* Grid arquitetônico com máscara radial */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(168,85,247,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black 30%, transparent 80%)",
        }}
      />

      {/* Luz de palco superior */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full opacity-35 blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.65) 0%, rgba(34,211,238,0.35) 55%, transparent 100%)",
        }}
      />

      {/* Auras ambientais (Desktop) */}
      {!isMobile && (
        <>
          <motion.div
            animate={{ y: [0, -25, 0], x: [0, 18, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-12 left-8 w-72 h-72 rounded-full bg-purple-600/20 blur-[110px] pointer-events-none"
          />
          <motion.div
            animate={{ y: [0, 25, 0], x: [0, -18, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-12 right-8 w-80 h-80 rounded-full bg-cyan-500/20 blur-[120px] pointer-events-none"
          />
        </>
      )}

      {/* Linhas de brilho nas extremidades */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-400/70 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      {/* Conteúdo Principal */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUpVariant}
        className="relative z-10 my-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14 text-white w-full"
      >
        {/* ---------- COLUNA ESQUERDA: IDENTIDADE & CTA ---------- */}
        <div className="flex flex-col gap-6 md:gap-7 max-w-xl w-full text-center lg:text-left items-center lg:items-start">
          {/* Badge de status */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/15 backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wide overflow-hidden shadow-[0_0_25px_rgba(168,85,247,0.2)]"
          >
            <motion.div
              animate={{ x: ["-120%", "240%"] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
            />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <Sparkles size={14} className="relative text-purple-400" />
            <span className="relative text-zinc-200">
              Automação <span className="text-purple-400">•</span> IoT{" "}
              <span className="text-cyan-400">•</span> Web
            </span>
          </motion.div>

          {/* Logo + Título */}
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-5">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 backdrop-blur-xl shadow-[0_0_40px_-5px_rgba(168,85,247,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] shrink-0"
            >
              <div className="absolute inset-1 rounded-xl bg-gradient-to-tr from-purple-500/20 to-cyan-400/20 blur-md" />
              <img
                src={Mascote}
                alt="Ícone DevStack"
                className="relative w-20 sm:w-20 md:w-20 object-contain drop-shadow-[0_0_20px_rgba(168,85,247,0.9)]"
              />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tighter leading-none select-none">
              <span className="text-white drop-shadow-[0_2px_24px_rgba(255,255,255,0.25)]">
                &lt;Dev
              </span>
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(168,85,247,0.65)]">
                Stack
              </span>
              <span className="text-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.7)]">
                /&gt;
              </span>
            </h1>
          </div>

          {/* Subtítulo */}
          <div className="space-y-2.5">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-white">
              Automatize o seu{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                dia a dia
              </span>{" "}
              com engenharia de ponta.
            </p>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-lg">
              Conectamos software sob medida, integrações inteligentes e
              dispositivos IoT para eliminar tarefas repetitivas e escalar sua
              operação.
            </p>
          </div>

          {/* Grid de Especialidades */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-lg">
            {CAPABILITIES.map(({ label, icon: Icon }) => (
              <motion.li
                key={label}
                whileHover={{ y: -2 }}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-purple-400/40 transition-colors text-xs sm:text-sm font-medium text-zinc-200"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-purple-500/15 text-cyan-400 border border-purple-400/20 shrink-0">
                  <Icon size={13} />
                </span>
                <span>{label}</span>
              </motion.li>
            ))}
          </ul>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto pt-1">
            <a
              href={whatsappLink}
              className="w-full sm:w-auto decoration-0"
              target="_blank"
              rel="noreferrer external"
            >
              <motion.button
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0px 0px 40px rgba(34, 211, 238, 0.55)",
                }}
                whileTap={{ scale: 0.97 }}
                className="relative w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 text-zinc-950 text-sm sm:text-base font-extrabold rounded-full shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all cursor-pointer overflow-hidden"
              >
                <motion.div
                  animate={{ x: ["-120%", "260%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                />
                <MessageCircle size={18} className="relative shrink-0" />
                <span className="relative">Fale com um Especialista</span>
              </motion.button>
            </a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToId("projetos")}
              className="group w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-purple-500/15 border border-white/15 hover:border-purple-400/50 text-white text-sm sm:text-base font-bold backdrop-blur-md transition-all cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.15)]"
            >
              <span>Ver Projetos</span>
              <ArrowUpRight
                size={17}
                className="text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </motion.button>
          </div>
        </div>

        {/* ---------- COLUNA DIREITA: TERMINAL INTERATIVO ---------- */}
        <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl flex justify-center relative">
          {/* Halo de luz atrás do terminal */}
          {!isMobile && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-[2.5rem] opacity-30 blur-3xl pointer-events-none"
              style={{
                background:
                  "conic-gradient(from 0deg, #a855f7, #22d3ee, #10b981, #a855f7)",
              }}
            />
          )}

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            whileHover={{ y: -5 }}
            className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-zinc-950/85 md:backdrop-blur-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_50px_-15px_rgba(168,85,247,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            {/* Feixes luminosos nas bordas */}
            <motion.div
              animate={{ x: ["-100%", "220%"] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
            />
            <motion.div
              animate={{ x: ["220%", "-100%"] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 left-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
            />

            {/* Barra Superior do Terminal com Abas */}
            <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/90 shadow-[0_0_8px_rgba(244,63,94,0.7)]" />
                <span className="w-3 h-3 rounded-full bg-amber-400/90 shadow-[0_0_8px_rgba(251,191,36,0.7)]" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/90 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
              </div>

              {/* Seletor de contexto */}
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/50 border border-white/10 text-[11px] font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTab("automacao")}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    activeTab === "automacao"
                      ? "bg-purple-500/25 text-purple-200 border border-purple-400/40"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  deploy.sh
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("iot")}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    activeTab === "iot"
                      ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/40"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  iot_edge.py
                </button>
              </div>

              <span className="hidden sm:inline text-[11px] text-zinc-500 font-mono">
                {currentTerminal.file}
              </span>
            </div>

            {/* Corpo do Console */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-3">
              <div className="flex items-center gap-2 text-purple-300">
                <span className="text-zinc-600 select-none">01</span>
                <span className="text-cyan-400 font-bold">$</span>
                <span className="truncate">{currentTerminal.command}</span>
              </div>

              <div className="space-y-1.5 pt-1">
                {currentTerminal.logs.map((item, idx) => (
                  <motion.div
                    key={`${activeTab}-${item}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.06 }}
                    className="flex items-center gap-2.5 text-zinc-300"
                  >
                    <span className="text-zinc-600 select-none">
                      0{idx + 2}
                    </span>
                    <CheckCircle2
                      size={14}
                      className="text-emerald-400 shrink-0"
                    />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/5 flex items-start gap-2 text-purple-300">
                <span className="text-zinc-600 select-none">06</span>
                <p className="break-words">
                  <span className="text-cyan-400 font-bold">$</span> print(
                  <span className="text-cyan-300">
                    {currentTerminal.output}
                  </span>
                  )
                  <span className="inline-block w-2 h-4 bg-cyan-400 ml-1.5 align-middle animate-pulse" />
                </p>
              </div>
            </div>

            {/* Rodapé de Telemetria */}
            <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/10 bg-black/50 text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                SISTEMA ATIVO
              </span>
              <span>LATÊNCIA: {currentTerminal.latency}</span>
              <span className="text-purple-300">UPTIME 99.9%</span>
            </div>
          </motion.div>

          {/* Badge Flutuante Superior */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -right-2 sm:-right-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-950/90 backdrop-blur-xl border border-purple-400/40 text-white text-xs font-bold shadow-[0_10px_30px_rgba(168,85,247,0.35)] whitespace-nowrap"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-purple-500/25 text-purple-300">
              <Zap size={12} />
            </span>
            <span>+200% produtividade</span>
          </motion.div>

          {/* Badge Flutuante Inferior */}
          <motion.div
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-2 sm:-left-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-950/90 backdrop-blur-xl border border-cyan-400/40 text-white text-xs font-bold shadow-[0_10px_30px_rgba(34,211,238,0.3)] whitespace-nowrap"
          >
            <span className="flex items-center justify-center w-5 h-5 rounded-md bg-cyan-500/20 text-cyan-300">
              <Cpu size={12} />
            </span>
            <span>+50 automações</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicador de Scroll */}
      <motion.button
        type="button"
        onClick={() => scrollToId("sobre")}
        aria-label="Rolar para a próxima seção"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex relative z-10 mx-auto mt-8 flex-col items-center gap-1.5 text-zinc-400 hover:text-cyan-300 transition-colors cursor-pointer group"
      >
        <span className="text-[10px] tracking-[0.35em] uppercase font-bold">
          Explorar
        </span>
        <div className="p-2 rounded-full bg-white/[0.03] border border-white/15 group-hover:border-cyan-400/60 group-hover:bg-cyan-400/10 transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)]">
          <ArrowDown size={16} />
        </div>
      </motion.button>
    </section>
  );
}

export default Hero;
