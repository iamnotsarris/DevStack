import SectionHeading from "./SectionHeading";
import { team } from "../../data/content";

function Team() {
  return (
    <section id="equipe" className="band">
      <div className="shell">
        <SectionHeading title="Equipe" />
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ name, role, image, description }) => (
            <li
              key={name}
              className="reveal grid grid-cols-[auto_1fr] items-start gap-x-5 sm:block"
            >
              <img
                src={image}
                alt={`Foto de ${name}`}
                width={128}
                height={128}
                loading="lazy"
                decoding="async"
                className="size-24 rounded-3xl object-cover sm:mb-6 sm:size-32"
              />
              <div>
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="mt-1 font-medium text-volt">{role}</p>
                <p className="mt-3 leading-relaxed text-mist">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Team;
