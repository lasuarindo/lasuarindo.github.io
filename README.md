# Lasuarindo Group Website

[![Deploy](https://github.com/lasuarindo/lasuarindo.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/lasuarindo/lasuarindo.github.io/actions/workflows/deploy.yml)
![Node 22](https://img.shields.io/badge/Node-22-339933)
![npm 10](https://img.shields.io/badge/npm-10-CB3837)

Company profile website for PT Lasuarindo Group, an integrated business and investment group. Visitors can read about the group's businesses, the T46 ecosystem and its units, licensing, partnership, and contact details. The site is available in Indonesian and English.

## Quick start

You need Node.js 22 and npm 10. The lock file was generated with npm 10; newer npm releases can break `npm ci` in CI.

```bash
npm ci
npm run dev          # https://lasuarindo.test/
```

To work on the documentation, start its own dev server:

```bash
npm run docs:dev     # https://docs.lasuarindo.test/
```

Both dev servers use locally trusted HTTPS on port 443. Add hosts entries for `lasuarindo.test` and `docs.lasuarindo.test`, each pointing to a loopback address whose port 443 is free on your machine. The app gets its certificate from [`vite-plugin-mkcert`](https://www.npmjs.com/package/vite-plugin-mkcert); the docs need a local mkcert certificate. See [Quick start](docs/docs/quick-start.md) and [Rspress setup](docs/docs/guide-setup.md#local-dev-domain). If port 443 is taken, set `DEV_PORT` in `.env.local` for the app or run `npm run docs:dev -- --port 8443` for the docs.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | App dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Oxlint on the source |
| `npm run check:parity` | Check that `id` and `en` bundles have matching keys |
| `npm run docs:dev` | Docs dev server |
| `npm run docs:build` | Docs build into `doc_build/` at `/` |
| `npm run docs:build:pages` | Docs build at `/docs/` for a local base check |
| `npm run docs:preview` | Preview the built docs |

## Project layout

```
src/
  app/          routes, lazy page registry, shared paths
  assets/       CSS tokens, layers and WebP imagery
  components/   ui/, layout/ and legal/ shared pieces
  data/         bilingual catalogues and site facts
  hooks/        viewport, page meta, active section
  i18n/         i18next setup and id/en bundles
  pages/        one folder per route
docs/           Rspress source: home, Docs, For Everyone, Pages, Changelog
.github/workflows/deploy.yml
```

## How the app fits together

- Routes are lazy-loaded from `src/app/`; `RootLayout` renders the language provider, header, main region, footer and back-to-top control.
- Each page imports its own locale bundle, so translations stay with the page that uses them.
- Design tokens come from `src/constants/theme.js`; Tailwind CSS 4 layers and `editorial.css` define the visual system.
- Images render through `LazyImage`, which shows a shimmer placeholder until the photo loads.

## Documentation

- [Quick start](docs/docs/quick-start.md) — setup, scripts and a first verified change.
- [Architecture](docs/docs/architecture.md) — routing, data, i18n and assets.
- [Design system](docs/docs/design-system.md) — tokens, type and accessibility.
- [Rspress setup](docs/docs/guide-setup.md) — docs config and the local docs domain.
- Contribution rules: [AGENTS.md](AGENTS.md) and the [.agents/rules index](.agents/rules/index.md).

## Deployment

A push to `main` runs locale parity, the production build and the Pages deploy defined in [deploy.yml](.github/workflows/deploy.yml). The published artifact contains the app only. The docs are built locally and are not published at `/docs/`.

## Tech stack

The UI uses [React 19](https://www.npmjs.com/package/react) and [React Router 7](https://www.npmjs.com/package/react-router). [Vite 8](https://www.npmjs.com/package/vite) handles development and builds with Rolldown, and [Tailwind CSS 4](https://www.npmjs.com/package/tailwindcss) handles styling. Content is translated with [i18next](https://www.npmjs.com/package/i18next) and [react-i18next](https://www.npmjs.com/package/react-i18next); [Oxlint](https://www.npmjs.com/package/oxlint) checks the code, and [Rspress v2](https://www.npmjs.com/package/@rspress/core) builds the documentation.

## Packages

For animation and interaction the site uses [`motion`](https://www.npmjs.com/package/motion), [`embla-carousel-react`](https://www.npmjs.com/package/embla-carousel-react), [`react-countup`](https://www.npmjs.com/package/react-countup) and [`react-fast-marquee`](https://www.npmjs.com/package/react-fast-marquee). Icons come from [`lucide-react`](https://www.npmjs.com/package/lucide-react), [`@tabler/icons-react`](https://www.npmjs.com/package/@tabler/icons-react) and [`@icons-pack/react-simple-icons`](https://www.npmjs.com/package/@icons-pack/react-simple-icons), and [`rspress-plugin-mermaid`](https://www.npmjs.com/package/rspress-plugin-mermaid) draws diagrams in the docs.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, checks and conventions. Report security issues privately as described in [SECURITY.md](SECURITY.md); community expectations are in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

Proprietary — see [LICENSE](LICENSE). For permission requests, write to info@lasuarindo.co.id.
