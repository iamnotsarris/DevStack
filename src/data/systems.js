import {
  Boxes,
  CalendarClock,
  Factory,
  LayoutDashboard,
  Users,
  Wallet,
} from "lucide-react";

export const systems = [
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

export const perks = [
  "Feito sob medida para o seu processo",
  "Treinamento e suporte inclusos",
  "Hospedagem e manutenção contínua",
  "Integração com sistemas já existentes",
];
