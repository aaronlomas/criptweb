import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Configuracion de Astro con plugin Vite de Tailwind CSS v4
export default defineConfig({
  site: 'https://cript-web.vercel.app',
  vite: {
    plugins: [tailwindcss()],
  },
});

