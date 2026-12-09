<p align="center">
  <img src=".github/assets/readme/header.svg" alt="vergecurrency.com - the open-source home of Verge Currency" width="100%">
</p>

<h1 align="center">vergecurrency.com</h1>

<p align="center">
  <strong>The official Verge Currency website, rebuilt.</strong><br>
  Version 2 / App Router / TypeScript / Retrowave<br>
  Independent by nature. Community built. Open source.
</p>

<p align="center">
  <a href="https://vergecurrency.com"><img src=".github/assets/readme/link-website.svg" alt="Visit the website" width="174" height="50"></a>
  <a href="CONTRIBUTING.md"><img src=".github/assets/readme/link-contribute.svg" alt="Contribute to the website" width="174" height="50"></a>
  <a href="https://github.com/vergecurrency/vergecurrency.com/issues"><img src=".github/assets/readme/link-issues.svg" alt="Report an issue" width="174" height="50"></a>
</p>

<p align="center">
  <a href="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml"><img src="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml/badge.svg" alt="Build and deployment status"></a>
  <a href=".nvmrc"><img src="https://img.shields.io/badge/Node.js-26_LTS-57E2E5?style=flat-square&amp;labelColor=101215" alt="Node.js 26 LTS"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Next.js-16_App_Router-EF95CE?style=flat-square&amp;labelColor=101215" alt="Next.js 16 App Router"></a>
  <a href="tsconfig.json"><img src="https://img.shields.io/badge/TypeScript-strict-57E2E5?style=flat-square&amp;labelColor=101215" alt="Strict TypeScript"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-EF95CE?style=flat-square&amp;labelColor=101215" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> / <a href="#verify-a-change">Verification</a> / <a href="#content-updates">Content</a> / <a href="#deployment">Deployment</a> / <a href="#project-map">Project map</a>
</p>

## This Version

The site runs on **Next.js 16 App Router**, **React 19** and **strict TypeScript**, with local fonts, responsive CSS, Lucide icons, i18next translations and server-rendered KaTeX equations. It exports static HTML for **GitHub Pages**. Production does not require a Node.js application server.

