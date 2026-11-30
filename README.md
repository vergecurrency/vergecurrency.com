<p align="center">
  <img src=".github/assets/readme/header.svg" alt="vergecurrency.com - the open-source home of Verge Currency" width="100%">
</p>

<h1 align="center">vergecurrency.com</h1>

<p align="center">
  Source code for the official <a href="https://vergecurrency.com">Verge Currency website</a>.<br>
  Wallets, exchanges, milestones and community resources, built with Next.js and React.
</p>

<p align="center">
  <a href="https://vergecurrency.com"><img src=".github/assets/readme/link-website.svg" alt="Visit the website" width="174" height="50"></a>
  <a href="CONTRIBUTING.md"><img src=".github/assets/readme/link-contribute.svg" alt="Contribute to the website" width="174" height="50"></a>
  <a href="https://github.com/vergecurrency/vergecurrency.com/issues"><img src=".github/assets/readme/link-issues.svg" alt="Report an issue" width="174" height="50"></a>
</p>

<p align="center">
  <a href="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml"><img src="https://github.com/vergecurrency/vergecurrency.com/actions/workflows/build-and-deploy.yml/badge.svg" alt="GitHub Pages deployment"></a>
  <a href=".nvmrc"><img src="https://img.shields.io/badge/Node.js-22.22.1-05D9E8?style=flat-square&amp;labelColor=16082E" alt="Node.js 22.22.1"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Yarn-1.22.22-FF2A6D?style=flat-square&amp;labelColor=16082E" alt="Yarn Classic 1.22.22"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-9D4EDD?style=flat-square&amp;labelColor=16082E" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#start-locally">Start locally</a> / <a href="#project-map">Project map</a> / <a href="#update-site-content">Update content</a> / <a href="#translations">Translations</a> / <a href="#build-and-deployment">Deployment</a>
</p>

## the stack

The site uses **Next.js 12 Pages Router**, **React 18**, **JavaScript**, **Sass** and **i18next**. Production pages are statically exported and deployed to **GitHub Pages**.

## start locally

