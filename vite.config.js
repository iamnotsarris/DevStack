import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { imagetools } from "vite-imagetools";

// imagetools: importe qualquer imagem com "?w=640;1280&format=webp&as=srcset"
// e o build gera as versões otimizadas. Os originais continuam em src/assets.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools()],
});
