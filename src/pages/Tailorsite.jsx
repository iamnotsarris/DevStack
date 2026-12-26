import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import CtaBand from "../components/ui/CtaBand.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import WhatsappButton from "../components/ui/WhatsappButton.jsx";
import { serviceArt, whatsappUrl } from "../data/content.js";
import { perks, systems } from "../data/systems.js";
import usePageMeta from "../hooks/usePageMeta.js";

const SEE_ALSO = [
  { to: "/sites", label: "Ver também: projetos web" },
  { to: "/modelos-3d", label: "Ver também: modelos 3D" },
];

export default function TailorMade() {
  usePageMeta(
    "Sistemas de gestão sob medida | DevStack",
    "Sistemas de gestão personalizados: estoque, CRM, agendamento, financeiro, produção e painéis administrativos.",
  );

  return (
    <>
      <PageHero
        title="Sistemas de gestão"
        art={serviceArt.systems}
        artAlt="Mascote da DevStack apontando para o painel de um sistema de gestão"
        note="Orçamento gratuito e protótipo em até 7 dias"
      >
        Desenvolvemos sistemas personalizados para resolver o seu processo, do
        estoque ao financeiro, da produção ao atendimento. Nada de planilhas
        soltas: uma plataforma só sua, pensada para o seu negócio.
      </PageHero>

      <section className="shell pb-20 md:pb-28">
        {/* O fundo aparece no gap de 1px e forma as linhas da grade */}
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {systems.map(
            ({ id, icon: Icon, title, description, features, stack }) => (
              <article
                key={id}
                className="group flex flex-col bg-surface p-7 transition-colors hover:bg-raised md:p-8"
              >
                <Icon
                  size={32}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="text-plasma transition-colors group-hover:text-volt"
                />
                <h2 className="mt-5 text-2xl font-semibold">{title}</h2>
                <p className="mt-3 leading-relaxed text-mist">{description}</p>
                <ul className="mt-6 mb-7 space-y-2.5">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        size={18}
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-volt"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto font-mono text-sm text-mist">
                  {stack.join(" + ")}
                </p>
              </article>
            ),
          )}
        </div>
      </section>

      <section className="band border-t border-line bg-surface">
        <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <h2 className="text-3xl font-bold md:text-4xl">
              Por que sob medida?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              Softwares prontos obrigam o seu negócio a se adaptar a eles.
              Nossos sistemas fazem o contrário: são construídos em cima do seu
              processo, do seu vocabulário e das suas regras. O resultado é{" "}
              <strong className="font-semibold text-snow">
                menos retrabalho, mais adoção pela equipe e um ROI muito mais
                rápido
              </strong>
              .
            </p>
          </div>
          <div className="reveal">
            <h2 className="text-3xl font-bold md:text-4xl">
              O que está incluso
            </h2>
            <ul className="mt-5">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-4 border-b border-line py-4 text-lg last:border-0"
                >
                  <Check
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-volt"
                  />
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Seu processo ainda depende de planilhas?"
        action={
          <WhatsappButton
            href={whatsappUrl(
              "Olá! Vim pelo site da DevStack e gostaria de um orçamento para um sistema de gestão.",
            )}
          >
            Solicitar orçamento
          </WhatsappButton>
        }
      >
        Conte pra gente como o seu negócio funciona hoje. Em poucos dias
        apresentamos um protótipo navegável e um orçamento fechado, sem
        compromisso.
      </CtaBand>

      <nav
        className="shell grid gap-4 pt-16 sm:grid-cols-2"
        aria-label="Outros serviços"
      >
        {SEE_ALSO.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className="card group flex items-center justify-between px-6 py-5 text-lg font-medium"
          >
            {label}
            <ArrowRight
              size={20}
              aria-hidden="true"
              className="text-volt transition-transform group-hover:translate-x-1"
            />
          </Link>
        ))}
      </nav>
    </>
  );
}
