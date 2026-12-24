import react from "@vitejs/plugin-react";
import { vooya } from "@vooya/vite";
import { defineConfig } from "vite";

// Relative base: the same build works at a domain root and under a sub-path (GitHub Pages).
export default defineConfig({ base: "./", plugins: [react(), vooya({ framework: "react" })] });
