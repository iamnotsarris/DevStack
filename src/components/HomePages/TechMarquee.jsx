import { techStacks } from "../../data/content";

function TechList({ hidden }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-12 pr-12"
      aria-hidden={hidden || undefined}
    >
      {techStacks.map(({ name, src }) => (
        <li
          key={name}
          className="flex items-center gap-3 font-medium whitespace-nowrap text-mist"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-[#ece8fb]">
            <img
              src={src}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              decoding="async"
              className="size-6 object-contain"
            />
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}

function TechMarquee() {
  return (
    <section
      className="marquee-wrap border-y border-line bg-surface py-6"
      aria-label="Tecnologias que usamos"
    >
      {/* Lista duplicada para o laço contínuo */}
      <div className="marquee">
        <TechList />
        <TechList hidden />
      </div>
    </section>
  );
}

export default TechMarquee;
