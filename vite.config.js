import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mkcert from 'vite-plugin-mkcert'
import { defineConfig, loadEnv } from 'vite'

// Rolldown (Vite 8's built-in bundler) — vendor code splitting via
// output.codeSplitting.groups (replacement for Rollup manualChunks and for
// Rolldown's deprecated `advancedChunks`, which is ignored if both are set).
export default defineConfig(({ mode }) => {
  // Empty prefix loads every key, including DEV_* which has no VITE_ prefix.
  // Values already in process.env win over .env* files, so CI overrides still apply.
  const env = loadEnv(mode, import.meta.dirname, '')

  // Base path for the production build. Defaults to '/' for local dev/preview;
  // the GitHub Pages workflow sets BASE_PATH ( '/' for *.github.io user sites,
  // '/<repo>/' for project sites).
  const base = env.BASE_PATH || '/'

  // Local dev domain. Add a hosts entry mapping this name to a loopback address
  // whose DEV_PORT is free (127.0.0.1, or 127.0.0.2 when another local server owns
  // 127.0.0.1:443). No IP is hardcoded here, so each clone can pick its own.
  // Override via DEV_DOMAIN / DEV_PORT in .env.local (or the process environment).
  const DEV_DOMAIN = env.DEV_DOMAIN || 'lasuarindo.test'
  const DEV_PORT = Number(env.DEV_PORT || 443)

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Locally trusted HTTPS for the dev domain.
      mkcert({ hosts: [DEV_DOMAIN] }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    server: {
      host: DEV_DOMAIN,
      port: DEV_PORT,
      strictPort: true,
      allowedHosts: [
        DEV_DOMAIN,
        '.ngrok-free.app',
        '.ngrok-free.dev',
        '.ngrok.app',
        '.ngrok.dev',
        '.ngrok.io'
      ],
    },
    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'vendor/react',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 20,
              },
              {
                name: 'vendor/motion',
                test: /node_modules[\\/]motion(-dom|-utils)?[\\/]/,
                priority: 15,
              },
              {
                name: 'vendor/router',
                test: /node_modules[\\/]react-router[\\/]/,
                priority: 15,
              },
              {
                name: 'vendor/i18n',
                test: /node_modules[\\/](i18next|react-i18next)[\\/]/,
                priority: 15,
              },
              {
                name: 'vendor/icons',
                test: /node_modules[\\/](lucide-react|@icons-pack)[\\/]/,
                priority: 15,
              },
              {
                name: 'vendor/common',
                test: /node_modules[\\/]/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
  }
})
