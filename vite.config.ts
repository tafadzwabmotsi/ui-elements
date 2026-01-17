import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // dts generates the .d.ts files so the student gets intellisense
    dts({
      insertTypesEntry: true,
      include: ["src/lib"],
      // This ensures types are generated in a way that matches your src/lib structure
      outDir: "dist",
    }),
  ],
  resolve: {
    alias: {
      // Keep this so your internal imports like "@/lib/utils" continue to work
      "@": resolve(__dirname, "./src"),
    },
  },
  build: {
    lib: {
      // This is the source of truth for your library
      entry: resolve(__dirname, "src/lib/index.ts"),
      name: "TafadzwaUI",
      fileName: "tafadzwa-ui",
      formats: ["es", "umd"],
    },
    rollupOptions: {
      // Crucial: do not bundle React or Tailwind into your library
      external: ["react", "react-dom", "tailwindcss"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          tailwindcss: "tailwindcss",
        },
      },
    },
  },
});
