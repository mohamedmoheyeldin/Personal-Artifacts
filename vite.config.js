import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
  base: "./",
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  plugins: [react(), tailwind()],
  test: { environment: "jsdom" },
  build: {
    assetsInlineLimit: 2000000,
    cssCodeSplit: false,
    modulePreload: false,
    chunkSizeWarningLimit: 1300,
  },
});

