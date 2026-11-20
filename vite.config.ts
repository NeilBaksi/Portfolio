import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Build-time pre-render only: this CommonJS package must be bundled so its
  // default export resolves the same way it does in the browser build.
  ssr: { noExternal: ["react-fast-marquee"] },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.ts"],
    globals: true,
  },
});
