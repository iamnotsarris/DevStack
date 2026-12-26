import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Página não encontrada | DevStack");

  return (
    <section className="shell flex min-h-[80vh] flex-col items-start justify-center">
      <h1 className="text-4xl font-bold md:text-6xl">
        Esta página não existe.
      </h1>
      <p className="mt-4 mb-8 text-lg text-mist">
        O endereço pode ter mudado. Tudo o que fazemos está no início.
      </p>
      <Link to="/" className="btn btn-primary">
        Ir para o início
      </Link>
    </section>
  );
}
