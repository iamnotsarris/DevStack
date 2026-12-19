import { useEffect, useState } from "react";

export function useScrollSpy(ids, options) {
  const [activeId, setActiveId] = useState(ids[0] ?? null);
  const idsKey = ids.join(",");

  useEffect(() => {
    const idList = idsKey ? idsKey.split(",") : [];
    const elements = idList
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
        ...options,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [idsKey, options]);

  return activeId;
}
