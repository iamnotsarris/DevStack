import usePageMeta from "../hooks/usePageMeta";
import Hero from "../components/HomePages/Hero.jsx";
import TechMarquee from "../components/HomePages/TechMarquee.jsx";
import About from "../components/HomePages/About.jsx";
import Services from "../components/HomePages/Services.jsx";
import Projects from "../components/HomePages/Projects.jsx";
import Vision from "../components/HomePages/Vision.jsx";
import Process from "../components/HomePages/Process.jsx";
import Team from "../components/HomePages/Team.jsx";
import CTA from "../components/HomePages/CTA.jsx";

function Home() {
  usePageMeta(
    "DevStack | Automação, IoT e Desenvolvimento Web",
    "DevStack: automação de processos, IoT, sistemas embarcados e desenvolvimento web fullstack sob medida para o seu negócio.",
  );

  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Services />
      <Projects />
      <Vision />
      <Process />
      <Team />
      <CTA />
    </>
  );
}

export default Home;
