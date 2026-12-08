import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://srusti.dev',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
})
