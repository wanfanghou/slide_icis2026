import { defineConfig } from 'vite'

const singleFile = process.env.SINGLEFILE === '1'

// Slidev already provides the Vue and Markdown plugins. This file is reserved
// for project-specific Vite configuration as the presentation system grows.
export default defineConfig({
  build: {
    // ECharts renders to SVG in this deck; keep source maps off for a clean
    // GitHub Pages artifact.
    sourcemap: false,
    ...(singleFile
      ? {
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          modulePreload: false,
          rollupOptions: {
            output: {
              inlineDynamicImports: true,
            },
          },
          rolldownOptions: {
            output: {
              inlineDynamicImports: true,
            },
          },
        }
      : {}),
  },
})

