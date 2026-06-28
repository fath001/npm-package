import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    chunkSizeWarningLimit: 2000,
    lib: {
      entry: "src/index.js",
      name: "CustomCkEditorPackage",
      formats: ["es", "cjs"],
      fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "ckeditor5",
        /^ckeditor5\//,
        "@ckeditor/ckeditor5-react",
        /^@ckeditor\//,
        "mathlive",
      ],
      output: {
        exports: "named",
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "ReactJsxRuntime",
          ckeditor5: "CKEditor5",
          "@ckeditor/ckeditor5-react": "CKEditor5React",
          mathlive: "MathLive",
        },
        // Ensure CSS is extracted to a single file named after the package
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "style.css") {
            return "custom-ck-editor-package.css";
          }
          return assetInfo.name;
        },
      },
    },
  },
});