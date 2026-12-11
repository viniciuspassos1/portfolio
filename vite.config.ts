import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    // src/server.ts é a entrada do servidor (tratamento de erros no SSR).
    tanstackStart({ server: { entry: "server" } }),
    // Só no build: gera a saída do servidor no formato da hospedagem (Netlify é detectada sozinha).
    command === "build" && nitro(),
    viteReact(),
  ],
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
  },
  // Sempre servir em http://127.0.0.1:5174/
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
    watch: { ignored: ["**/.output/**"] },
  },
}));
