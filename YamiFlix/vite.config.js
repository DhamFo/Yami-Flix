// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/tmdb-api": {
        target: "https://api.themoviedb.org/3",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tmdb-api/, ""),
      },
      "/tmdb-img": {
        target: "https://image.tmdb.org/t/p",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tmdb-img/, ""),
      },
    },
  },
});