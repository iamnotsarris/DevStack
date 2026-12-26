/**
 * Pilha isométrica em SVG puro: cada placa é uma camada do sistema.
 * A placa ativa sobe e acende. É decorativa: os botões ao lado são o
 * controle acessível.
 */
const CX = 240;
const HALF_W = 180;
const HALF_H = 88;
const THICKNESS = 16;
const GAP = 104;

const GLYPHS = {
  interface: (
    <>
      <rect x="34" y="34" width="132" height="132" rx="8" />
      <path d="M34 62h132M48 48h.1M60 48h.1M72 48h.1" />
      <path d="M52 84h50M52 100h34M52 146v-22h20v22M86 146v-34h20v34M120 146V84h20v62" />
    </>
  ),
  integracoes: (
    <>
      <path d="M100 100 48 48M100 100l52-52M100 100l-52 52M100 100l52 52" />
      <circle cx="100" cy="100" r="22" />
      <circle cx="44" cy="44" r="14" />
      <circle cx="156" cy="44" r="14" />
      <circle cx="44" cy="156" r="14" />
      <circle cx="156" cy="156" r="14" />
    </>
  ),
  dados: (
    <>
      <rect x="32" y="38" width="136" height="124" rx="6" />
      <path d="M32 68h136M32 99h136M32 130h136M78 38v124M124 38v124" />
    </>
  ),
  dispositivos: (
    <>
      <rect x="58" y="58" width="84" height="84" rx="8" />
      <rect x="80" y="80" width="40" height="40" rx="4" />
      <path d="M74 58V32M100 58V32M126 58V32M74 168v-26M100 168v-26M126 168v-26M58 74H32M58 100H32M58 126H32M168 74h-26M168 100h-26M168 126h-26" />
    </>
  ),
};

function Plate({ layer, index, active, onSelect }) {
  const top = 26 + index * GAP;
  const mid = top + HALF_H;
  const bottom = top + HALF_H * 2;
  const left = CX - HALF_W;
  const right = CX + HALF_W;

  return (
    <g
      onClick={() => onSelect(layer.id)}
      className="cursor-pointer transition-transform duration-500 ease-out"
      style={{ transform: active ? "translateY(-16px)" : "none" }}
    >
      <g stroke={layer.color} strokeWidth="1.5" strokeLinejoin="round">
        <path
          d={`M${left} ${mid}L${CX} ${bottom}v${THICKNESS}L${left} ${mid + THICKNESS}Z`}
          fill={`color-mix(in srgb, ${layer.color} 34%, #07050f)`}
        />
        <path
          d={`M${right} ${mid}L${CX} ${bottom}v${THICKNESS}L${right} ${mid + THICKNESS}Z`}
          fill={`color-mix(in srgb, ${layer.color} 18%, #07050f)`}
        />
        <path
          d={`M${CX} ${top}L${right} ${mid}L${CX} ${bottom}L${left} ${mid}Z`}
          fill={`color-mix(in srgb, ${layer.color} ${active ? 42 : 11}%, #0f0b1c)`}
          className="transition-[fill] duration-300"
        />
      </g>
      <g
        transform={`matrix(${HALF_W / 200} ${HALF_H / 200} ${-HALF_W / 200} ${HALF_H / 200} ${CX} ${top})`}
        fill="none"
        stroke={active ? "#fff" : layer.color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={active ? 1 : 0.75}
      >
        {GLYPHS[layer.id]}
      </g>
    </g>
  );
}

export default function StackDiagram({ layers, activeId, onSelect }) {
  const lastTop = 26 + (layers.length - 1) * GAP;

  return (
    <svg
      viewBox={`0 0 480 ${lastTop + HALF_H * 2 + THICKNESS + 10}`}
      className="mx-auto w-full max-w-[30rem]"
      aria-hidden="true"
    >
      {/* De baixo para cima, para a camada superior ficar na frente */}
      {layers
        .map((layer, index) => (
          <g key={layer.id}>
            {index < layers.length - 1 && (
              <path
                d={[CX - HALF_W, CX + HALF_W]
                  .map(
                    (x) =>
                      `M${x} ${26 + index * GAP + HALF_H + GAP}V${26 + index * GAP + HALF_H + THICKNESS}`,
                  )
                  .join("")}
                stroke={layer.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                className="flow"
              />
            )}
            <Plate
              layer={layer}
              index={index}
              active={layer.id === activeId}
              onSelect={onSelect}
            />
          </g>
        ))
        .reverse()}
    </svg>
  );
}
