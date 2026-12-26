import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import { navLinks, whatsappLink } from "../../data/content";
import SectionLink from "../layout/SectionLink";
import Brand from "../ui/Brand";

const PAGES = [
  { to: "/sites", label: "Projetos web" },
  { to: "/sistemas-gestao", label: "Sistemas de gestão" },
  { to: "/modelos-3d", label: "Modelos 3D" },
];

const linkClass =
  "inline-flex min-h-10 items-center gap-2 text-mist transition-colors hover:text-snow";

function Footer() {
  return (
    <footer className="shell pt-16 pb-10">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-sm leading-relaxed text-mist">
            Automação, IoT e desenvolvimento web sob medida para transformar
            processos em resultado.
          </p>
          <p className="mt-5 flex items-center gap-2.5 font-medium">
            <span
              className="size-2.5 rounded-full bg-[#3ddc97]"
              aria-hidden="true"
            />
            Disponível para novos projetos
          </p>
        </div>

        <nav aria-labelledby="rodape-navegacao">
          <h2 id="rodape-navegacao" className="mb-3 font-semibold">
            Navegação
          </h2>
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <SectionLink id={id} className={linkClass}>
                  {label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="rodape-servicos">
          <h2 id="rodape-servicos" className="mb-3 font-semibold">
            Serviços
          </h2>
          <ul>
            {PAGES.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-semibold">Contato</h2>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            <MessageCircle size={18} aria-hidden="true" className="text-volt" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-2 border-t border-line pt-7 text-sm text-mist sm:flex-row sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} DevStack. Todos os direitos
          reservados.
        </p>
        <p className="flex items-center gap-1.5">
          Feito com
          <Heart
            size={14}
            aria-label="amor"
            className="fill-flare text-flare"
          />
          e muito código
        </p>
      </div>
    </footer>
  );
}

export default Footer;
