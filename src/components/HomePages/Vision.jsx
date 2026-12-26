import { Globe, Zap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const visions = [
  {
    icon: Zap,
    color: "text-flare",
    title: "Eliminar o trabalho manual",
    description:
      "Automatizando tarefas repetitivas para que nossos clientes possam focar no que realmente importa:",
    highlight: "estratégia e criatividade.",
  },
  {
    icon: Globe,
    color: "text-volt",
    title: "Acessibilidade tecnológica",
    description:
      "Levar automação, IoT, sistemas de gestão e controle para a palma da sua mão. Antes restritos a grandes corporações,",
    highlight: "agora para negócios de todos os tamanhos.",
  },
];

function Vision() {
  return (
    <section className="band border-t border-line">
      <div className="shell">
        <SectionHeading title="O que queremos mudar" />
        <div className="grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-line">
          {visions.map(
            ({ icon: Icon, color, title, description, highlight }) => (
              <div key={title} className="reveal md:first:pr-14 md:last:pl-14">
                <Icon
                  size={36}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={color}
                />
                <h3 className="mt-6 text-2xl font-semibold md:text-3xl">
                  {title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-mist">
                  {description}{" "}
                  <strong className="font-semibold text-snow">
                    {highlight}
                  </strong>
                </p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default Vision;
