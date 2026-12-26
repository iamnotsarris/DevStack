import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Picture from "./Picture";

/** Topo das páginas internas: título, texto e arte do mascote. */
export default function PageHero({ title, art, artAlt, note, children }) {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 md:pt-32 md:pb-20">
      <div className="stage-light absolute inset-0" aria-hidden="true" />
      <div className="dot-grid absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="enter">
          <Link
            to="/"
            className="mb-8 inline-flex min-h-11 items-center gap-2 text-mist transition-colors hover:text-snow"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Voltar para o início
          </Link>
          <h1 className="text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
            <span className="text-plasma">&lt;</span>
            {title}
            <span className="text-volt">/&gt;</span>
          </h1>
          <div className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            {children}
          </div>
          {note && <p className="mt-6 font-medium text-volt">{note}</p>}
        </div>

        <Picture
          srcSet={art}
          sizes="(min-width: 1024px) 620px, 92vw"
          alt={artAlt}
          width={1200}
          height={750}
          priority
          className="aspect-[16/10] w-full rounded-3xl border border-line object-cover"
        />
      </div>
    </section>
  );
}
