import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import mdx from "fumadocs-mdx/vite";

export default defineConfig({
  server: {
    port: 3000,
  },
  environments: {
    client: {
      build: {
        outDir: "dist",
      },
    },
  },
  plugins: [
    mdx(await import("./source.config")),
    tailwindcss(),
    tanstackStart({
      spa: {
        enabled: true,
        prerender: {
          outputPath: "/index",
        },
      },
      prerender: {
        enabled: true,
      },
      pages: [
        { path: "/" },
        { path: "/en/docs" },
        { path: "/de/docs" },
        { path: "/api/search" },
        { path: "llms-full.txt" },
        { path: "llms.txt" },
      ],
    }),
    react(),
  ],
  optimizeDeps: {
    exclude: ["fumadocs-ui", "fumadocs-core"],
  },
  resolve: {
    tsconfigPaths: true,
  },
});
