import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import Navbar from "../HomePages/Navbar";
import Footer from "../HomePages/Footer";
import ScrollToTopButton from "../HomePages/ScrollToTopButton";

export default function Layout() {
  const { pathname, state, key } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  // Leva até a seção pedida, ou ao topo ao trocar de página.
  // Em "voltar/avançar" (POP) o navegador restaura a posição sozinho.
  useEffect(() => {
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (navigationType === "POP") return;

    const behavior = changedPage ? "instant" : "auto";
    const section = state?.section && document.getElementById(state.section);
    if (section) section.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, state, key, navigationType]);

  return (
    <>
      <button
        type="button"
        onClick={() => mainRef.current?.focus()}
        className="btn btn-primary fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Pular para o conteúdo
      </button>
      <Navbar />
      <main ref={mainRef} tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
