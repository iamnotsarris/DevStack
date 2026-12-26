import joaoImg from "../assets/team/Joao.jpg?w=240&format=webp";
import victorImg from "../assets/team/victor.jpg?w=240&format=webp";
import PedroLucas from "../assets/team/PedroLucas.jpg?w=240&format=webp";
import James from "../assets/team/James.jpg?w=150&format=webp";
import artModels from "../assets/MascoteImpressao3D.png?w=480;800;1200&format=webp&as=srcset";
import artSites from "../assets/MascoteProjetos.png?w=480;800;1200&format=webp&as=srcset";
import artSystems from "../assets/MascoteSistema.png?w=480;800;1200&format=webp&as=srcset";
import { models } from "./models";
import { websites } from "./websites";

export const serviceArt = {
  models: artModels,
  sites: artSites,
  systems: artSystems,
};

const WHATSAPP_NUMBER = "558994072096";

export const whatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const whatsappLink = whatsappUrl(
  "Olá! Vim pelo site da DevStack e gostaria de falar com um especialista.",
);

export const whatsappLinkModel = whatsappUrl(
  "Olá! Vim pelo site da DevStack e gostaria de pedir uma impressão 3D.",
);

export const navLinks = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "projetos", label: "Projetos" },
  { id: "equipe", label: "Equipe" },
  { id: "contato", label: "Contato" },
];

export const techStacks = [
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg",
    name: "JavaScript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/typescript/typescript-original.svg",
    name: "TypeScript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg",
    name: "React",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
    name: "AWS",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/android/android-original.svg",
    name: "Android",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/androidstudio/androidstudio-original.svg",
    name: "Android Studio",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/angularjs/angularjs-original.svg",
    name: "Angular",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/blender/blender-original.svg",
    name: "Blender",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/c/c-original.svg",
    name: "C",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/docker/docker-original.svg",
    name: "Docker",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/django/django-plain.svg",
    name: "Django",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/trello/trello-plain.svg",
    name: "Trello",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/tailwindcss/tailwindcss-original.svg",
    name: "Tailwind CSS",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/postgresql/postgresql-original.svg",
    name: "PostgreSQL",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/nodejs/nodejs-original.svg",
    name: "Node.js",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/mongodb/mongodb-original.svg",
    name: "MongoDB",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/lua/lua-original.svg",
    name: "Lua",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/latex/latex-original.svg",
    name: "LaTeX",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/jupyter/jupyter-original.svg",
    name: "Jupyter",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/java/java-original.svg",
    name: "Java",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/ionic/ionic-original.svg",
    name: "Ionic",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg",
    name: "HTML5",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/figma/figma-original.svg",
    name: "Figma",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/css3/css3-original.svg",
    name: "CSS",
  },
];

export const services = [
  {
    art: artSites,
    title: "Desenvolvimento Web Fullstack",
    description:
      "Aplicações modernas, escaláveis e responsivas, do banco de dados até a interface do usuário.",
    link: "/sites",
    action: "Ver sites",
  },
  {
    art: artSystems,
    title: "Sistemas de Gestão Sob Medida",
    description:
      "Plataformas de gestão, agendamento e controle construídas para a realidade específica do seu negócio.",
    link: "/sistemas-gestao",
    action: "Ver sistemas",
  },
  {
    art: artModels,
    title: "Modelagem e Impressão 3D",
    description:
      "Modelos e impressões 3D feitos sob medida, do arquivo à peça pronta.",
    link: "/modelos-3d",
    action: "Ver modelos",
  },
];

