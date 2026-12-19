import joaoImg from "../assets/team/Joao.jpg";
import victorImg from "../assets/team/victor.webp";
import PedroLucas from "../assets/team/PedroLucas.jpg";
import James from "../assets/team/James.jpg";

export const WHATSAPP_BASE_URL = "https://wa.me/558994072096";

export function buildWhatsappLink(message) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const whatsappLink = buildWhatsappLink(
  "Olá! Vim pelo site da DevStack e gostaria de falar com um especialista.",
);

export const whatsappLinkModel = buildWhatsappLink(
  "Olá! Vim pelo site da DevStack e gostaria de pedir uma impressão 3D.",
);

export const navLinks = [
  { id: "sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  // { id: "projetos", label: "Projetos" },
  { id: "equipe", label: "Equipe" },
  { id: "contato", label: "Contato" },
];

export const techStacks = [
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    alt: "javascript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    alt: "typescript",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    alt: "react",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-line-wordmark.svg",
    alt: "aws",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
    alt: "android",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
    alt: "androidstudio",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
    alt: "angularjs",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg",
    alt: "blender",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    alt: "c",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    alt: "docker",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    alt: "django",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg",
    alt: "trello",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg",
    alt: "tailwindcss",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    alt: "postgresql",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    alt: "nodejs",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    alt: "mongodb",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/lua/lua-original.svg",
    alt: "lua",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/latex/latex-original.svg",
    alt: "latex",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    alt: "jupyter",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    alt: "java",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg",
    alt: "ionic",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    alt: "html5",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    alt: "figma",
  },
  {
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    alt: "css",
  },
];

export const services = [
  {
    icon: "Bot",
    title: "Modelamento 3D",
    description: "Modelos e impressão 3d feitos sob medida. ",
    link: "/modelos-3d",
  },
  {
    icon: "Code2",
    title: "Desenvolvimento Web Fullstack",
    description:
      "Aplicações modernas, escaláveis e responsivas — do banco de dados até a interface do usuário.",
    link: "/sites",
  },
  {
    icon: "LayoutDashboard",
    title: "Sistemas de Gestão Sob Medida",
    description:
      "Plataformas de gestão, agendamento e controle construídas para a realidade específica do seu negócio.",
    link: "/sistemas-gestao",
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
  { value: `${projects.length}`, label: "Projetos em produção" },
  { value: `${techStacks.length}+`, label: "Tecnologias no radar" },
  { value: `${team.length}`, label: "Desenvolvedores dedicados" },
  { value: "100%", label: "Foco em resultado" },
];
