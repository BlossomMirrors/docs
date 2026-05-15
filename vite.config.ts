import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import mdx from "fumadocs-mdx/vite";
import { readdirSync, statSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";

function getDocsPages() {
  const contentDir = fileURLToPath(new URL("./content/docs", import.meta.url));
  const pages: { path: string }[] = [];

  function walk(dir: string) {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) {
        walk(full);
      } else if (entry.endsWith(".mdx")) {
        const rel = relative(contentDir, full).replace(/\\/g, "/");
        const parts = rel.split("/");
        const lang = parts[0];
        let slugParts = parts.slice(1);
        slugParts[slugParts.length - 1] = slugParts[slugParts.length - 1].replace(/\.mdx$/, "");
        if (slugParts[slugParts.length - 1] === "index") slugParts.pop();
        const slug = slugParts.join("/");
        pages.push({ path: `/${lang}/docs${slug ? `/${slug}` : ""}` });
      }
    }
  }

  walk(contentDir);
  return pages;
}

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
        filter: (page) => page.path.startsWith("/"),
      },
      pages: [
        { path: "/" },
        ...getDocsPages(),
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
