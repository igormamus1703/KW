import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
// https://astro.build/config tailwindcss()
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  }
});