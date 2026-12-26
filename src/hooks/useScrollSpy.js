import { useEffect, useState } from "react";

/**
 * Retorna o id da seção que cruza o meio da tela (ou null).
 * "ids" precisa ser uma referência estável, definida fora do componente.
 */
export function useScrollSpy(ids, enabled = true) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          setActiveId((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids, enabled]);

  return enabled ? activeId : null;
}
