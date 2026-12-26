import { ArrowUpRight } from "lucide-react";
import CtaBand from "../components/ui/CtaBand.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Picture from "../components/ui/Picture.jsx";
import WhatsappButton from "../components/ui/WhatsappButton.jsx";
import { serviceArt, whatsappUrl } from "../data/content.js";
import { websites } from "../data/websites.js";
import usePageMeta from "../hooks/usePageMeta.js";

function Project({ project, featured }) {
  const { title, description, techs, image, url } = project;

  return (
    <article
      className={`card card-hover group relative flex flex-col overflow-hidden ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]" : "reveal"
      }`}
    >
      <div className="overflow-hidden border-b border-line lg:h-full">
        <Picture
          srcSet={image}
          sizes={
            featured
              ? "(min-width: 1024px) 720px, 92vw"
              : "(min-width: 768px) 46vw, 92vw"
          }
          alt={`Tela inicial do projeto ${title}`}
          width={1280}
          height={720}
          className={`aspect-video w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
            featured ? "lg:aspect-auto lg:h-full lg:object-left-top" : ""
          }`}
        />
      </div>
      <div className="flex grow flex-col p-6 md:p-8">
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        <p className="mt-3 leading-relaxed text-mist">{description}</p>
        <ul className="mt-5 mb-7 flex flex-wrap gap-2">
          {techs.map((tech) => (
            <li
              key={tech}
              className="rounded-lg bg-raised px-3 py-1.5 text-sm text-mist"
            >
              {tech}
            </li>
          ))}
        </ul>
        {/* after:inset-0 deixa o card inteiro clicável */}
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start font-semibold text-volt after:absolute after:inset-0"
        >
          Visitar o site
          <span className="sr-only">{title} (abre em nova aba)</span>
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </article>
  );
}

export default function Websites() {
  usePageMeta(
    "Projetos web | DevStack",
    "Sites e sistemas web desenvolvidos pela DevStack, entregues e funcionando.",
  );

  return (
    <>
      <PageHero
        title="Projetos web"
        art={serviceArt.sites}
        artAlt="Mascote da DevStack apresentando telas de projetos web"
        note="Projetos reais, entregues e funcionando"
      >
        Conheça alguns dos sites e sistemas que já tiramos do papel. Soluções
        modernas, rápidas e focadas em resultados.
      </PageHero>

      <section className="shell grid gap-6 pb-24 md:grid-cols-2 md:gap-8">
        {websites.map((project, i) => (
          <Project key={project.id} project={project} featured={i === 0} />
        ))}
      </section>

      <CtaBand
        title="O próximo projeto pode ser o seu."
        action={
          <WhatsappButton
            href={whatsappUrl(
              "Olá! Vi os projetos web no site da DevStack e gostaria de um orçamento.",
            )}
          >
            Solicitar orçamento
          </WhatsappButton>
        }
      >
        Conte o que você precisa e mostramos o melhor caminho para colocar a sua
        ideia no ar.
      </CtaBand>
    </>
  );
}
