// "thumb" é o caminho da miniatura oficial. Para um modelo novo, pegue em:
// https://sketchfab.com/oembed?url=https://sketchfab.com/models/ID (campo thumbnail_url)
export const CATEGORIES = [
  "Todos",
  "Arte Sacra",
  "Geek & Pop",
  "Chaveiros",
  "Decoração & Setup",
];

export const models = [
  {
    id: "1",
    title: "São Miguel Arcanjo",
    category: "Arte Sacra",
    description:
      "Réplica detalhada da escultura clássica com escudo e espada, ideal para decoração ou arte sacra.",
    sketchfabId: "cea7631807214295aa081e7b0d7f64a0",
    thumb: "b476f2efc4d647bfaa52d2ef1453a79c/3e0addeb5dab4bd6bb7e4d01f6fe128f",
  },
  {
    id: "2",
    title: "São Miguel Arcanjo V2",
    category: "Arte Sacra",
    description: "Modelo decorativo de um anjo em pose de guarda ou ascensão.",
    sketchfabId: "6a0092e40d1e465f986288583825b529",
    thumb: "d955e718afb342889115f2d408441dc8/492d661797834c61a9af8f579839089f",
  },
  {
    id: "3",
    title: "Estátua de Jesus Moderna",
    category: "Arte Sacra",
    description:
      "Reprodução em 3D do famoso monumento brasileiro de braços abertos.",
    sketchfabId: "5d026aa357dd423e8ead785788387b76",
    thumb: "a838203749624cf1ac8a27fc2eb6ef45/16e982546c1749d595fcdd20b13d20aa",
  },
  {
    id: "4",
    title: "Máscara de Samurai",
    category: "Geek & Pop",
    description: "Máscara decorativa inspirada na estética e tradição Bushido.",
    sketchfabId: "f07d72075d80415da4082fc603e1a101",
    thumb: "763bd32b46dd42f09c460c7f029e933f/c9e857c15b4b4596b80ad782b9064155",
  },
  {
    id: "5",
    title: "Protótipo Robótico",
    category: "Geek & Pop",
    description:
      "Modelo articulado de inspiração robótica para coleção, pintura ou exibição.",
    sketchfabId: "e4cde9b7919c49e7be13446b49e118ff",
    thumb: "9e976d4632304dfe9847cbc2566fc76c/aacf2f64450241d588dccef0e15fbbf6",
  },
  {
    id: "6",
    title: "Símbolos Autobots e Decepticons",
    category: "Geek & Pop",
    description: "Emblemas clássicos dos Autobots e Decepticons em relevo 3D.",
    sketchfabId: "3daebbc52b4342a7907edfe8d421b1cb",
    thumb: "3c400c1bcded4089add4814476adfa8b/9793037fd20c4696a08ab85ce5a44ccb",
  },
  {
    id: "7",
    title: "Conjunto de Chaveiros Circulares",
    category: "Chaveiros",
    description:
      "Três peças compactas com alça lateral, ideais para chaveiros personalizados ou etiquetas de identificação.",
    sketchfabId: "f0e8200bea834f1d904f036fec5035e8",
    thumb: "877def270e694ba2a171fdba56ed1e9f/0e7175a218ee4e84a4cf8fe640a1e933",
  },
  {
    id: "8",
    title: "Chaveiro de Husky Siberiano",
    category: "Chaveiros",
    description: "Chaveiro temático resistente e leve para o uso no dia a dia.",
    sketchfabId: "d1a39b7d39e94e4684ea4a54e520b2ce",
    thumb: "c19561b2dff24ab6bec5838669f09a51/b839cf7c2bfa45838a3217e426098fc7",
  },
  {
    id: "9",
    title: "Suporte Decorativo para Controle",
    category: "Decoração & Setup",
    description: "Compatível com controles de Xbox e PlayStation.",
    sketchfabId: "3db44875076042ad8bfa3949baffae60",
    thumb: "2de3c411cbbb4e919ffeefcb9abd8233/a7afb1454c8b4641ad56e4a272426879",
  },
  {
    id: "10",
    title: "Totoro - Studio Ghibli",
    category: "Decoração & Setup",
    description: "Miniatura decorativa do Totoro para estantes e setups.",
    sketchfabId: "f069618a0d7e43a1b8d925ef04717a9d",
    thumb: "1c07aa00278c4c1db32ab068073f4b37/60d6d965156444d28d009e51cd8291c7",
  },
];

export const modelThumb = ({ sketchfabId, thumb }) =>
  `https://media.sketchfab.com/models/${sketchfabId}/thumbnails/${thumb}.jpeg`;

export const modelEmbed = ({ sketchfabId }) =>
  `https://sketchfab.com/models/${sketchfabId}/embed?autospin=1&autostart=1&transparent=1&ui_theme=dark&graph_optimizer=1&scrollwheel=0`;
