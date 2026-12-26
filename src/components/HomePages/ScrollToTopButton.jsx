import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label="Voltar ao topo"
      inert={!visible}
      className={`fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-2xl border border-line bg-raised text-volt transition duration-200 hover:border-volt ${
        visible ? "" : "translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
}

export default ScrollToTopButton;
