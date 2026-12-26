import { useEffect } from "react";

/** Define o título e a descrição da página atual. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", description);
    }
  }, [title, description]);
}
