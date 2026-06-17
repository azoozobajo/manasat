// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://azoozobajo.github.io',
  base: '/manasat',
  vite: {
    plugins: [tailwindcss()],
  },
});
