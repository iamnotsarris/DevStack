import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Picture from "../ui/Picture";
import { websites } from "../../data/websites";

const FEATURED = ["SIGEP", "Resource Flow", "FitManager", "AgroGestor"].map(
  (title) => websites.find((site) => site.title === title),
);

function Projects() {
  return (
    <section id="projetos" className="band">
      <div className="shell">
        <SectionHeading title="Projetos no ar">
          Sites e sistemas entregues e funcionando. Clique para abrir qualquer
          um deles.
        </SectionHeading>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-12">
          {FEATURED.map(({ id, title, techs, image, url }, i) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noreferrer"
              className={`reveal group block ${
                i === 0 || i === 3 ? "md:col-span-7" : "md:col-span-5"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-line transition-colors group-hover:border-plasma">
                <Picture
                  srcSet={image}
                  sizes="(min-width: 1280px) 700px, (min-width: 768px) 56vw, 92vw"
                  alt={`Tela inicial do ${title}`}
                  width={1280}
                  height={720}
                  className={`aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] md:aspect-auto md:h-[clamp(15rem,29vw,24rem)] ${
                    i === 2 ? "object-left-top" : "object-top"
                  }`}
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">{title}</h3>
                  <p className="mt-1 text-mist">
                    {techs.slice(0, 3).join(", ")}
                  </p>
                </div>
                <ArrowUpRight
                  size={24}
                  aria-label="Abre em nova aba"
                  className="mt-1 shrink-0 text-volt transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </a>
          ))}
        </div>

        <Link to="/sites" className="btn btn-ghost group mt-12">
          Ver os {websites.length} projetos
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="text-volt transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}

export default Projects;
