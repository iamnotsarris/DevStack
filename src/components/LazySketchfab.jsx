import { useState } from "react";
import { Play } from "lucide-react";
import { modelEmbed, modelThumb } from "../data/models";

/** Mostra só a miniatura; o visualizador 3D é baixado quando a pessoa clica. */
export default function LazySketchfab({ model }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-raised">
      {open ? (
        <iframe
          title={`Modelo 3D: ${model.title}`}
          src={modelEmbed(model)}
          allow="autoplay; fullscreen; xr-spatial-tracking"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group/play absolute inset-0 -outline-offset-4"
          aria-label={`Girar em 3D: ${model.title}`}
        >
          <img
            src={modelThumb(model)}
            alt=""
            width={720}
            height={405}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover/play:scale-[1.04]"
          />
          <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-xl bg-ink/90 px-3.5 py-2 text-sm font-semibold transition-colors group-hover/play:bg-volt group-hover/play:text-ink">
            <Play size={14} fill="currentColor" aria-hidden="true" />
            Girar em 3D
          </span>
        </button>
      )}
    </div>
  );
}
