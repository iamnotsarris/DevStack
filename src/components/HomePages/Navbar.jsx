import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../../data/content";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import SectionLink from "../layout/SectionLink";
import WhatsappButton from "../ui/WhatsappButton";
import Brand from "../ui/Brand";

const SECTION_IDS = navLinks.map((link) => link.id);

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const activeId = useScrollSpy(SECTION_IDS, pathname === "/");

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setMenuOpen(false);
    // Fecha se a tela crescer até o layout de desktop
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => setMenuOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav
        className="shell flex h-[4.5rem] items-center justify-between gap-6"
        aria-label="Principal"
      >
        <Brand onClick={() => setMenuOpen(false)} />

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map(({ id, label }) => (
            <SectionLink
              key={id}
              id={id}
              aria-current={activeId === id ? "true" : undefined}
              className={`relative px-4 py-3 font-medium transition-colors after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-volt after:transition-transform ${
                activeId === id
                  ? "text-snow after:scale-x-100"
                  : "text-mist after:scale-x-0 hover:text-snow"
              }`}
            >
              {label}
            </SectionLink>
          ))}
        </div>

        <WhatsappButton className="hidden !min-h-11 !px-5 !py-2 lg:inline-flex">
          Fale conosco
        </WhatsappButton>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="-mr-2 grid size-11 place-items-center rounded-xl lg:hidden"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        className="read-progress absolute inset-x-0 top-[4.5rem] h-0.5 bg-gradient-to-r from-flare via-plasma to-volt"
        aria-hidden="true"
      />

      {menuOpen && (
        <div
          id="menu-mobile"
          className="shell h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink pt-4 pb-8 lg:hidden"
        >
          {navLinks.map(({ id, label }) => (
            <SectionLink
              key={id}
              id={id}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-line py-4 text-2xl font-medium"
            >
              {label}
            </SectionLink>
          ))}
          <WhatsappButton className="mt-8 w-full">Fale conosco</WhatsappButton>
        </div>
      )}
    </header>
  );
}

export default Navbar;
