import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const here = fileURLToPath(new URL('.', import.meta.url));

/** GitHub Pages serves this folder as it is, so the build writes index.html and assets/ next to the source. */
export default defineConfig({
  root: `${here}src`,
  base: './',
  server: { fs: { allow: [here] } },
  build: { outDir: here, emptyOutDir: false },
  test: { root: here },
});
