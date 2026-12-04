import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  UploadCloud,
  MessageCircle,
  Sparkles,
  Star,
  Box,
  Search,
  Rotate3d,
  ArrowUpRight,
} from "lucide-react";
import { whatsappLink } from "../data/content.js";
import LazySketchfab from "../components/LazySketchfab.jsx";
import useMobile from "../hooks/useIsMobile.js";
import Impressao3D from "../assets/MascoteImpressao3D.png";

const CATEGORIES = [
  "Todos",
  "Arte Sacra",
  "Geek & Pop",
  "Chaveiros",
  "Decoração & Setup",
];

const models = [
  {
    id: "1",
    title: "São Miguel Arcanjo",
    category: "Arte Sacra",
    description:
      "Réplica detalhada da escultura clássica com escudo e espada, ideal para decoração ou arte sacra.",
    url: "https://sketchfab.com/models/cea7631807214295aa081e7b0d7f64a0/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "2",
    title: "São Miguel Arcanjo V2",
    category: "Arte Sacra",
    description: "Modelo decorativo de um anjo em pose de guarda ou ascensão.",
    url: "https://sketchfab.com/models/6a0092e40d1e465f986288583825b529/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "3",
    title: "Estátua de Jesus Moderna",
    category: "Arte Sacra",
    description:
      "Reprodução em 3D do famoso monumento brasileiro de braços abertos.",
    url: "https://sketchfab.com/models/5d026aa357dd423e8ead785788387b76/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "4",
    title: "Máscara de Samurai",
    category: "Geek & Pop",
    description: "Máscara decorativa inspirada na estética e tradição Bushido.",
    url: "https://sketchfab.com/models/f07d72075d80415da4082fc603e1a101/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "5",
    title: "Protótipo Robótico",
    category: "Geek & Pop",
    description:
      "Modelo articulado de inspiração robótica para coleção, pintura ou exibição.",
    url: "https://sketchfab.com/models/e4cde9b7919c49e7be13446b49e118ff/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "6",
    title: "Símbolos Autobots e Decepticons",
    category: "Geek & Pop",
    description: "Emblemas clássicos dos Autobots e Decepticons em relevo 3D.",
    url: "https://sketchfab.com/models/3daebbc52b4342a7907edfe8d421b1cb/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "7",
    title: "Conjunto de Chaveiros Circulares",
    category: "Chaveiros",
    description:
      "Três peças compactas com alça lateral, ideais para chaveiros personalizados ou etiquetas de identificação.",
    url: "https://sketchfab.com/models/f0e8200bea834f1d904f036fec5035e8/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "8",
    title: "Chaveiro de Husky Siberiano",
    category: "Chaveiros",
    description: "Chaveiro temático resistente e leve para o uso no dia a dia.",
    url: "https://sketchfab.com/models/d1a39b7d39e94e4684ea4a54e520b2ce/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "9",
    title: "Suporte Decorativo para Controle",
    category: "Decoração & Setup",
    description: "Compatível com controles de Xbox e PlayStation.",
    url: "https://sketchfab.com/models/3db44875076042ad8bfa3949baffae60/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
  {
    id: "10",
    title: "Totoro - Studio Ghibli",
    category: "Decoração & Setup",
    description: "Miniatura decorativa do Totoro para estantes e setups.",
    url: "https://sketchfab.com/models/f069618a0d7e43a1b8d925ef04717a9d/embed?autospin=1&autostart=0&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0",
  },
];

const getModelWhatsappUrl = (title) => {
  const separator = whatsappLink.includes("?") ? "&" : "?";
  const message = encodeURIComponent(
    `Olá! Vi o modelo "${title}" no portfólio 3D e gostaria de solicitar um orçamento.`,
  );
  return `${whatsappLink}${separator}text=${message}`;
};

export default function Models3D() {
  const isMobile = useMobile();
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredModels = useMemo(() => {
    return models.filter((model) => {
      const matchesCategory =
        selectedCategory === "Todos" || model.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        model.title.toLowerCase().includes(query) ||
        model.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="relative min-h-screen bg-black text-white p-4 sm:p-6 md:p-10 font-sans overflow-hidden">
      <Helmet>
        <title>Modelos 3D Interativos | Portfólio de Impressão 3D</title>
        <meta
          name="description"
          content="Explore nosso catálogo interativo de modelos 3D. Rotacione cada peça e peça sua impressão personalizada sob demanda."
        />
      </Helmet>

      {/* Grade de fundo */}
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

      {/* Luzes ambientes */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block fixed top-20 left-10 w-96 h-96 rounded-full bg-purple-600/20 blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block fixed bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-[150px] pointer-events-none"
      />

      {/* Partículas leves (reduzidas para não competir com os iframes WebGL) */}
      {!isMobile &&
        [...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="fixed pointer-events-none"
            style={{
              left: `${(i * 47 + 11) % 100}%`,
              top: `${(i * 63 + 17) % 100}%`,
            }}
            animate={{
              opacity: [0, 0.85, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
            }}
          >
            <Star
              size={8 + (i % 3) * 3}
              className={
                i % 2 === 0
                  ? "text-purple-400 fill-purple-400"
                  : "text-cyan-400 fill-cyan-400"
              }
            />
          </motion.div>
        ))}

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Navegação superior */}
        <div className="mb-8 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link
              to="/"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/60 rounded-full text-sm font-medium text-gray-300 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0)] hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
            >
              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span>Voltar para o início</span>
            </Link>
          </motion.div>

          <span className="hidden sm:inline-flex items-center gap-2 text-xs text-gray-400 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
            <Rotate3d size={14} className="text-cyan-400" />
            Arraste nos modelos para girar em 360°
          </span>
        </div>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12 mb-12">
          <div className="flex-1 flex flex-col text-center md:text-left">
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/40 text-purple-400 text-[11px] md:text-xs font-bold tracking-[0.25em] uppercase w-fit mx-auto md:mx-0 mb-4 shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,1)]" />
              <span>Portfólio Interativo</span>
            </motion.span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
              <span className="text-purple-500 drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]">
                &lt;
              </span>{" "}
              <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.25)]">
                Modelos 3D
              </span>{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
                /&gt;
              </span>
            </h1>

            <p className="text-gray-400 mt-4 max-w-2xl text-sm md:text-base leading-relaxed">
              Explore nossos projetos em 3D. Clique, arraste e dê zoom para
              inspecionar cada detalhe antes de encomendar a sua peça.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/15 to-cyan-500/15 border border-purple-500/40 text-purple-200 text-xs sm:text-sm font-medium shadow-[0_0_25px_rgba(168,85,247,0.2)]"
              >
                <Sparkles size={16} className="text-cyan-400 shrink-0" />
                <span>Impressão personalizada sob demanda</span>
              </motion.div>

              <span className="text-xs text-gray-400 px-3 py-2 rounded-full bg-white/5 border border-white/10">
                <strong className="text-white">{models.length}</strong> modelos
                disponíveis
              </span>
            </div>
          </div>

          {/* Mascote com profundidade e brilho */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full md:w-1/2 max-w-[540px] flex justify-center"
          >
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-purple-600/25 via-fuchsia-500/15 to-cyan-500/25 blur-3xl pointer-events-none" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-purple-400/20 p-4 sm:p-6 md:p-8 backdrop-blur-sm shadow-[0_0_40px_rgba(168,85,247,0.15)] select-none"
            >
              <img
                src={Impressao3D}
                alt="Mascote Impressão 3D"
                className="w-full h-auto max-h-[240px] sm:max-h-[300px] md:max-h-[340px] object-contain mx-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] select-none"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-white/[0.03] border border-white/10 p-3 sm:p-4 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-cyan-500 text-black shadow-[0_0_20px_rgba(168,85,247,0.45)]"
                      : "bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/5"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar modelo..."
              aria-label="Buscar modelo 3D"
              className="w-full pl-10 pr-4 py-2 bg-black/60 border border-white/10 focus:border-purple-500/60 rounded-xl text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Grid de Modelos */}
        {filteredModels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredModels.map((model, idx) => (
                <motion.div
                  layout
                  key={model.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col bg-zinc-950/80 md:backdrop-blur-md border border-white/10 hover:border-purple-500/50 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg hover:shadow-[0_20px_50px_-15px_rgba(168,85,247,0.45)]"
                >
                  {/* Linha superior iluminada no hover */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-purple-500/70 to-cyan-400/70 opacity-40 group-hover:opacity-100 transition-opacity" />

                  <div className="relative">
                    <LazySketchfab modelUrl={model.url} title={model.title} />

                    <span className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-gray-200 text-[11px] font-medium">
                      {model.category}
                    </span>

                    <div className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500 text-black text-[10px] font-bold shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                      <Box size={10} /> 3D
                    </div>
                  </div>

                  <div className="p-5 flex flex-col grow justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-white mb-1.5 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-300 group-hover:to-cyan-300 group-hover:bg-clip-text transition-all">
                        {model.title}
                      </h2>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {model.description}
                      </p>
                    </div>

                    <a
                      href={getModelWhatsappUrl(model.title)}
                      target="_blank"
                      rel="noreferrer external"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-500 border border-white/10 hover:border-transparent text-xs sm:text-sm font-semibold text-gray-200 hover:text-black transition-all duration-300"
                    >
                      <MessageCircle size={15} />
                      <span>Solicitar impressão</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <p className="text-gray-300 font-medium mb-2">
              Nenhum modelo encontrado para &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("Todos");
                setSearchQuery("");
              }}
              className="mt-2 px-4 py-2 rounded-full bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 text-purple-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        )}

        {/* CTA Final: Envio de arquivo personalizado */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 relative overflow-hidden bg-gradient-to-br from-purple-500/15 via-zinc-950/90 to-cyan-600/15 md:backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 md:p-14 text-center flex flex-col items-center gap-5"
        >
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

          <div className="relative mb-1">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-[0_0_30px_rgba(97,34,197,0.45)]"
            >
              <UploadCloud size={32} className="md:w-10 md:h-10" />
            </motion.div>
          </div>

          <h2 className="relative text-2xl md:text-4xl font-black tracking-tight max-w-2xl text-white">
            Tem o seu próprio{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              arquivo 3D
            </span>
            ?
          </h2>

          <p className="relative text-base md:text-lg text-gray-300 max-w-2xl">
            Não encontrou o que precisava na nossa vitrine? Envie o seu modelo (
            <span className="text-white font-medium">STL, OBJ, STEP</span>) e
            nós cuidamos de tudo. Imprimimos, fazemos o acabamento e entregamos
            a{" "}
            <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              peça pronta
            </span>{" "}
            para você.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer external"
            className="relative z-10 mt-2"
          >
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow:
                  "0px 0px 40px rgba(168, 85, 247, 0.7), 0px 0px 55px rgba(34, 211, 238, 0.35)",
              }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-cyan-400 text-black text-base font-bold rounded-full shadow-[0_0_30px_rgba(97,34,197,0.5)] transition-all cursor-pointer"
            >
              <MessageCircle size={20} />
              <span>Enviar meu modelo</span>
            </motion.button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