The charcoal, cyan and pink design follows [Verge Core](https://github.com/vergecurrency/verge). The main experience includes wallet downloads, exchanges, vendors, milestones, community resources and an illustrated Blockchain specs page. Explorer opens the [Verge blockchain explorer](https://mempool.vergecurrency.com) in a separate tab.

Exact dependency versions are recorded in [package.json](package.json) and [package-lock.json](package-lock.json). Use **npm**, not the previous Yarn workflow.

## Quick Start

Install **Node.js 26 LTS**, selected by [.nvmrc](.nvmrc), and Git. The package's minimum supported runtime is Node.js 22.12; use the current LTS for development and deployment.

```sh
git clone https://github.com/vergecurrency/vergecurrency.com.git
cd vergecurrency.com
npm ci
npm run dev
```

Open **[127.0.0.1:3000](http://127.0.0.1:3000)**. Changes reload automatically.

For a different port:

```sh
npm run dev -- --port 3002
```

On Windows, use `npm.cmd` if PowerShell blocks npm's script shim. Stop an existing development server before running `npm ci`, so Windows can replace its native build modules.

## Commands

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-commands-mobile.svg">
  <img src=".github/assets/readme/table-commands.svg" alt="Development commands; copyable text version below" width="100%">
</picture>

<details>
<summary>Copyable commands</summary>

| Command | What it does |
| --- | --- |
| `npm ci` | Installs the exact dependency versions from the lockfile. |
| `npm run dev` | Starts the local development server on port 3000. |
| `npm run check` | Generates route types, checks TypeScript and validates content and assets. |
| `npm run lint` | Checks active source with Biome without changing files. |
| `npm run audit` | Fails on reported high or critical dependency vulnerabilities. |
| `npm run build` | Builds out/ and prepares a fresh docs/ export for GitHub Pages. |
| `npm start` | Serves the production export locally on port 3000. |
| `npm test` | Runs the desktop and mobile Playwright browser suite. |
| `npm run readme:tables` | Regenerates the themed README tables from their text versions. |

</details>

## Verify A Change

Run the source checks and production build:

```sh
npm run audit
npm run lint
npm run check
npm run build
```

Browser tests cover navigation, wallet and directory filters, milestones, languages, protocol diagrams, external-link behavior, preserved routes and responsive layouts.

### Browser Setup

On **Windows**, tests use installed Google Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Set `CHROME_PATH` to another compatible browser executable if needed.

On **macOS or Linux**, install Playwright's Chromium once:

```sh
npx playwright install chromium
```

On a minimal Linux machine, use `npx playwright install --with-deps chromium` to install the required system libraries too. CI uses this command automatically.

### Test The Production Export

After `npm run build`, run the tests against the actual exported files. Playwright starts and stops its own static server on **port 3001**; leave that port available. A development server on port 3000 can stay running.

**macOS / Linux:**

```sh
TEST_STATIC=1 npm test
```

**Windows PowerShell:**

```powershell
$env:TEST_STATIC = "1"
npm.cmd test
Remove-Item Env:TEST_STATIC
```

To test the development server instead, start it with `npm run dev`, then run `npm test` in a second terminal. `PREVIEW_URL` overrides the development-test URL when using another port. `TEST_STATIC=1` takes precedence over that setting.

Browser screenshots, failure traces and the HTML report are generated in `.preview/`, `test-results/` and `playwright-report/`. They are not committed.

## Content Updates

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-content-mobile.svg">
  <img src=".github/assets/readme/table-content.svg" alt="Content sources; copyable text version below" width="100%">
</picture>

<details>
<summary>Content sources</summary>

| Content | Source |
| --- | --- |
| Wallet names, download links and availability | [lists/wallets.json](lists/wallets.json) |
| Exchange listings | [lists/exchanges.json](lists/exchanges.json) |
| Vendors and categories | [lists/vendors.json](lists/vendors.json) |
| Milestones and release announcements | [lists/milestones.json](lists/milestones.json) |
| Partners and shared resource links | [lib/data.ts](lib/data.ts) |
| Team profiles | [lists/team.json](lists/team.json) |
| Article and help-page content | [content/pages.json](content/pages.json) |
| Navigation and footer | [components/site-shell.tsx](components/site-shell.tsx) |
| Blockchain specifications | [app/blockchain-specs/page.tsx](app/blockchain-specs/page.tsx) |

</details>

### Milestones

Keep records in **oldest-to-newest order**, give each entry a unique `id`, and use its actual announcement date. The homepage and timeline display the newest entries first. Prefer official release notes or announcement links.

### Logos And External Links

Place images under [public/static/img/](public/static/img/), using the existing folders. Development and production builds regenerate [content/assets.json](content/assets.json) with case-correct paths for case-sensitive hosts. Do not edit that manifest by hand.

Use the shared `External` component in [components/ui.tsx](components/ui.tsx) for external links. It opens a new tab and applies `noopener noreferrer`.

### Blockchain Specifications

The [Blockchain specs page](app/blockchain-specs/page.tsx) replaces the retired Key Tech page. Its history, network parameters and explanations reference the [Core consensus specification](https://github.com/vergecurrency/verge/blob/master/doc/PQPoS-Consensus.md) and [Core README](https://github.com/vergecurrency/verge/blob/master/README.md).

Keep protocol descriptions aligned with those sources. Diagrams live in [components/protocol-diagrams.tsx](components/protocol-diagrams.tsx); equations use [components/protocol-formula.tsx](components/protocol-formula.tsx). Displayed Post-Quantum terminology uses the shared hot-pink highlight, including complete address phrases. Preserve actual protocol identifiers and source URLs.

The stake controls explain proportional selection. They are not live network statistics, activation status or earnings forecasts.

### Translations

English, French, Russian and Kurdish resources live in [content/locales/](content/locales/). The interface uses i18next with English fallback and saves the language preference locally. Article translations use `localizedHtml` in [content/pages.json](content/pages.json).

Add translated interface copy through `react-i18next`. Register new languages in [components/providers.tsx](components/providers.tsx). The archived POEditor importer is not part of this version's build.

## Deployment

[The GitHub Actions workflow](.github/workflows/build-and-deploy.yml) runs on pull requests and pushes to `master`:

1. Install locked dependencies using Node.js 26 and `npm ci`.
2. Run the dependency audit, Biome checks and TypeScript/content validation.
3. Build the static site and run desktop/mobile tests against the export.
4. For non-PR runs, upload the Pages artifact and deploy it to GitHub Pages.

**Pull requests are validated but do not deploy.** Pushes to `master` deploy to **[vergecurrency.com](https://vergecurrency.com)**. Maintainers can also use the workflow's manual trigger with `master` selected. Check both the `build` and `deploy` jobs before treating a release as published.

Next.js creates `out/`. [scripts/build-static-pages.mjs](scripts/build-static-pages.mjs) replaces `docs/` with that export, removes stale files, and writes `CNAME` and `.nojekyll`. Directory indexes support both `/wallets` and `/wallets/`.

**Edit source files, not generated exports.** `out/`, `.next/` and generated `docs/` contents are ignored; only the domain and Pages marker files in `docs/` are tracked.

## Project Map

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-project-map-mobile.svg">
  <img src=".github/assets/readme/table-project-map.svg" alt="Project map; copyable text version below" width="100%">
</picture>

<details>
<summary>Directories and ownership</summary>

| Path | Purpose |
| --- | --- |
| [app/](app/) | App Router pages, metadata, global CSS and protocol-page styles. |
| [components/](components/) | Shared UI, navigation, directories and interactive diagrams. |
| [lib/](lib/) | Typed data access, image-path resolution and article sanitization. |
| [lists/](lists/) | Wallet, exchange, vendor, milestone and team records. |
| [content/](content/) | Articles, translations and the generated image manifest. |
| [public/](public/) | Local fonts, logos and hero artwork. |
| [scripts/](scripts/) | Asset preparation, export, preview and README artwork tools. |
| [tests/](tests/) | Content validation and desktop/mobile browser checks. |
| [legacy/](legacy/) | Reference-only archive of the previous implementation. |

</details>

The old paper-wallet and seed-phrase generators are **archived, not served**. Their public information routes link to the official source project instead of executing unmaintained cryptographic bundles. Nothing under `legacy/` is installed, type-checked or published by the active build.

## Brand And Assets

Local **Space Grotesk** and **JetBrains Mono** fonts and their license files are in [public/fonts/](public/fonts/). The original [hero PNG](public/images/verge-retrowave-hero.png) is retained; visitors receive the compressed [WebP](public/images/verge-retrowave-hero.webp).

After changing the copyable tables in this README, run `npm run readme:tables` and include the regenerated desktop/mobile SVGs in the same change.

<details>
<summary>Hero artwork provenance</summary>

The bitmap was generated with the built-in image generator using the Verge Core symbol as a shape reference, not a wallet screenshot. Prompt:

Create a photoreal 3D render of a precision-machined graphite and brushed-chrome Verge V emblem, preserving the reference's nested open V geometry. Stand it at a three-quarter angle on a dark architectural floor, occupying the right 45 percent of a wide landscape composition, with clean charcoal negative space on the left for real website text. Contemporary retrowave: cyan #57e2e5 edge lighting, pink #ef95ce opposing rim, charcoal #101215 background, fine material detail and restrained floor reflections. No words, numbers, additional logos, UI, particles, bokeh or decorative orbs. Wide 16:9 composition; keep the full emblem visible.

</details>

## Contributing And Security

Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Keep pull requests focused, add coverage for behavior changes and run the checks above. Dependency updates should include the lockfile and a reviewed audit result; do not bypass checks to deploy.

Report security issues through [SECURITY.md](SECURITY.md). An audit result describes the known advisories at that time, not a guarantee that the website or the underlying protocol is vulnerability-free.

## License

Released under the [MIT License](LICENSE).

<p align="center">
  <img src=".github/assets/readme/footer.svg" alt="Verge Currency - independent, decentralized and open source" width="100%">
</p>
