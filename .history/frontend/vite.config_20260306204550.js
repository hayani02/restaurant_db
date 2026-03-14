import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    // ... other options
  },
  resolve: {
    dedupe: ["react", "react-dom"], // forces Vite to use the same copies
  },
});
