import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// Base pública → https://sergarb1.github.io/mapacomunitat/
// En local (npm run dev / preview) no es define, així que queda '/'
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/favicon.svg', 'mapa-fisic.jpg'],
      manifest: {
        name: 'Relleu CV — Comunitat Valenciana',
        short_name: 'Relleu CV',
        description: 'Juga i aprén el relleu i els rius de la Comunitat Valenciana',
        lang: 'ca',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0c4a6e',
        theme_color: '#0ea5e9',
        categories: ['education', 'games'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,woff2}'],
        // Sense navigateFallback: l'app usa hash routing i no cal interceptar rutes.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('/mapa-fisic.jpg'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'mapa-cache',
              expiration: { maxEntries: 4, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  server: { host: true, port: 5173 },
})
