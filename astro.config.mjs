import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// El sitio se publica en la raíz del dominio propio.
// Para previsualizar en https://usuario.github.io/repo/ usa ASTRO_BASE=/repo
const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site: 'https://sedergsoft.dev',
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
