/** Faixa final de contato, usada na home e nas páginas internas. */
export default function CtaBand({ id, title, children, action }) {
  return (
    <section id={id} className="cta-field relative overflow-hidden">
      <svg
        viewBox="0 0 600 480"
        className="pointer-events-none absolute top-1/2 right-0 hidden w-[52rem] -translate-y-1/2 translate-x-1/4 opacity-50 md:block"
        fill="none"
        aria-hidden="true"
      >
        <g transform="rotate(-18 300 240)" stroke="#fff">
          <ellipse
            cx="300"
            cy="240"
            rx="280"
            ry="90"
            strokeWidth="14"
            opacity=".28"
          />
          <ellipse
            cx="300"
            cy="240"
            rx="220"
            ry="62"
            strokeWidth="2"
            opacity=".5"
          />
        </g>
      </svg>
      <div className="shell relative py-20 md:py-28">
        <h2 className="max-w-3xl text-4xl leading-[1.05] font-bold md:text-6xl">
          {title}
        </h2>
        <p className="mt-6 mb-9 max-w-xl text-lg leading-relaxed text-[#ddd8f5]">
          {children}
        </p>
        {action}
      </div>
    </section>
  );
}
