import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

// This config builds the interactive playground (index.html) as a web app.
// It omits the `build.lib` configuration used for the NPM package.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    svgr({
      include: "**/*.svg?react",
    }),
  ],
  build: {
    outDir: "dist-app",
  },
});
