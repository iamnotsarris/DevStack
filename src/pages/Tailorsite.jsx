import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  MessageCircle,
  Sparkles,
  LayoutDashboard,
  Boxes,
  Users,
  CalendarClock,
  Wallet,
  Factory,
  Check,
  ArrowRight,
  Star,
} from "lucide-react";
import { whatsappLink } from "../data/content.js";
import useMobile from "../hooks/useIsMobile.js";
import MascoteSistema from "../assets/MascoteSistema.webp";

const systems = [
  {
    id: 1,
    icon: Boxes,
    title: "Gestão de Estoque",
    description:
      "Controle total de entradas, saídas, inventário e alertas automáticos de reposição. Integração com leitores de código de barras e balanças.",
    features: [
      "Inventário em tempo real",
      "Alertas de estoque mínimo",
      "Relatórios de giro e perdas",
    ],
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: 2,
    icon: Users,
    title: "CRM & Atendimento",
    description:
      "Centralize leads, histórico de conversas e funil de vendas. Automatize follow-ups e integre com WhatsApp Business.",
    features: [
      "Funil visual de vendas",
      "Automação de follow-up",
      "Histórico unificado por cliente",
    ],
    stack: ["Next.js", "TypeScript", "Redis"],
  },
  {
    id: 3,
    icon: CalendarClock,
    title: "Agendamento & Reservas",
    description:
      "Sistema de agenda para clínicas, salões e prestadores de serviço. Confirmação automática, lembretes e gestão de profissionais.",
    features: [
      "Agenda multi-profissional",
      "Confirmação por WhatsApp",
      "Controle de horários e faltas",
    ],
    stack: ["React", "Firebase", "Tailwind"],
  },
  {
    id: 4,
    icon: Wallet,
    title: "Gestão Financeira",
    description:
      "Contas a pagar e receber, fluxo de caixa, conciliação bancária e DRE simplificado. Dashboards prontos para decisão.",
    features: [
      "Fluxo de caixa projetado",
      "Conciliação bancária",
      "DRE e relatórios fiscais",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL"],
  },
  {
    id: 5,
    icon: Factory,
    title: "Ordens de Produção",
    description:
      "Acompanhe ordens de serviço e produção do pedido à entrega. Controle de insumos, etapas e custo por lote.",
    features: [
      "Kanban de produção",
      "Rastreio de insumos",
      "Custo real por lote",
    ],
    stack: ["React", "NestJS", "MySQL"],
  },
  {
    id: 6,
    icon: LayoutDashboard,
    title: "Painel Administrativo",
    description:
      "Dashboard central com KPIs personalizados, permissões por usuário e exportação de relatórios em PDF e Excel.",
    features: [
      "KPIs personalizáveis",
      "Permissões granulares",
      "Exportação PDF / Excel",
    ],
    stack: ["Next.js", "Recharts", "Tailwind"],
  },
];

const perks = [
  "Feito sob medida para o seu processo",
  "Treinamento e suporte inclusos",
  "Hospedagem e manutenção contínua",
  "Integração com sistemas já existentes",
];

export default function TailorMade() {
  const isMobile = useMobile();

  return (
    <div className="relative min-h-screen bg-black text-white p-4 sm:p-6 md:p-10 font-sans overflow-hidden">
      <Helmet>
        <title>Sistemas de Gestão Sob Medida | DevStack</title>
        <meta
          name="description"
          content="Desenvolvemos sistemas de gestão sob medida: estoque, CRM, agendamento, financeiro, ordens de produção e dashboards personalizados."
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
              <span className="relative">Soluções Sob Medida</span>
            </motion.span>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight">
              <span className="text-purple-500 drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]">
                &lt;
              </span>{" "}
              <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Sistemas de Gestão
              </span>{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_25px_rgba(34,211,238,0.9)]">
                /&gt;
              </span>
            </h1>

            <p className="text-gray-400 mt-4 max-w-2xl text-sm md:text-base">
              Desenvolvemos sistemas personalizados para resolver o seu processo
              — do estoque ao financeiro, da produção ao atendimento. Nada de
              planilhas soltas: uma plataforma só sua, pensada para o seu
              negócio.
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
              <Sparkles size={16} className="relative text-cyan-400" />
              <span className="relative">
                Orçamento gratuito e protótipo em até 7 dias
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
                src={MascoteSistema}
                alt="Mascote Sistemas sob Demanda"
                decoding="async"
                className="w-full h-auto max-h-[240px] sm:max-h-[300px] md:max-h-[360px] object-contain mx-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {systems.map((system, index) => {
            const Icon = system.icon;
            return (
              <motion.div
                key={system.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                whileHover={{
                  y: -10,
                  rotateX: 3,
                  rotateY: -3,
                  boxShadow:
                    "0px 25px 60px -15px rgba(97, 34, 197, 0.7), 0px 0px 35px rgba(34, 211, 238, 0.3)",
                  borderColor: "rgba(168,85,247,0.6)",
                }}
                style={{ transformPerspective: 1000 }}
                className="group relative flex flex-col bg-black/60 md:backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-7 overflow-hidden transition-colors shadow-lg"
              >
                {!isMobile && (
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 3 + index,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  />
                )}

                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(168,85,247,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.25) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    maskImage:
                      "radial-gradient(circle at top right, black, transparent 70%)",
                    WebkitMaskImage:
                      "radial-gradient(circle at top right, black, transparent 70%)",
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative mb-5 w-fit">
                  {!isMobile && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 8 + index,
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
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 group-hover:bg-black group-hover:border-purple-400 group-hover:text-cyan-400 transition-all duration-300">
                    <Icon size={26} />
                  </div>
                </div>

                <h2 className="relative text-lg md:text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300">
                  {system.title}
                </h2>
                <p className="relative text-sm text-gray-400 leading-relaxed mb-5">
                  {system.description}
                </p>

                <ul className="relative flex flex-col gap-2 mb-5">
                  {system.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <motion.span
                        whileHover={{ scale: 1.3, rotate: 10 }}
                        className="shrink-0 mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/40 flex items-center justify-center"
                      >
                        <Check size={12} className="text-cyan-400" />
                      </motion.span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                  {system.stack.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="px-2.5 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-md text-gray-300 hover:border-purple-500/40 hover:bg-purple-500/10 transition-colors cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          <motion.div
            whileHover={{
              y: -6,
              boxShadow:
                "0px 15px 40px -10px rgba(97, 34, 197, 0.5), 0px 0px 25px rgba(34, 211, 238, 0.2)",
              borderColor: "rgba(168,85,247,0.4)",
            }}
            className="group relative bg-black/60 md:backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden transition-colors"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-transparent to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <h3 className="relative text-xl md:text-2xl font-bold mb-4">
              <span className="text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                &lt;
              </span>{" "}
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Por que sob medida?
              </span>{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
                /&gt;
              </span>
            </h3>
            <p className="relative text-sm md:text-base text-gray-400 leading-relaxed">
              Softwares prontos obrigam o seu negócio a se adaptar a eles.
              Nossos sistemas fazem o contrário: são construídos em cima do seu
              processo, do seu vocabulário e das suas regras. O resultado é{" "}
              <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                menos retrabalho, mais adoção pela equipe e um ROI muito mais
                rápido
              </span>
              .
            </p>
          </motion.div>

          <motion.div
            whileHover={{
              y: -6,
              boxShadow:
                "0px 15px 40px -10px rgba(97, 34, 197, 0.5), 0px 0px 25px rgba(34, 211, 238, 0.2)",
              borderColor: "rgba(168,85,247,0.4)",
            }}
            className="group relative bg-black/60 md:backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden transition-colors"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <h3 className="relative text-xl md:text-2xl font-bold mb-4">
              <span className="text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                &lt;
              </span>{" "}
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                O que está incluso
              </span>{" "}
              <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
                /&gt;
              </span>
            </h3>
            <ul className="relative flex flex-col gap-3">
              {perks.map((perk, i) => (
                <motion.li
                  key={perk}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 text-sm md:text-base text-gray-300"
                >
                  <motion.span
                    animate={{
                      boxShadow: [
                        "0 0 0px rgba(34,211,238,0)",
                        "0 0 15px rgba(34,211,238,0.5)",
                        "0 0 0px rgba(34,211,238,0)",
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500/25 to-cyan-500/25 border border-purple-500/40 flex items-center justify-center shrink-0"
                  >
                    <Check size={14} className="text-cyan-400" />
                  </motion.span>
                  {perk}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-20 relative overflow-hidden bg-gradient-to-br from-purple-500/15 via-black/60 to-blue-600/15 md:backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-10 md:p-14 text-center flex flex-col items-center gap-5 group"
        >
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

          <div className="relative mb-2">
            {!isMobile && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-2xl opacity-50 blur-xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, #a855f7, #22d3ee, #6366f1, #a855f7)",
                }}
              />
            )}
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-[0_0_30px_rgba(97,34,197,0.5)]"
            >
              <LayoutDashboard size={32} className="md:w-10 md:h-10" />
            </motion.div>
          </div>

          <h2 className="relative text-2xl md:text-4xl font-black tracking-tight max-w-2xl text-white">
            Seu processo ainda depende de{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]">
              planilhas
            </span>
            ?
          </h2>

          <p className="relative text-base md:text-lg text-gray-300 max-w-2xl">
            Conte pra gente como o seu negócio funciona hoje. Em poucos dias
            apresentamos um{" "}
            <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              protótipo navegável
            </span>{" "}
            e um orçamento fechado, sem compromisso.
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
            className="relative z-10 mt-3 flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-500 text-black text-base font-bold rounded-full shadow-[0_0_30px_rgba(97,34,197,0.6)] transition-all cursor-pointer overflow-hidden"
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
            <span className="relative">Solicitar orçamento</span>
          </motion.a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { to: "/sites", label: "Ver também: Projetos Web" },
            { to: "/modelos-3d", label: "Ver também: Modelos 3D" },
          ].map((item, i) => (
            <motion.div
              key={item.to}
              whileHover={{
                scale: 1.02,
                boxShadow: "0px 10px 30px -10px rgba(97, 34, 197, 0.6)",
              }}
            >
              <Link
                to={item.to}
                className="group relative flex items-center justify-between px-5 py-4 bg-white/5 hover:bg-purple-500/15 border border-white/10 hover:border-purple-500/50 rounded-xl text-sm font-medium text-gray-300 hover:text-white transition-all overflow-hidden"
              >
                <motion.div
                  animate={{ x: ["-100%", "250%"] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
                />
                <span className="relative">{item.label}</span>
                <ArrowRight
                  size={18}
                  className="relative group-hover:translate-x-1 transition-transform text-cyan-400"
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
