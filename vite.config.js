import { defineConfig } from 'vite'

// No plugins on purpose: Vite transforms JSX natively, which keeps the dependency tree small.
export default defineConfig({
  base: './', // relative asset paths, so the built app can be hosted from any folder
  build: { outDir: 'dist', sourcemap: false },
})
