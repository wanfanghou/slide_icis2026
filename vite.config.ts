import { defineConfig } from 'vite'

// Slidev already provides the Vue and Markdown plugins. This file is reserved
// for project-specific Vite configuration as the presentation system grows.
export default defineConfig({
  build: {
    // ECharts renders to SVG in this deck; keep source maps off for a clean
    // GitHub Pages artifact.
    sourcemap: false,
  },
})
