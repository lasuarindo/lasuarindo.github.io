import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from '@rspress/core'
import rspressPluginMermaid from 'rspress-plugin-mermaid'

// Build-time only: tells the custom Link override which base the artifact uses.
const docsBase = process.env.DOCS_BASE_PATH || '/'

// Local HTTPS for docs.lasuarindo.test. Certificates are generated with mkcert
// into the gitignored .opencode/certs/ folder; a fresh clone without them simply
// uses plain HTTP, so builds and CI are unaffected.
const tlsKeyPath = process.env.DOCS_TLS_KEY || path.resolve('.opencode/certs/docs.lasuarindo.test-key.pem')
const tlsCertPath = process.env.DOCS_TLS_CERT || path.resolve('.opencode/certs/docs.lasuarindo.test.pem')
const https = fs.existsSync(tlsKeyPath) && fs.existsSync(tlsCertPath)
  ? { key: fs.readFileSync(tlsKeyPath), cert: fs.readFileSync(tlsCertPath) }
  : undefined

export default defineConfig({
  root: 'docs',
  title: 'Lasuarindo Docs',
  lang: 'en',
  // Base used by `npm run docs:build:pages` for a local check of the Pages-style path;
  // CI no longer publishes the docs. Local scripts override this with `--base /`.
  base: '/docs/',
  siteOrigin: 'https://lasuarindo.github.io',
  // Symbol-only mark from public/favicon.png; it stays visible on light and dark.
  // Served from the site root in local docs builds and in the app's Pages artifact.
  logo: { light: '/logo.png', dark: '/logo.png', width: 28, height: 28 },
  // Same two families the application loads in index.html.
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@600;700;800;900&display=swap',
        rel: 'stylesheet',
      },
    ],
  ],
  globalStyles: path.resolve('docs/theme.css'),
  builderConfig: {
    source: {
      define: {
        __DOCS_BASE__: JSON.stringify(docsBase),
      },
    },
    ...(https ? { server: { https } } : {}),
  },
  plugins: [rspressPluginMermaid()],
  themeConfig: {
    socialLinks: [
      { icon: 'github', mode: 'link', content: 'https://github.com/lasuarindo' },
    ],
  },
})
