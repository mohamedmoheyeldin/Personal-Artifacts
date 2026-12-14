import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
  base: "./",
  resolve: {
    alias: {
      "artifact-content": fileURLToPath(
        new URL(
          process.env.MM_PROJECT
            ? "./projects/" + process.env.MM_PROJECT + "/project.js"
            : "./project.js",
          import.meta.url,
        ),
      ),
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  plugins: [react(), tailwind()],
  test: { environment: "jsdom" },
  build: {
    assetsInlineLimit: 26214400,
    emptyOutDir: false,
    cssCodeSplit: false,
    modulePreload: false,
    chunkSizeWarningLimit: 1300,
  },
});