Install [Git](https://git-scm.com/downloads), [Node.js](https://nodejs.org/) **22.22.1** and **Yarn Classic 1.22.22**. The runtime is pinned in [.nvmrc](.nvmrc) and [package.json](package.json); dependencies are locked in [yarn.lock](yarn.lock).

```sh
git clone https://github.com/vergecurrency/vergecurrency.com.git
cd vergecurrency.com
corepack enable
corepack prepare yarn@1.22.22 --activate
yarn install --frozen-lockfile
yarn dev
```

Open **[localhost:3000](http://localhost:3000)** once the server is ready.

<details>
<summary>Node version managers and Windows setup</summary>

On macOS or Linux, with [nvm](https://github.com/nvm-sh/nvm) installed, run these commands from the repository root:

```sh
nvm install
nvm use
```

On Windows, install Node.js 22.22.1 directly or select it with [nvm-windows](https://github.com/coreybutler/nvm-windows):

```powershell
nvm install 22.22.1
nvm use 22.22.1
```

Then run the Corepack and Yarn commands above. In PowerShell, use `yarn.cmd` instead of `yarn` if script execution is disabled.

</details>

## development commands

Run these from the repository root:

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-commands-mobile.svg">
  <img src=".github/assets/readme/table-commands.svg" alt="Development commands; expandable text version below" width="100%">
</picture>

<details>
<summary>Copyable commands and descriptions</summary>

| Command | What it does |
| --- | --- |
| `yarn dev` | Starts the local development server at port 3000. |
| `yarn build` | Builds the site, exports it to `docs/` and prepares standalone static pages. |
| `yarn test` | Runs the production build/export, then Sass linting. |
| `yarn lint` | Runs ESLint across the repository **with automatic fixes**. |
| `yarn updateLanguages` | Imports translations from POEditor when `PO_TOKEN` is set. |

</details>

For focused lint checks without ESLint's automatic fixes:

```sh
yarn eslint pages/index.js
yarn sass-lint -c .sasslintrc 'styles/**/*.scss'
```

## project map

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-project-map-mobile.svg">
  <img src=".github/assets/readme/table-project-map.svg" alt="Project map; expandable text version below" width="100%">
</picture>

<details>
<summary>Text version and directory links</summary>

| Path | Purpose |
| --- | --- |
| [pages/](pages/) | Next.js Pages Router routes and page content. |
| [components/](components/) | Navigation, layouts, wallet lists, exchanges and other shared UI. |
| [lists/](lists/) | JSON data for wallets, exchanges, vendors, languages and team members. |
| [locales/](locales/) | Translation files, organized by language and namespace. |
| [styles/](styles/) | Global Sass, page styles and shared partials. |
| [public/static/](public/static/) | Images, logos and other assets served at `/static/`. |
| [static-pages/](static-pages/) | Standalone paper-wallet and seed-phrase tools. |
| [scripts/](scripts/) | Static export preparation. |
| [.github/workflows/](.github/workflows/) | Build and GitHub Pages deployment automation. |

</details>

## update site content

Most routine updates start in one of these files:

<picture>
  <source media="(max-width: 760px)" srcset=".github/assets/readme/table-content-mobile.svg">
  <img src=".github/assets/readme/table-content.svg" alt="Content sources; expandable text version below" width="100%">
</picture>

<details>
<summary>Text version and source file links</summary>

| Content | Source |
| --- | --- |
| Wallet names, download links and availability | [lists/wallets.json](lists/wallets.json) |
| Exchange listings | [lists/exchanges.json](lists/exchanges.json) |
| Vendor listings and categories | [lists/vendors.json](lists/vendors.json) |
| Milestones | [pages/CurrentMilestones.js](pages/CurrentMilestones.js) |
| Homepage partners | [components/Partners.js](components/Partners.js) |

</details>

Keep milestones in **oldest-to-newest order** in the source array. The component reverses the list for display, so the newest announcement appears first.

Place logos in the appropriate folder under [public/static/img/](public/static/img/) and reference them through `/static/img/...` on the site. Check updated links and layouts locally before submitting a pull request.

## translations

Use language-only folder names such as `en`, `fr` and `ru` under [locales/](locales/). Follow the existing JSON namespaces and keys.

When adding a language, register its code in [lists/languages.json](lists/languages.json). Adding it there makes the language available to the site.

The optional `yarn updateLanguages` command imports translations from POEditor and rewrites locale data and the supported-language list. It requires the `PO_TOKEN` environment variable; it is not needed for normal local development. Review the resulting diff before committing an import.

## build and deployment

```sh
yarn build
```

The build runs `next build`, exports the static site to `docs/`, then runs [scripts/build-static-pages.js](scripts/build-static-pages.js). That script prepares the custom domain and `.nojekyll` marker, copies the standalone tools and supports both `/wallets` and `/wallets/`.

[The GitHub Actions workflow](.github/workflows/build-and-deploy.yml) installs dependencies with `--frozen-lockfile`, builds the site and deploys the `docs/` artifact to GitHub Pages. Pushes to `master` trigger the workflow.

The exported HTML and `_next/` assets are generated output. Make source changes in the directories above rather than editing the export.

## contribute

Website fixes, content updates, translations and accessibility improvements are welcome.

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md), branch from `master`, make your changes and run the relevant build and lint checks before opening a pull request. For security reporting, see [SECURITY.md](SECURITY.md).

## people

Thanks to the developers, maintainers, designers, translators and community contributors who keep the website running.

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

See everyone who has contributed in the [contributors graph](https://github.com/vergecurrency/vergecurrency.com/graphs/contributors).

## license

Released under the [MIT License](LICENSE).

<p align="center">
  <img src=".github/assets/readme/footer.svg" alt="Verge Currency - independent, decentralized and open source" width="100%">
</p>
