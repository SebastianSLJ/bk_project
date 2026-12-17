import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import verificarSeo from './scripts/verificar-seo.mjs';

export default defineConfig({
  site: 'https://www.panaderiabuke.com',
  // Con barra final: igual que el sitio anterior, los canonicals y vercel.json.
  trailingSlash: 'always',
  integrations: [sitemap(), verificarSeo()],
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: ['red-mole-10.loca.lt'] },
  },
});
