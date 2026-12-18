# Engineering instructions for the Comraide marketing site

Read PRODUCT.md before writing any code. It defines the content, structure and tone of the page and is the binding specification. For conflicts with an explicit new owner decision, follow the decision and update the affected documentation in the same diff. If any part of a request is uncertain, ask before implementing instead of guessing. Always use English in code identifiers, documentation, comments, examples and technical strings. User-facing copy follows the approved locales in PRODUCT.md, so translation values may be non-English.

## Stack and constraints

- **Astro** with **TypeScript** in strict mode and **Tailwind CSS**, using current stable major versions. One shared static page structure exposed at localized static routes; no islands, no hydration, no client-side framework components. By explicit owner decision on 2026-12-18, TypeScript remains on the 6.x line because `astro check` does not support TypeScript 7.
- The site compiles to a fully static `dist/` deployable to **Cloudflare Workers** static assets. Include a minimal `wrangler` configuration for static-assets deployment of the `comraide.org` zone; no Worker server-side logic, no edge functions.
- Pin every npm dependency exactly. A dependency version must have been published at least 7 days before adoption. Commit the lockfile. Never use floating ranges.
- Supply-chain restraint: the dependency tree should stay small. Astro, its official Tailwind integration (or the Tailwind Vite plugin), TypeScript tooling and wrangler as a dev dependency are expected; justify anything beyond that.
- No runtime external requests of any kind: self-host fonts (subset woff2 files committed to the repository or no custom fonts at all), no Google Fonts, no CDNs, no external images, no analytics, no tracking pixels. This is a privacy product — the site must not contradict it.
- Keep client-side JavaScript small, inline and framework-free. By explicit owner decision, JavaScript is permitted for the copy-to-clipboard enhancement and the language-dropdown enhancement. Both controls must remain understandable without JavaScript: the command stays visible and selectable, and the dropdown is based on HTML `<details>`.

## Quality requirements

- Semantic, accessible HTML: one `h1`, logical heading order, landmarks, sufficient color contrast (WCAG AA), visible focus styles, alt text where images exist, no keyboard traps.
- Valid HTML5. Astro's built-in type checking (`astro check`) must pass with no errors.
- Performance: the page should score 95+ on Lighthouse mobile for performance, accessibility, best practices and SEO. Total transferred weight (HTML + CSS + fonts + images) should stay under 300 KB.
- Responsive: verify layouts at phone, tablet and desktop widths. No horizontal overflow at any width.
- All copy is proofread, plain language aimed at non-technical readers in each supported locale, and factually confined to PRODUCT.md.

## Verification contract

Provide these npm scripts and run them before delivering:

| Command | Contract |
|---|---|
| `npm run dev` | local development server |
| `npm run build` | static production build into `dist/` |
| `npm run check` | `astro check` type checking plus any linting; must pass clean |
| `npm run preview` | serve the production build locally |

Additionally verify before delivery:

1. `npm run build` succeeds from a clean checkout with a frozen lockfile install (`npm ci`).
2. The built localized HTML files are truly static: no external URLs are fetched at runtime except links the visitor explicitly clicks. Inspect the output for accidental external references.
3. `dist/deploy.sh` exists, is byte-identical to the vendored source and is not transformed by the build.
4. Serve `dist/` locally and inspect the rendered page at mobile and desktop widths, ideally with a screenshot.

A simple GitHub Actions workflow that runs `npm ci`, `npm run check` and `npm run build` on pushes and pull requests is required; pin actions by commit hash.

## Delivery rules

- Keep the README of the site repository reproducible from a clean checkout: prerequisites, install, develop, check, build and deploy commands.
- Never deploy to Cloudflare, never push to shared remotes and never register or configure DNS for comraide.org on the owner's behalf without explicit authorization. Deployment configuration may be prepared but executing it is the owner's decision.
- Never create git commits, even locally. Leave all changes uncommitted for the owner to review and commit themselves unless the owner explicitly instructs otherwise for a specific change.
- Do not choose a license for the site.
- Report at the end: files created, commands actually run with results, and limitations. Never claim unexecuted checks passed.
