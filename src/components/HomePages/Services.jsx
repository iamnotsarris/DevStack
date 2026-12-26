import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Picture from "../ui/Picture";
import { services } from "../../data/content";

function Services() {
  return (
    <section id="servicos" className="band border-y border-line bg-surface">
      <div className="shell">
        <SectionHeading title="Nossos serviços" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, description, art, link, action }) => (
            <Link
              key={link}
              to={link}
              className="card reveal group flex flex-col overflow-hidden !bg-ink md:max-lg:last:col-span-2"
            >
              <div className="overflow-hidden">
                <Picture
                  srcSet={art}
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 92vw"
                  alt=""
                  width={1200}
                  height={800}
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] md:max-lg:group-last:aspect-[5/2]"
                />
              </div>
              <div className="flex grow flex-col p-6 md:p-7">
                <h3 className="text-2xl leading-tight font-semibold">
                  {title}
                </h3>
                <p className="mt-3 mb-7 leading-relaxed text-mist">
                  {description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 font-semibold text-volt">
                  {action}
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
