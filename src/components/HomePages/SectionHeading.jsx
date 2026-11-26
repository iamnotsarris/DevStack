import { motion } from "framer-motion";
import { fadeUpVariant } from "../../lib/animations";

function SectionHeading({ kicker, title, align = "center", className = "" }) {
  const alignClasses =
    align === "left"
      ? "items-center text-center md:items-start md:text-left"
      : "items-center text-center";

  return (
    <motion.div
      variants={fadeUpVariant}
      className={`relative flex flex-col gap-3 mb-8 md:mb-12 ${alignClasses} ${className}`}
    >
      {kicker && (
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-[11px] md:text-xs font-bold tracking-[0.25em] text-purple-400 uppercase overflow-hidden shadow-[0_0_20px_rgba(97,34,197,0.25)]"
        >
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-purple-400/50 to-transparent"
          />
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)]"
          />
          <span className="relative">{kicker}</span>
        </motion.span>
      )}
      <h2 className="relative text-3xl md:text-4xl font-bold tracking-tight">
        <span className="text-purple-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
          &lt;
        </span>{" "}
        <span className="bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent">
          {title}
        </span>{" "}
        <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
          /&gt;
        </span>
      </h2>
    </motion.div>
  );
}

export default SectionHeading;
