import SectionHeading from "./SectionHeading";
import { process } from "../../data/content";

const NODE_COLORS = ["#e35bf7", "#ab7dff", "#6a8bff", "#35e4f0"];

function Process() {
  return (
    <section className="band border-y border-line bg-surface">
      <div className="shell">
        <SectionHeading title="Do problema à solução" />

        <div className="relative">
          <div
            aria-hidden="true"
            className="draw-line absolute top-[0.6875rem] right-0 left-0 hidden h-0.5 bg-gradient-to-r from-flare via-plasma to-volt lg:block"
          />
          <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(({ step, title, description }, i) => (
              <li
                key={step}
                className="relative border-l-2 border-line pb-10 pl-8 last:pb-0 sm:border-0 sm:pl-0 lg:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 -left-[0.8125rem] block size-6 rounded-lg border-4 border-surface sm:static"
                  style={{ backgroundColor: NODE_COLORS[i] }}
                />
                <h3 className="text-xl font-semibold sm:mt-6">{title}</h3>
                <p className="mt-2.5 leading-relaxed text-mist">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Process;
