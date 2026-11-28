import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://turki-albarqi-yuwi.github.io',
  base: process.env.GITHUB_ACTIONS ? '/turki-cv' : '/',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
