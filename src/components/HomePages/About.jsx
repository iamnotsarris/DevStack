import { useState } from "react";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";
import StackDiagram from "./StackDiagram";
import { stackLayers, stats } from "../../data/content";

function Console({ layer }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-line bg-raised px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f6d]" />
        <span className="size-3 rounded-full bg-[#ffc24b]" />
        <span className="size-3 rounded-full bg-[#3ddc97]" />
        <span className="ml-2 truncate text-mist">devstack: {layer.id}</span>
      </div>
      {/* A "key" reinicia a animação das linhas ao trocar de camada */}
      <div key={layer.id} className="min-h-[11.5rem] space-y-2.5 p-5">
        <p className="break-words">
          <span className="text-volt">$ </span>
          {layer.command}
        </p>
        {layer.logs.map((log, i) => (
          <p
            key={log}
            className="log-line flex items-start gap-2.5 text-mist"
            style={{ animationDelay: `${0.15 + i * 0.14}s` }}
          >
            <Check
              size={16}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#3ddc97]"
            />
            {log}
          </p>
        ))}
        <p aria-hidden="true">
          <span className="text-volt">$ </span>
          <span className="cursor inline-block h-4 w-2 bg-volt align-middle" />
        </p>
      </div>
    </div>
  );
}

function About() {
  const [activeId, setActiveId] = useState(stackLayers[0].id);
  const active = stackLayers.find((layer) => layer.id === activeId);

  return (
    <section id="sobre" className="band">
      <div className="shell">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-x-20">
          <SectionHeading title="Mais sobre nós" className="!mb-0">
            A DevStack nasceu da necessidade de otimizar processos repetitivos e
            transformar ideias complexas em sistemas ágeis. Usamos tecnologias
            modernas e arquiteturas escaláveis para entregar não apenas código,
            mas{" "}
            <strong className="font-semibold text-snow">
              tempo e produtividade
            </strong>{" "}
            para os nossos clientes.
          </SectionHeading>

          <div className="reveal lg:row-span-2">
            <StackDiagram
              layers={stackLayers}
              activeId={activeId}
              onSelect={setActiveId}
            />
          </div>

          <div>
            <div className="mb-6" role="group" aria-label="Camadas do sistema">
              {stackLayers.map((layer) => {
                const isActive = layer.id === activeId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(layer.id)}
                    className={`grid w-full grid-cols-[auto_1fr] items-baseline gap-x-4 border-b border-line py-3.5 text-left transition-colors sm:grid-cols-[auto_11rem_1fr] ${
                      isActive ? "text-snow" : "text-mist hover:text-snow"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-2.5 rounded-[3px] transition-transform ${isActive ? "scale-150" : ""}`}
                      style={{ backgroundColor: layer.color }}
                    />
                    <span className="text-lg font-semibold">{layer.label}</span>
                    <span className="col-start-2 text-mist sm:col-start-3">
                      {layer.description}
                    </span>
                  </button>
                );
              })}
            </div>

            <Console layer={active} />
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 md:mt-24 lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-44 text-mist">{label}</dt>
              <dd className="text-6xl leading-none font-bold tracking-tight md:text-7xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
