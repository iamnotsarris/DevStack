// components/LazySketchfab.jsx
import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function LazySketchfab({ modelUrl, title }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin: "300px 0px",
  });
  const [loaded, setLoaded] = useState(false);

  // Extrai o ID do modelo para montar thumbnail
  const id = modelUrl.split("/models/")[1]?.split("/")[0];
  const thumb = id
    ? `https://media.sketchfab.com/models/${id}/thumbnails/${id}-thumbnail-0-1024x576.jpeg`
    : null;

  return (
    <div
      ref={ref}
      className="relative w-full aspect-video bg-[#111] overflow-hidden"
    >
      {loaded && inView ? (
        <iframe
          title={title}
          src={modelUrl}
          frameBorder="0"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          className="absolute top-0 left-0 w-full h-full border-none"
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex items-center justify-center cursor-pointer"
          aria-label={`Carregar modelo 3D: ${title}`}
        >
          {thumb && (
            <img
              src={thumb}
              alt={title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.8)]"
          >
            <Play size={22} fill="black" className="text-black ml-0.5" />
          </motion.div>
          <span className="absolute bottom-3 left-3 z-10 text-xs font-bold text-white/90 bg-black/60 px-2 py-1 rounded-md backdrop-blur-sm">
            Ver em 3D
          </span>
        </button>
      )}
    </div>
  );
}
