import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const projectRoot = import.meta.dirname;

export default defineConfig(() => ({
  plugins: [
    react(),
    tailwindcss(),
    // Copies src/assets into dist/ so root-relative asset URLs remain available.
    {
      name: "copy-unbundled-src-assets",
      apply: "build",
      closeBundle(error?: Error): void {
        if (error) return;

        const distDir = path.resolve(projectRoot, "dist");
        const srcAssets = path.resolve(projectRoot, "src/assets");
        const distAssets = path.resolve(distDir, "src/assets");

        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
        }
      },
    },
  ],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      // The @/ convention maps to src/, matching imports throughout the app.
      "@": path.resolve(projectRoot, "src"),
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom", "motion/react", "lucide-react"],
  },
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== "true",
    // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
    watch: process.env.DISABLE_HMR === "true" ? null : {},
  },
}));
