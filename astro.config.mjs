// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const env = /** @type {any} */ (globalThis).process?.env ?? {};

export default defineConfig({
  site: env.ASTRO_SITE || 'https://huyhieu19.github.io',
  base: env.ASTRO_BASE || '/mstore-landing/',
  output: 'static',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
