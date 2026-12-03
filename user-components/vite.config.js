import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Compila los componentes a JavaScript normal (dist/index.js) para que
// cualquier proyecto los pueda instalar sin tener que procesar JSX.
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.js",
      formats: ["es"],
      fileName: "index",
      cssFileName: "user-components",
    },
    rollupOptions: {
      // React lo pone la app que instala el paquete
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
