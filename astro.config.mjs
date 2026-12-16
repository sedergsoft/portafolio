import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Por defecto se publica en https://sedergsoft.github.io/portafolio/.
// Cuando sedergsoft.dev esté activo con DNS, compila con ASTRO_BASE=/
const base = process.env.ASTRO_BASE || '/portafolio/';

export default defineConfig({
  site: 'https://sedergsoft.github.io',
  base,
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
