import { defineConfig } from "vite";

export default defineConfig({
  esbuild: {
    jsx: "automatic"
  },
  build: {
    lib: {
      entry: "src/index.js",
      name: "ReactChristmasEve",
      formats: ["es", "cjs"],
      fileName: (format) =>
        format === "es" ? "index.js" : "index.cjs"
    },

    rollupOptions: {
      external: (id) =>
        id === "react" ||
        id.startsWith("react/") ||
        id === "react-dom" ||
        id.startsWith("react-dom/")
    }
  }
});