# Configuration

Scripts, Vite settings, lint rules, locale parity checks and the build-time environment variable live here.

## App scripts

| Script | Command | Purpose |
|---|---|---|
| `dev` | `vite` | Local app server |
| `build` | `vite build` | Production build into `dist/` |
| `preview` | `vite preview` | Preview the production build |
| `lint` | `oxlint` | Lint source files |
| `check:parity` | `node scripts/check-i18n-parity.mjs` | Validate locale bundles |
| `docs:dev` | `rspress dev docs --base / --host docs.lasuarindo.test --port 443` | Local docs server at `https://docs.lasuarindo.test/` |
| `docs:build` | `rspress build docs --base /` | Local docs build into `doc_build/` |
| `docs:build:pages` | `rspress build docs` | Docs build at `/docs/` (local check only; CI does not publish docs) |
| `docs:preview` | `rspress preview docs --base /` | Preview the built docs |

## Vite

`vite.config.js`:

- Config uses the **function form** of `defineConfig`, so it can call `loadEnv(mode, import.meta.dirname, '')` and read `.env*` files while the config is evaluated. The empty prefix is required because `DEV_*` has no `VITE_` prefix. Values already in `process.env` win over file values, so CI overrides still apply.
- `base` comes from `env.BASE_PATH || '/'`, which includes `process.env.BASE_PATH`. CI sets it; see [Deployment](/docs/deployment).
- The `@` alias points to `./src`.
- Plugins: `@vitejs/plugin-react`, `@tailwindcss/vite` and `vite-plugin-mkcert` (locally trusted HTTPS for `lasuarindo.test`).
- The dev server serves HTTPS at `https://lasuarindo.test/` by default. Map `lasuarindo.test` in your hosts file to a loopback address whose port is free (`127.0.0.1`, or `127.0.0.2` when another local server owns `127.0.0.1:443`) — no IP is hardcoded in the config. `DEV_DOMAIN` overrides the hostname and `DEV_PORT` overrides the default port `443` — either in `.env.local` or in the process environment; `strictPort` keeps Vite from silently switching to another port. Restart the dev server after editing an env file. `vite-plugin-mkcert` supplies a locally trusted certificate, and the allowed-host list covers the dev domain plus a small set of ngrok hosts so a local instance can be shared for review.

The relevant part of the file (vendor chunk groups are covered below):

```js
// vite.config.js
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mkcert from 'vite-plugin-mkcert'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '')
  const base = env.BASE_PATH || '/'
  const DEV_DOMAIN = env.DEV_DOMAIN || 'lasuarindo.test'
  const DEV_PORT = Number(env.DEV_PORT || 443)

  return {
    base,
    plugins: [react(), tailwindcss(), mkcert({ hosts: [DEV_DOMAIN] })],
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
        '.ngrok.io',
      ],
    },
  }
})
```

### Vendor chunks

Vite 8 bundles with Rolldown. Chunks are declared under `build.rolldownOptions.output.codeSplitting.groups`. The older `advancedChunks` option is deprecated and ignored when `codeSplitting` is present:

```js
// vite.config.js
{
  name: 'vendor/react',
  test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
  priority: 20,
}
```

| Group | Matches | Priority |
|---|---|---|
| `vendor/react` | `react`, `react-dom`, `scheduler` | 20 |
| `vendor/motion` | `motion`, `motion-dom`, `motion-utils` | 15 |
| `vendor/router` | `react-router` | 15 |
| `vendor/i18n` | `i18next`, `react-i18next` | 15 |
| `vendor/icons` | `lucide-react`, `@icons-pack` | 15 |
| `vendor/common` | anything else in `node_modules` | 10 |

## Oxlint

`.oxlintrc.json` enables the `react` and `oxc` plugins. `react/rules-of-hooks` is an error; `react/only-export-components` is a warning with `allowConstantExport`.

## Locale parity

`npm run check:parity` runs `scripts/check-i18n-parity.mjs`. For every bundle in `src/i18n/locales/id/`, it requires a matching `en/` file and the same flattened keys in both languages. It also rejects the markers `[DRAFT:`, `[NEED:`, `undefined` and `NaN` in string values. CI runs the check before the app build.

This is why a copy change should always touch both locale files. See [Quick start](/docs/quick-start).

## Environment

No env file is required for the defaults. `BASE_PATH` sets the app's production base and falls back to `/` when unset; the deploy workflow sets it for the repository. `DEV_DOMAIN` optionally overrides the local dev hostname (default `lasuarindo.test`), `DEV_PORT` overrides the local dev port (default `443`, use it when that port is taken on your machine), and `DOCS_BASE_PATH` optionally overrides the docs base passed to the theme override (default `/`).

Vite reads these keys from `.env`, `.env.local`, `.env.[mode]` and `.env.[mode].local` via `loadEnv`, so plain `npm run dev` works without setting shell variables. For a local override put the values in **`.env.local`** (gitignored); never commit a `.env` file. Variables already in the process environment take precedence over file values, and a mode-specific file wins over a generic one. Restart the dev server after editing an env file.

```dotenv
# .env.local — optional local override
DEV_DOMAIN=lasuarindo.test
DEV_PORT=443
```

| Situation | `BASE_PATH` | Docs base |
|---|---|---|
| Organisation or user site (`<owner>.github.io`) | `/` | `/docs/` via `docs:build:pages` (local only) |
| Project site (`<owner>.github.io/<repo>/`) | `/<repo>/` | `/docs/` via `docs:build:pages` (local only) |
| Local `npm run dev`, `npm run preview`, `npm run docs:*` | unset, so `/` | `/` via `--base /` |

`rspress.config.ts` keeps `/docs/` as the base for `npm run docs:build:pages`; CI no longer publishes the docs, and the local docs scripts override it with Rspress's `--base /` flag. Nothing secret is needed; see [Deployment](/docs/deployment).

## Documentation site

The Rspress setup, file-based navigation and theme live in the [Docs Guide](/docs/guide-overview) section.

Next: [Deployment](/docs/deployment).
