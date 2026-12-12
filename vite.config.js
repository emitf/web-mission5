import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Tailwind v4 runs as a Vite plugin. There is no tailwind.config.js:
// all the configuration lives in src/index.css (@import + @theme).
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
