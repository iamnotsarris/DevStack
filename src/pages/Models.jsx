import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  UploadCloud,
  MessageCircle,
  Sparkles,
  Star,
  Box,
} from "lucide-react";
import { whatsappLink } from "../data/content.js";
import LazySketchfab from "../components/LazySketchfab.jsx";

const models = [
  {
    id: "1",
    title: "São Miguel Arcanjo.s",
    description:
      "Réplica detalhada da escultura clássica com escudo e espada, ideal para decoração ou arte sacra.",
    url: "https://sketchfab.com/models/cea7631807214295aa081e7b0d7f64a0/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "2",
    title: "São Miguel Arcanjo V2.",
    description: "Modelo decorativo de um anjo em pose de guarda ou ascensão.",
    url: "https://sketchfab.com/models/6a0092e40d1e465f986288583825b529/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "3",
    title: "Estátua de Jesus moderna.",
    description:
      "Reprodução em 3D do famoso monumento brasileiro de braços abertos.",
    url: "https://sketchfab.com/models/5d026aa357dd423e8ead785788387b76/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "4",
    title: "Máscara de Samurai",
    description: "Máscara inspirada nas leis de Bushido.",
    url: "https://sketchfab.com/models/f07d72075d80415da4082fc603e1a101/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "5",
    title: "Protótipo Robótico.",
    description:
      "Vaso decorativo e oco em formato de gato dormindo, perfeito para suculentas ou como porta-objetos.",
    url: "https://sketchfab.com/models/e4cde9b7919c49e7be13446b49e118ff/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "6",
    title: "Autobots e Decepticons simbols",
    description: "Simbolos dos clássicos autobots e decepticons.",
    url: "https://sketchfab.com/models/3daebbc52b4342a7907edfe8d421b1cb/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "7",
    title: "Conjunto de Chaveiros Circulares.",
    description:
      "Três pequenas peças achatadas com uma alça lateral, ideais para serem usadas como chaveiros, etiquetas de identificação.",
    url: "https://sketchfab.com/models/f0e8200bea834f1d904f036fec5035e8/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "8",
    title: "Chaveiro de Rusky Siberiano.",
    description: "Chaveiro personalizado para o uso do dia a dia.",
    url: "https://sketchfab.com/models/d1a39b7d39e94e4684ea4a54e520b2ce/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "9",
    title: "Suporte decorativo para controle.",
    description: "Pode ser usado para controle de XBOX ou PLAYSTATION",
    url: "https://sketchfab.com/models/3db44875076042ad8bfa3949baffae60/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "10",
    title: "Totoro - Studio Ghibli",
    description: "Miniatura do Totoro",
    url: "https://sketchfab.com/models/f069618a0d7e43a1b8d925ef04717a9d/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
];

export default function Models3D() {
  return (
    <div className="relative min-h-screen bg-black text-white p-4 sm:p-6 md:p-10 font-sans overflow-hidden">
      <Helmet>
        <title>Modelos 3D</title>
      </Helmet>
      <div
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(168,85,247,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.15) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-20 left-10 w-96 h-96 rounded-full bg-purple-600/20 blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-[150px] pointer-events-none"
      />
      {/* Sparkles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none"
          style={{
            left: `${(i * 43 + 7) % 100}%`,
            top: `${(i * 61 + 15) % 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.3, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          <Star
            size={8 + (i % 3) * 4}
            className={
              i % 2 === 0
                ? "text-purple-400 fill-purple-400"
                : "text-cyan-400 fill-cyan-400"
            }
          />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Botão Voltar */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-block"
          >
            <Link
              to="/"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/60 rounded-full text-sm font-medium text-gray-300 hover:text-white transition-all duration-300 cursor-pointer overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]"
            >
              <motion.div
                animate={{ x: ["-100%", "250%"] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/40 to-transparent"
              />
              <ArrowLeft
                size={18}
                className="relative group-hover:-translate-x-1 transition-transform"
              />
              <span className="relative">Voltar para o início</span>
            </Link>
          </motion.div>
        </div>

        {/* Cabeçalho */}
        <div className="flex flex-col mb-12 text-center md:text-left">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-400 text-[11px] md:text-xs font-bold tracking-[0.25em] uppercase w-fit mx-auto md:mx-0 mb-3 overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)]"
          >
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"
            />
            <motion.span
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]"
            />
            <span className="relative">Portfólio Interativo</span>
          </motion.span>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            <span className="text-purple-500 drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]">
              &lt;
            </span>{" "}
            <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Modelos 3D
            </span>{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
              /&gt;
            </span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-2xl text-sm md:text-base">
            Explore nossos projetos em 3D. Arraste, rotacione e dê zoom para ver
            cada detalhe do projeto.
          </p>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.03 }}
            className="relative mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/15 to-cyan-500/15 border border-purple-500/40 text-purple-300 text-xs sm:text-sm font-medium w-fit mx-auto md:mx-0 overflow-hidden shadow-[0_0_25px_rgba(168,85,247,0.3)]"
          >
            <motion.div
              animate={{ x: ["-100%", "250%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            />
            <Sparkles size={16} className="relative text-cyan-400" />
            <span className="relative">
              Também imprimimos modelos personalizados sob demanda
            </span>
          </motion.div>
        </div>

        {/* Grid de Modelos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {models.map((model, idx) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              whileHover={{
                y: -10,
                rotateX: 3,
                rotateY: -3,
                boxShadow:
                  "0px 25px 60px -15px rgba(97, 34, 197, 0.7), 0px 0px 35px rgba(34, 211, 238, 0.3)",
                borderColor: "rgba(168,85,247,0.6)",
              }}
              style={{ transformPerspective: 1000 }}
              className="group relative flex flex-col bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-colors shadow-lg"
            >
              {/* Borda superior animada */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 3 + idx,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-10"
              />
              {/* Borda inferior animada */}
              <motion.div
                animate={{ x: ["200%", "-100%"] }}
                transition={{
                  duration: 4 + idx,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute bottom-0 left-0 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-purple-400 to-transparent z-10"
              />

              {/* Glow no hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

              {/* Container do Iframe */}
              <div className="relative">
                <LazySketchfab modelUrl={model.url} title={model.title} />
                {/* Badge flutuante */}
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500 text-black text-[10px] font-bold shadow-[0_0_20px_rgba(168,85,247,0.9)]"
                >
                  <Box size={10} /> 3D
                </motion.div>
              </div>

              {/* Informações */}
              <div className="relative p-5 flex flex-col grow">
                <h2 className="text-lg font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                  {model.title}
                </h2>
                <p className="text-sm text-gray-400">{model.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA FINAL EXTRAGAVANTE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 relative overflow-hidden bg-gradient-to-br from-purple-500/15 via-black/60 to-blue-600/15 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 md:p-14 text-center flex flex-col items-center gap-5 group"
        >
          {/* Orbs flutuantes */}
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-purple-600/30 blur-[100px] pointer-events-none"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-cyan-500/25 blur-[110px] pointer-events-none"
          />
          {/* Grid */}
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
          {/* Sparkles */}
          {[...Array(10)].map((_, i) => (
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
          {/* Bordas animadas */}
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
          />
          <motion.div
            animate={{ x: ["200%", "-100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          />

          {/* Ícone com glow cônico rotativo */}
          <div className="relative mb-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-2xl opacity-50 blur-xl"
              style={{
                background:
                  "conic-gradient(from 0deg, #a855f7, #22d3ee, #6366f1, #a855f7)",
              }}
            />
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-[0_0_30px_rgba(97,34,197,0.5)]"
            >
              <UploadCloud size={32} className="md:w-10 md:h-10" />
            </motion.div>
          </div>

          <h2 className="relative text-2xl md:text-4xl font-black tracking-tight max-w-2xl text-white">
            Tem o seu próprio{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]">
              arquivo 3D
            </span>
            ?
          </h2>

          <p className="relative text-base md:text-lg text-gray-300 max-w-2xl">
            Não encontrou o que precisava na nossa vitrine? Envie o seu modelo
            (STL, OBJ, STEP) e nós cuidamos de tudo. Imprimimos, fazemos o
            acabamento e entregamos a{" "}
            <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              peça pronta
            </span>{" "}
            para você.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer external"
            className="relative z-10 mt-3"
          >
            <motion.button
              whileHover={{
                scale: 1.06,
                boxShadow:
                  "0px 0px 45px rgba(97, 34, 197, 0.8), 0px 0px 60px rgba(34, 211, 238, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="relative flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-500 text-black text-base font-bold rounded-full shadow-[0_0_30px_rgba(97,34,197,0.6)] transition-all cursor-pointer overflow-hidden"
            >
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
              <span className="relative">Enviar meu modelo</span>
            </motion.button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
