import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Nombre del repositorio, para GitHub Pages: https://bravo234.github.io/kanban-ts/
  base: "/kanban-ts/",
});
