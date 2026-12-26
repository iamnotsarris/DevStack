import { useMemo, useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import LazySketchfab from "../components/LazySketchfab.jsx";
import CtaBand from "../components/ui/CtaBand.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import WhatsappButton from "../components/ui/WhatsappButton.jsx";
import { serviceArt, whatsappUrl } from "../data/content.js";
import { CATEGORIES, models } from "../data/models.js";
import usePageMeta from "../hooks/usePageMeta.js";

const ALL = CATEGORIES[0];

// Busca sem diferenciar acentos: "sao miguel" encontra "São Miguel"
const normalize = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export default function Models3D() {
  usePageMeta(
    "Modelos 3D interativos | DevStack",
    "Explore nosso catálogo interativo de modelos 3D. Gire cada peça e peça sua impressão personalizada sob demanda.",
  );
  const [category, setCategory] = useState(ALL);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const query = normalize(search.trim());
    return models.filter(
      (model) =>
        (category === ALL || model.category === category) &&
        normalize(`${model.title} ${model.description}`).includes(query),
    );
  }, [category, search]);

  return (
    <>
      <PageHero
        title="Modelos 3D"
        art={serviceArt.models}
        artAlt="Mascote da DevStack ao lado de uma impressora 3D e várias peças impressas"
        note="Impressão personalizada sob demanda"
      >
        Explore nossos projetos em 3D. Gire e dê zoom para ver cada detalhe
        antes de encomendar a sua peça.
      </PageHero>

      <section className="band border-t border-line !pt-10">
        <div className="shell">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtrar por categoria"
            >
              {CATEGORIES.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => setCategory(name)}
                  className={`min-h-11 rounded-xl border px-4 font-medium transition-colors ${
                    category === name
                      ? "border-volt bg-volt text-ink"
                      : "border-line text-mist hover:border-plasma hover:text-snow"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <label className="relative w-full lg:w-72">
              <span className="sr-only">Buscar modelo 3D</span>
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-mist"
              />
              <input
                id="busca-modelo"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar modelo"
                className="min-h-12 w-full rounded-xl border border-line bg-surface pr-4 pl-11 text-base placeholder:text-mist"
              />
            </label>
          </div>

          <p className="mb-6 text-mist" aria-live="polite">
            {filtered.length === 1 ? "1 modelo" : `${filtered.length} modelos`}
          </p>

          {filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((model) => (
                <article
                  key={model.id}
                  className="card card-hover flex flex-col overflow-hidden"
                >
                  <LazySketchfab model={model} />
                  <div className="flex grow flex-col p-6">
                    <p className="text-sm font-medium text-plasma">
                      {model.category}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold">
                      {model.title}
                    </h2>
                    <p className="mt-2 mb-6 leading-relaxed text-mist">
                      {model.description}
                    </p>
                    <a
                      href={whatsappUrl(
                        `Olá! Vi o modelo "${model.title}" no portfólio 3D e gostaria de solicitar um orçamento.`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost mt-auto"
                    >
                      <MessageCircle
                        size={18}
                        aria-hidden="true"
                        className="text-volt"
                      />
                      Solicitar impressão
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="card px-6 py-16 text-center">
              <p className="mb-5 text-lg">
                Nenhum modelo encontrado com esses filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory(ALL);
                  setSearch("");
                }}
                className="btn btn-ghost"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        title="Tem o seu próprio arquivo 3D?"
        action={
          <WhatsappButton
            href={whatsappUrl(
              "Olá! Vim pelo site da DevStack e quero enviar o meu arquivo 3D para impressão.",
            )}
          >
            Enviar meu modelo
          </WhatsappButton>
        }
      >
        Envie o seu modelo em STL, OBJ ou STEP e nós cuidamos de tudo:
        imprimimos, fazemos o acabamento e entregamos a peça pronta para você.
      </CtaBand>
    </>
  );
}
