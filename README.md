<p align="center">
  <img src=".github/assets/readme/header.svg" alt="vergecurrency.com - the open-source home of Verge Currency" width="100%">
</p>

<h1 align="center">vergecurrency.com</h1>

<p align="center">
  The official <a href="https://vergecurrency.com">Verge Currency website</a>.<br>
  Independent by nature. Community built. Open source.
</p>

<p align="center">
  <a href="https://vergecurrency.com"><img src=".github/assets/readme/link-website.svg" alt="Visit the website" width="174" height="50"></a>
  <a href="CONTRIBUTING.md"><img src=".github/assets/readme/link-contribute.svg" alt="Contribute to the website" width="174" height="50"></a>
  <a href="https://github.com/vergecurrency/vergecurrency.com/issues"><img src=".github/assets/readme/link-issues.svg" alt="Report an issue" width="174" height="50"></a>
</p>

<p align="center">
  <a href="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml"><img src="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml/badge.svg" alt="GitHub Pages deployment"></a>
  <a href=".nvmrc"><img src="https://img.shields.io/badge/Node.js-26_LTS-57E2E5?style=flat-square&amp;labelColor=101215" alt="Node.js 26 LTS"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Next.js-16_App_Router-EF95CE?style=flat-square&amp;labelColor=101215" alt="Next.js 16 App Router"></a>
  <a href="tsconfig.json"><img src="https://img.shields.io/badge/TypeScript-strict-57E2E5?style=flat-square&amp;labelColor=101215" alt="Strict TypeScript"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-EF95CE?style=flat-square&amp;labelColor=101215" alt="MIT license"></a>
</p>

## the stack

**Next.js 16 App Router**, **React 19**, **strict TypeScript**, **i18next**, **Lucide** and plain CSS. Exact versions are pinned in [package.json](package.json) and [package-lock.json](package-lock.json). Static exports still deploy to GitHub Pages, with no application server required in production.

