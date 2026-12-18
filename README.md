# Comraide marketing site

The static localized marketing site for [Comraide](https://github.com/comraide/comraide), intended to be served at `https://comraide.org/`.

The page is built with Astro, strict TypeScript, and Tailwind CSS. It has no client-side framework components, analytics, cookies, external fonts, external images, or runtime third-party requests. It uses system fonts. A small inline script enhances the copy-to-clipboard buttons and the HTML `<details>` language dropdown; without JavaScript, the install command remains visible and selectable, and the dropdown still opens natively.

## Prerequisites

- Node.js 24.15.0 is recorded in `.nvmrc`; Node.js 22.23.4 or newer is required.
- npm 9.6.5 or newer.

## Install

```sh
npm ci
```

Use `npm ci` rather than `npm install` for reproducible local and CI setups. Direct dependencies are exact pins and the lockfile is committed. New dependency releases should normally be at least seven days old before adoption.

TypeScript is intentionally on the 6.x line even though TypeScript 7 exists. This was an explicit owner decision on 2026-12-18 because `astro check` does not support TypeScript 7. Reassess only when Astro's supported checking path is stable and the repository's dependency-age policy can still be followed.

`css-what` is overridden to the exact patched 8.1.0 release because the current SVGO and css-select releases still declare ranges that otherwise resolve to vulnerable 7.x/8.0.x copies. This is a build-time transitive dependency only; the override keeps `npm audit` clean without adding another direct dependency.

## Develop, check, build, and preview

```sh
npm run dev
npm run check
npm run build
npm run preview
```

- `npm run dev` starts the local development server.
- `npm run check` runs `astro check` and must pass cleanly.
- `npm run build` creates the static production site in `dist/`.
- `npm run preview` serves the production build locally.

The npm scripts set `ASTRO_TELEMETRY_DISABLED=1` so Astro CLI telemetry is disabled for normal repository operations.

## Internationalization

The site uses Astro's built-in i18n configuration with English as the default locale:

- English: `/`
- Russian: `/ru/`
- Spanish: `/es/`

All three routes render the same `src/components/HomePage.astro` structure. Typed translation dictionaries live in `src/i18n/translations.ts`; locale identifiers and display names live in `src/i18n/locales.ts`. Strings are interpolated while Astro prerenders each page, so there is no runtime translation loading, locale-detection request, or client-side localization framework. Update all three dictionaries together whenever page copy changes.

The header language control is a native HTML `<details>` dropdown enhanced by the same small inline script that handles copy feedback. The enhancement closes the dropdown on outside interaction and adds Escape and arrow-key behavior; the disclosure control and links still work without JavaScript.

Localized pages have localized canonical URLs and `hreflang` alternates. They currently share the same committed social-preview bitmap.

## The installer mirror at `/deploy.sh`

`public/deploy.sh` is a vendored, byte-for-byte mirror of:

```text
https://raw.githubusercontent.com/comraide/comraide/master/scripts/deploy.sh
```

Astro copies files in `public/` without transformation, so the built file is served at `/deploy.sh`. `public/_headers` configures Cloudflare Workers static assets to serve it as `text/plain; charset=utf-8`. The copy is not generated from the page source and must never be minified, reformatted, or edited independently in this repository.

When the installer changes in the main Comraide repository, update the mirror with:

```sh
npm run update:deploy
```

Then review the change, build, and verify that the output is byte-identical:

```sh
git diff -- public/deploy.sh
npm run build
cmp public/deploy.sh dist/deploy.sh
```

## Cloudflare Workers static assets

`wrangler.jsonc` configures a static-assets-only Worker named `comraide-site`. It serves `dist/` and declares `comraide.org` as a custom domain. There is no Worker server-side script or edge logic.

Deployment is deliberately not part of CI and was not executed while preparing this repository. When the owner is ready, they must use their own Cloudflare account, ensure the `comraide.org` zone is present there, authenticate Wrangler, and run:

```sh
npm ci
npm run build
./node_modules/.bin/wrangler deploy
```

Running that command is an explicit deployment decision. It may create or update the Worker, upload static assets, and connect the configured custom domain.

## Production metadata and assets

- `assets/comraide-logo-source.png` is the original 888 px raster logo source. `public/comraide-logo.png` is the optimized 128 px derivative used for the header and favicon; regenerate it whenever the source logo changes so the page stays lightweight.
- `assets/social-preview.svg` is the editable source for the social preview design.
- `public/social-preview.png` is the committed 1200×630 image referenced by the Open Graph and Twitter metadata.
- `public/robots.txt` allows crawling and points to `public/sitemap.xml`, which lists the localized pages and their `hreflang` alternates.

## Continuous integration

`.github/workflows/ci.yml` runs on pushes and pull requests. It checks out the repository, installs the Node version from `.nvmrc`, runs `npm ci`, `npm run check`, and `npm run build`. GitHub Actions are pinned by full commit hash.
