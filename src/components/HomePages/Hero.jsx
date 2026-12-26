import { ArrowRight, Cpu, Layers, Terminal, Workflow } from "lucide-react";
import mascot from "../../assets/Mascote.png?w=420;640;960&format=webp&quality=72&as=srcset";
import SectionLink from "../layout/SectionLink";
import Picture from "../ui/Picture";
import WhatsappButton from "../ui/WhatsappButton";

const CAPABILITIES = [
  { label: "Scripts automatizados", icon: Terminal },
  { label: "Sistemas inteligentes", icon: Cpu },
  { label: "Integração de APIs", icon: Workflow },
  { label: "Soluções sob medida", icon: Layers },
];

// Anel da logo: a metade de trás passa atrás do mascote, a da frente por cima
const ORBIT_BACK = "M 20 330 A 290 92 -18 0 1 572 150";
const ORBIT_FRONT = "M 572 150 A 290 92 -18 0 1 20 330";

function Orbit({ path, id, front = false }) {
  return (
    <svg
      viewBox="0 0 600 480"
      fill="none"
      overflow="visible"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[-6%] top-[14%] w-[112%] max-w-none"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#e35bf7" />
          <stop offset=".5" stopColor="#7a6bff" />
          <stop offset="1" stopColor="#35e4f0" />
        </linearGradient>
      </defs>
      <path
        d={path}
        stroke={`url(#${id})`}
        strokeWidth="26"
        strokeLinecap="round"
        opacity=".16"
      />
      <path
        d={path}
        stroke={`url(#${id})`}
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* O ponto existe nos dois lados; o da frente some enquanto dá a volta por trás */}
      <circle
        r="9"
        fill="#f5f2ff"
        className={`orbit-dot ${front ? "orbit-dot-front" : ""}`}
      />
    </svg>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[min(100svh,60rem)] items-center overflow-hidden pt-24 pb-14 lg:pb-10"
    >
      <div className="stage-light absolute inset-0" aria-hidden="true" />
      <div className="dot-grid absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-x-10">
        <div className="enter relative z-10 lg:self-end">
          <h1 className="text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1] font-bold">
            Automatize o seu{" "}
            <span className="brand-text whitespace-nowrap">dia a dia</span> com
            engenharia de ponta.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
            Conectamos software sob medida, integrações inteligentes e
            dispositivos IoT para eliminar tarefas repetitivas e escalar sua
            operação.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <WhatsappButton />
            <SectionLink id="projetos" className="btn btn-ghost group">
              Ver projetos
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="text-volt transition-transform group-hover:translate-x-1"
              />
            </SectionLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:row-span-2 lg:max-w-[36rem]">
          <Orbit path={ORBIT_BACK} id="orbit-back" />
          <div className="float relative">
            <Picture
              srcSet={mascot}
              sizes="(min-width: 1024px) 576px, 400px"
              alt="Mascote da DevStack, um robô de moletom segurando um notebook"
              width={960}
              height={960}
              priority
              className="mascot-fade w-full"
            />
          </div>
          <Orbit path={ORBIT_FRONT} id="orbit-front" front />
        </div>

        <ul className="grid max-w-xl lg:self-start grid-cols-1 gap-x-8 gap-y-3 min-[420px]:grid-cols-2">
          {CAPABILITIES.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3 text-mist">
              <Icon
                size={18}
                aria-hidden="true"
                className="shrink-0 text-plasma"
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
