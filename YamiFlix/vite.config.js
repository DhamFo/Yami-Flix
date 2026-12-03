import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import https from "node:https";

const ipv4Agent = new https.Agent({ family: 4, keepAlive: true });

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/tmdb-api": {
        target: "https://api.themoviedb.org/3",
        changeOrigin: true,
        agent: ipv4Agent,
        rewrite: (path) => path.replace(/^\/tmdb-api/, ""),
      },
      "/tmdb-img": {
        target: "https://image.tmdb.org/t/p",
        changeOrigin: true,
        agent: ipv4Agent,
        rewrite: (path) => path.replace(/^\/tmdb-img/, ""),
      },
    },
  },
});