// Camadas do diagrama interativo da seção "Sobre"
export const stackLayers = [
  {
    id: "interface",
    label: "Interface",
    color: "#e35bf7",
    description: "Sites e painéis que a sua equipe entende no primeiro uso.",
    command: "npm run deploy --painel",
    logs: [
      "Telas responsivas publicadas",
      "Permissões por usuário ativas",
      "Relatórios em PDF e Excel prontos",
    ],
  },
  {
    id: "integracoes",
    label: "APIs e automações",
    color: "#ab7dff",
    description: "Suas ferramentas conversando entre si, sem copiar e colar.",
    command: "npx create-devstack@latest --prod",
    logs: [
      "Automação de fluxos configurada",
      "APIs e webhooks sincronizados",
      "Infraestrutura sob medida ativa",
    ],
  },
  {
    id: "dados",
    label: "Dados",
    color: "#6a8bff",
    description: "Um banco organizado com o vocabulário do seu negócio.",
    command: "psql devstack -f schema.sql",
    logs: [
      "Banco PostgreSQL estruturado",
      "Regras do negócio aplicadas",
      "Histórico disponível para consulta",
    ],
  },
  {
    id: "dispositivos",
    label: "Dispositivos IoT",
    color: "#35e4f0",
    description: "Sensores e controladores ligados direto ao sistema.",
    command: "python3 monitor_edge.py --cluster=local",
    logs: [
      "Telemetria em tempo real iniciada",
      "Controladores embarcados online",
      "Alertas inteligentes habilitados",
    ],
  },
];

export const process = [
  {
    step: "01",
    title: "Diagnóstico",
    description:
      "Entendemos o problema, o processo atual e onde a automação gera mais impacto.",
  },
  {
    step: "02",
    title: "Prototipagem",
    description:
      "Validamos a solução com protótipos rápidos antes de investir em desenvolvimento completo.",
  },
  {
    step: "03",
    title: "Desenvolvimento",
    description:
      "Construímos com tecnologias modernas, testando cada etapa para garantir qualidade e escala.",
  },
  {
    step: "04",
    title: "Suporte Contínuo",
    description:
      "Acompanhamos o sistema em produção e evoluímos a solução junto com o crescimento do negócio.",
  },
];

export const projects = [
  {
    tag: "FULLSTACK",
    title: "ResourceFlow",
    description:
      "Sistema de gestão e agendamento de recursos focado em escalabilidade e controle eficiente.",
    stack: ["Node.js", "React"],
  },
  {
    tag: "IOT & EMBARCADOS",
    title: "AC-Controller",
    description:
      "Sistema inteligente de controle de ar-condicionado utilizando hardware embarcado e comunicação via rede.",
    stack: ["C++", "ESP32"],
  },
  {
    tag: "VISÃO COMPUTACIONAL",
    title: "Totem Reconhecimento",
    description:
      "Controle de acesso seguro e automatizado utilizando reconhecimento facial, visão computacional e IoT.",
    stack: ["Python", "OpenCV"],
  },
];

export const team = [
  // {
  //   name: "Philipe",
  //   role: "Desenvolvedor",
  //   image: philipeImg,
  //   description: "Desenvolvedor Júnior com foco em aprendizagem e construir ideias inovadoras.",
  // },
  {
    name: "Victor Sarrís",
    role: "Criador e Lead Developer",
    image: victorImg,
    description:
      "Desenvolvedor Fullstack com grande foco em IoT, Sistemas Embarcados e Web. Transformando ideias em soluções reais.",
  },
  {
    name: "João Vitor Fialho",
    role: "Desenvolvedor",
    image: joaoImg,
    description:
      "Desenvolvedor hábil e prático com foco na concretização de ideias.",
  },
  {
    name: "James Dean",
    role: "Desenvolvedor",
    image: James,
    description:
      "Desenvolvedor hábil e prático com foco na concretização de ideias.",
  },
  {
    name: "Pedro Lucas",
    role: "Desenvolvedor",
    image: PedroLucas,
    description:
      "Desenvolvedor hábil e prático com foco na concretização de ideias.",
  },
];

export const stats = [
  { value: websites.length, label: "sites e sistemas no ar" },
  { value: models.length, label: "modelos 3D no catálogo" },
  { value: techStacks.length, label: "tecnologias no radar" },
  { value: team.length, label: "desenvolvedores dedicados" },
];
