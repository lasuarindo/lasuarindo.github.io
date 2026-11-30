# Contributing

Thanks for working on the Lasuarindo Group website. This page covers the setup, the checks to run and the conventions to follow before you open a pull request. For the full technical background, see the [project documentation](docs/docs/index.md).

## Before you start

You need Node.js 22 and npm 10. The lock file was generated with npm 10; newer npm releases can break `npm ci` in CI.

```bash
npm ci
npm run dev        # https://lasuarindo.test/
npm run docs:dev   # https://docs.lasuarindo.test/
```

Both dev servers use locally trusted HTTPS on port 443. Add hosts entries for `lasuarindo.test` and `docs.lasuarindo.test` pointing to free loopback addresses, and generate the docs certificate with mkcert. See [Quick start](docs/docs/quick-start.md) and [Rspress setup](docs/docs/guide-setup.md#local-dev-domain).

## Make a change

1. Branch from `main` and keep one logical change per commit. Write commit messages in English.
2. Put helper scripts, screenshots, logs and other temporary artifacts in `.opencode/`, never in the system temp directory. See [AGENTS.md](AGENTS.md).
3. Never commit secrets, `.env`, build output (`dist/`, `doc_build/`) or internal notes.
4. Add every new text key to both `src/i18n/locales/id/` and `src/i18n/locales/en/` so locale parity holds.

For task-specific recipes — adding a unit, a district, a translation key or a route — see [How-to recipes](docs/docs/how-to.md).

## Before you open a pull request

Run the same checks CI runs:

```bash
npm run check:parity
npm run lint
npm run build
npm run docs:build
```

All four must exit 0. For a visual change, check desktop and mobile widths, the browser console and keyboard labels. For docs changes, register new pages in their folder's `_meta.json` (and `_nav.json` for a new section), write in English, and leave `docs/changelog/` alone.

Describe what changed, why, and the checks you ran. If you cannot verify something, say so in the pull request.

## Getting help

Questions about the project can go to info@lasuarindo.co.id. Report security issues privately as described in [SECURITY.md](SECURITY.md); do not open a public issue for them.
