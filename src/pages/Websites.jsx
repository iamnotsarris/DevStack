import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Sparkles, Star, Globe } from "lucide-react";
import { Helmet } from "react-helmet-async";
import useMobile from "../hooks/useIsMobile.js";
import SIGEP from "../assets/Websites/sigep.webp";
import RESOURCEFLOW from "../assets/Websites/resourceflow.webp";
import LEADINGPAGE from "../assets/Websites/LeadingPage.webp";
import VITTA from "../assets/Websites/Vitta.webp";
import AGROGESTOR from "../assets/Websites/AgroGestor.webp";
import EVENTFLOW from "../assets/Websites/EventFlow.webp";
import FITMANAGER from "../assets/Websites/FitManager.webp";
import MascoteProjetos from "../assets/MascoteProjetos.webp";

const projects = [
  {
    id: 1,
    title: "SIGEP",
    description:
      "Sistema Inteligente Georreferencial Epidemiológico desenvolvido para vigilância em saúde. Permite monitorar a evolução de agravos, cruzar dados epidemiológicos e mapear as zonas de abrangência das UBSs em tempo real, com controle de acesso por unidade e assistente integrado para tomada rápida de decisões.",
    techs: ["React + Vite", "Django", "PGAdmin", "Desenvolvimento de Software"],
    image: SIGEP,
    url: "https://sigepflo.vercel.app/",
  },
  {
    id: 2,
    title: "Resource Flow",
    description:
      "Plataforma completa para agendamento e gestão inteligente de recursos e espaços compartilhados. Centraliza a reserva de salas, laboratórios e equipamentos com prevenção de conflitos de horário, histórico de alocação e controle de disponibilidade em uma interface intuitiva.",
    techs: ["React", "Node.js", "TypeScript", "PostgreSQL"],
    image: RESOURCEFLOW,
    url: "https://resource-flow-scholar.vercel.app/",
  },
  {
    id: 3,
    title: "Landing Page para Startup",
    description:
      "Landing page estratégica de alta conversão projetada para tração e validação de startups. Combina carregamento otimizado, microinterações fluidas, arquitetura visual persuasiva e fluxos de captura estruturados para maximizar a geração e qualificação de leads.",
    techs: ["React", "Framer Motion", "Tailwind"],
    image: LEADINGPAGE,
    url: "https://devstack26tech-design.github.io/retoma/",
  },
  {
    id: 4,
    title: "Página para loja",
    description:
      "Vitrine digital e página comercial desenvolvida sob medida para lojas e marcas. Destaca produtos com navegação responsiva, animações suaves, integração direta com WhatsApp para fechamento ágil de pedidos e estrutura otimizada para conversão.",
    techs: ["React", "Framer Motion", "Tailwind"],
    image: VITTA,
    url: "https://devstack26tech-design.github.io/vitta/",
  },
  {
    id: 5,
    title: "AgroGestor",
    description:
      "Sistema de gestão especializado para casas de ração e lojas agropecuárias. Organiza o controle de estoque (incluindo vendas fracionadas e fechadas), alertas de reposição, cadastro de fornecedores e acompanhamento do fluxo de caixa diário em um painel prático.",
    techs: ["React", "Framer Motion", "Tailwind"],
    image: AGROGESTOR,
    url: "https://devstack26tech-design.github.io/AgroGestor-/",
  },
  {
    id: 6,
    title: "EventFlow",
    description:
      "Software completo para planejamento e organização de festas e eventos. Reúne controle de orçamento, gestão de contratos e fornecedores, lista de convidados e cronograma de etapas em um só lugar para garantir uma execução sem imprevistos.",
    techs: ["React", "Framer Motion", "Tailwind"],
    image: EVENTFLOW,
    url: "https://devstack26tech-design.github.io/eventflow/",
  },
  {
    id: 7,
    title: "FitManager",
    description:
      "Sistema de gestão financeira e operacional voltado para academias e estúdios. Automatiza o controle de mensalidades, datas de vencimento, alertas de inadimplência, gerenciamento de planos e cadastro de alunos com acompanhamento claro das receitas.",
    techs: ["React", "Framer Motion", "Tailwind"],
    image: FITMANAGER,
    url: "https://devstack26tech-design.github.io/FitManager/",
  },
];

