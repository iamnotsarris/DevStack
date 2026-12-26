import SIGEP from "../assets/Websites/sigep.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import RESOURCEFLOW from "../assets/Websites/resourceflow.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import LEADINGPAGE from "../assets/Websites/LeadingPage.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import VITTA from "../assets/Websites/Vitta.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import AGROGESTOR from "../assets/Websites/AgroGestor.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import EVENTFLOW from "../assets/Websites/EventFlow.png?w=480;800;1280&format=webp&quality=78&as=srcset";
import FITMANAGER from "../assets/Websites/FitManager.png?w=480;800;1280&format=webp&quality=78&as=srcset";

export const websites = [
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