The charcoal, cyan and pink palette and local Space Grotesk / JetBrains Mono fonts match the retrowave theme in [Verge Core](https://github.com/vergecurrency/verge).

## start locally

Use [Node.js 26 LTS](https://nodejs.org/), as selected by [.nvmrc](.nvmrc). The project also supports Node.js 22.12 or later.

```sh
git clone https://github.com/vergecurrency/vergecurrency.com.git
cd vergecurrency.com
npm ci
npm run dev
```

Open [127.0.0.1:3000](http://127.0.0.1:3000). When that port is occupied, use `npm run dev -- --port 3001`. On Windows, use `npm.cmd` if PowerShell blocks npm's script shim.

## development commands

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-commands-mobile.svg">
  <img src=".github/assets/readme/table-commands.svg" alt="Development commands; expandable text version below" width="100%">
</picture>

<details>
<summary>Copyable commands and descriptions</summary>

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Exports all routes to out/ and prepares docs/ for GitHub Pages. |
| `npm start` | Serves the production export locally. |
| `npm run check` | Checks TypeScript and validates content, links and local assets. |
| `npm run lint` | Checks active code with Biome without changing files. |
| `npm test` | Runs desktop and mobile Playwright browser checks. |
| `npm run audit` | Fails if the dependency audit reports high or critical vulnerabilities. |

</details>

Browser tests use installed Chrome on Windows. Elsewhere, run `npx playwright install chromium`, start the site, then run `npm test`. Set `PREVIEW_URL` to test another local port. Browser screenshots and reports are generated under `.preview/`, `test-results/` and `playwright-report/`.

Set `TEST_STATIC=1` to test the production export after building. Playwright starts and stops an isolated static server on port 3001 for that run.

## project map

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-project-map-mobile.svg">
  <img src=".github/assets/readme/table-project-map.svg" alt="Project map; expandable text version below" width="100%">
</picture>

<details>
<summary>Text version and directory links</summary>

| Path | Purpose |
| --- | --- |
| [app/](app/) | App Router pages, metadata and responsive global CSS. |
| [components/](components/) | Navigation, search, directories, timeline and shared UI. |
| [lib/](lib/) | Typed data access, asset resolution and article sanitization. |
| [lists/](lists/) | Wallet, exchange, vendor, milestone and team data. |
| [content/](content/) | Preserved articles, translations and generated asset manifest. |
| [public/](public/) | Local fonts, generated hero artwork and original brand assets. |
| [scripts/](scripts/) | Asset preparation, static export and local preview tools. |
| [tests/](tests/) | Content checks and desktop/mobile browser coverage. |
| [legacy/](legacy/) | Archived previous implementation, excluded from the active application. |

</details>

## update site content

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-content-mobile.svg">
  <img src=".github/assets/readme/table-content.svg" alt="Content sources; expandable text version below" width="100%">
</picture>

<details>
<summary>Text version and source file links</summary>

| Content | Source |
| --- | --- |
| Wallet names, links and availability | [lists/wallets.json](lists/wallets.json) |
| Exchange listings | [lists/exchanges.json](lists/exchanges.json) |
| Vendor listings and categories | [lists/vendors.json](lists/vendors.json) |
| Milestones | [lists/milestones.json](lists/milestones.json) |
| Partners and shared resources | [lib/data.ts](lib/data.ts) |
| Article and help-page content | [content/pages.json](content/pages.json) |

</details>

Keep milestones in **oldest-to-newest order** with unique IDs. The timeline and homepage reverse them for display. Newest announcements appear first.

Put logos under [public/static/img/](public/static/img/). Development and production builds regenerate the case-correct asset manifest so image paths also work on case-sensitive hosts.

## translations

The original English, French, Russian and Kurdish resources are retained in [content/locales/](content/locales/). The language preference is saved locally, with English fallback. Article translations are in `localizedHtml` in [content/pages.json](content/pages.json). New interface copy can be added to these resources and used through `react-i18next`.

Register additional languages in [components/providers.tsx](components/providers.tsx). Archived POEditor tooling is reference-only and is not part of the active build.

## blockchain specs

[app/blockchain-specs/](app/blockchain-specs/) replaces the retired Key Tech page. Its history, activation heights and protocol descriptions link to the published Core specification and README. Update those source references when consensus changes. Educational diagrams are in [components/protocol-diagrams.tsx](components/protocol-diagrams.tsx); equations are rendered server-side with KaTeX and accessible MathML. The stake controls illustrate proportional selection, not live network state or expected earnings.

## build and deployment

```sh
npm ci
npm run audit
npm run lint
npm run check
npm run build
npm start
```

The build exports all routes to `out/`. [scripts/build-static-pages.mjs](scripts/build-static-pages.mjs) replaces the generated `docs/` directory, restores `CNAME` and `.nojekyll`, and removes stale bundles from previous builds. Directory indexes support both `/wallets` and `/wallets/` on GitHub Pages.

[GitHub Actions](.github/workflows/build-and-deploy.yml) uses Node.js 26, `npm ci`, audit, lint, content checks and the static build. Pull requests are checked but do not deploy. Pushes to `master` deploy the prepared artifact to GitHub Pages.

The historical paper-wallet and seed-phrase generators are archived, not served. Their public routes now link to official source resources instead of executing unmaintained cryptographic code in visitors' browsers.

## artwork

The original bitmap is [public/images/verge-retrowave-hero.png](public/images/verge-retrowave-hero.png); the site uses a compressed WebP version. It was generated with the built-in image generator using the Verge Core symbol as a brand reference, not a wallet screenshot.

<details>
<summary>Hero image prompt</summary>

Create a photoreal 3D render of a precision-machined graphite and brushed-chrome Verge V emblem, preserving the reference's nested open V geometry. Stand it at a three-quarter angle on a dark architectural floor, occupying the right 45 percent of a wide landscape composition, with clean charcoal negative space on the left for real website text. Contemporary retrowave: cyan #57e2e5 edge lighting, pink #ef95ce opposing rim, charcoal #101215 background, fine material detail and restrained floor reflections. No words, numbers, additional logos, UI, particles, bokeh or decorative orbs. Wide 16:9 composition; keep the full emblem visible.

</details>

## contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md), the [Code of Conduct](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md). Keep changes focused and run checks before submitting a pull request.

## people

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-people-mobile.svg">
  <img src=".github/assets/readme/table-people.svg" alt="Contributors; expandable text version below" width="100%">
</picture>

<details>
<summary>Text version and contributor links</summary>

| Contributor | Original role |
| --- | --- |
| [Stan Faas](https://github.com/StanFaas) | Main developer |
| [Edwin de Boer](https://github.com/EdwinB89) | Main developer |
| [Max1us](https://github.com/Max1us) | Developer / Maintainer |
| [Waveon3](https://reddit.com/user/waveon3) | Web design |
| [JustinVforVendetta](https://github.com/justinvforvendetta) | Developer / Maintainer |

</details>

See everyone in the [contributors graph](https://github.com/vergecurrency/vergecurrency.com/graphs/contributors).

## license

Released under the [MIT License](LICENSE).

<p align="center">
  <img src=".github/assets/readme/footer.svg" alt="Verge Currency - independent, decentralized and open source" width="100%">
</p>