export default function Websites() {
  const isMobile = useMobile();

  return (
    <div className="relative min-h-screen bg-black text-white p-4 sm:p-6 md:p-10 font-sans overflow-hidden">
      <Helmet>
        <title>Projetos Web | DevStack</title>
        <meta
          name="description"
          content="Conheça os sites, landing pages e sistemas web desenvolvidos pela DevStack — soluções modernas, rápidas e focadas em resultados."
        />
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
        className="hidden md:block fixed top-20 left-10 w-96 h-96 rounded-full bg-purple-600/20 blur-[130px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block fixed bottom-20 right-10 w-[500px] h-[500px] rounded-full bg-cyan-500/15 blur-[150px] pointer-events-none"
      />

      {!isMobile &&
        [...Array(12)].map((_, i) => (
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

      <main className="relative z-10 max-w-7xl mx-auto">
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

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-12 mb-12">
          <div className="flex-1 flex flex-col text-center md:text-left">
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
              <span className="relative">Nosso Portfólio</span>
            </motion.span>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight">
              <span className="text-purple-500 drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]">
                &lt;
              </span>{" "}
              <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Projetos Web
              </span>{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
                /&gt;
              </span>
            </h1>

            <p className="text-gray-400 mt-4 max-w-2xl text-sm md:text-base">
              Conheça alguns dos sites e sistemas que já tiramos do papel.
              Soluções modernas, rápidas e focadas em{" "}
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-bold">
                resultados
              </span>
              .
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
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
              />
              <Globe size={16} className="relative text-cyan-400" />
              <span className="relative">
                Projetos reais, entregues e funcionando
              </span>
            </motion.div>
          </div>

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
              className="relative w-full rounded-3xl bg-gradient-to-b from-white/[0.04] to-transparent border border-purple-400/20 p-4 sm:p-6 md:p-8 backdrop-blur-sm shadow-[0_0_40px_rgba(168,85,247,0.15)]"
            >
              <img
                src={MascoteProjetos}
                alt="Mascote Projetos Web"
                decoding="async"
                className="w-full h-auto max-h-[240px] sm:max-h-[300px] md:max-h-[360px] object-contain mx-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                rotateX: 3,
                rotateY: -3,
                boxShadow:
                  "0px 25px 60px -15px rgba(97, 34, 197, 0.7), 0px 0px 35px rgba(34, 211, 238, 0.3)",
                borderColor: "rgba(168,85,247,0.6)",
              }}
              style={{ transformPerspective: 1000 }}
              className="group relative flex flex-col bg-black/60 md:backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-colors shadow-lg"
            >
              {!isMobile && (
                <>
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 3 + index,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-20"
                  />
                  <motion.div
                    animate={{ x: ["200%", "-100%"] }}
                    transition={{
                      duration: 4 + index,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute bottom-0 left-0 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-purple-400 to-transparent z-20"
                  />
                </>
              )}

              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />

              <div className="relative w-full aspect-video overflow-hidden bg-[#111]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                <motion.div
                  animate={{ y: [-4, 4, -4] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500 text-black text-[10px] font-bold shadow-[0_0_20px_rgba(34,211,238,0.9)]"
                >
                  <Sparkles size={10} /> LIVE
                </motion.div>
              </div>

              <div className="relative p-6 flex flex-col grow">
                <h2 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                  {project.title}
                </h2>
                <p className="text-sm text-gray-400 mb-4 grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techs.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="px-2.5 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-md text-gray-300 hover:border-purple-500/40 hover:bg-purple-500/10 transition-colors cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <motion.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.02,
                    boxShadow:
                      "0px 0px 30px rgba(97, 34, 197, 0.6), 0px 0px 20px rgba(34, 211, 238, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="relative mt-auto inline-flex items-center justify-between w-full px-4 py-3 bg-gradient-to-r from-purple-500/15 to-cyan-500/15 hover:from-purple-500 hover:to-cyan-500 text-white border border-purple-500/40 rounded-xl text-sm font-bold transition-all duration-300 group/btn overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ["-100%", "250%"] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  />
                  <span className="relative">Visitar o site</span>
                  <ExternalLink
                    size={18}
                    className="relative group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                  />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
