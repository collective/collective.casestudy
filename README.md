<div align="center"><img alt="logo" src="https://raw.githubusercontent.com/collective/collective.casestudy/main/docs/docs/_static/logo.svg" width="70" /></div>

<h1 align="center">Case Study for Plone</h1>
<h2 align="center">Showcase Plone usage with case studies</h1>

<div align="center">

[![Built with Cookieplone](https://img.shields.io/badge/built%20with-Cookieplone-0083be.svg?logo=cookiecutter)](https://github.com/plone/cookieplone-templates/)

[![PyPI](https://img.shields.io/pypi/v/collective.casestudy)](https://pypi.org/project/collective.casestudy/)
[![PyPI - Python Version](https://img.shields.io/pypi/pyversions/collective.casestudy)](https://pypi.org/project/collective.casestudy/)
[![PyPI - Wheel](https://img.shields.io/pypi/wheel/collective.casestudy)](https://pypi.org/project/collective.casestudy/)
[![PyPI - License](https://img.shields.io/pypi/l/collective.casestudy)](https://pypi.org/project/collective.casestudy/)
[![PyPI - Status](https://img.shields.io/pypi/status/collective.casestudy)](https://pypi.org/project/collective.casestudy/)


[![PyPI - Plone Versions](https://img.shields.io/pypi/frameworkversions/plone/collective.casestudy)](https://pypi.org/project/collective.casestudy/)

[![npm](https://img.shields.io/npm/v/@plone-collective/volto-casestudy?label=volto-casestudy)](https://www.npmjs.com/package/@plone-collective/volto-casestudy)
[![npm](https://img.shields.io/npm/v/@plone-collective/aurora-casestudy?label=aurora-casestudy)](https://www.npmjs.com/package/@plone-collective/aurora-casestudy)
[![](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white&style=flat-square)](https://collective.github.io/collective.casestudy/storybook/)

[![GitHub contributors](https://img.shields.io/github/contributors/collective/collective.casestudy)](https://github.com/collective/collective.casestudy)
[![GitHub Repo stars](https://img.shields.io/github/stars/collective/collective.casestudy?style=social)](https://github.com/collective/collective.casestudy)

[![CI](https://github.com/collective/collective.casestudy/actions/workflows/main.yml/badge.svg)](https://github.com/collective/collective.casestudy/actions/workflows/main.yml)

</div>

Case Study for Plone shows how organizations use Plone: case studies, the organizations behind them, and the service providers that build them, for Plone sites with Volto or Plone Aurora.

![A case study in Volto, with its screenshot, its metadata and the organizations behind it](https://raw.githubusercontent.com/collective/collective.casestudy/main/docs/docs/_static/screenshots/volto-case-study.png)

## Documentation 📚

The [documentation](https://collective.github.io/collective.casestudy/) explains how to install and configure the add-ons, and the [Storybook](https://collective.github.io/collective.casestudy/storybook/) shows each component of the Aurora and Volto add-ons.
To install the add-ons in your own project, read the READMEs of [`collective.casestudy`](./packages/collective-casestudy/README.md), and of the add-on of your frontend: [`@plone-collective/volto-casestudy`](./packages/volto-casestudy/README.md) or [`@plone-collective/aurora-casestudy`](./packages/aurora-casestudy/README.md).

## Packages 📦

| Package | Folder | Registry |
| --- | --- | --- |
| `collective.casestudy` (backend add-on) | [`packages/collective-casestudy`](./packages/collective-casestudy/) | PyPI |
| `@plone-collective/volto-casestudy` (Volto add-on) | [`packages/volto-casestudy`](./packages/volto-casestudy/) | npm |
| `@plone-collective/aurora-casestudy` (Plone Aurora add-on) | [`packages/aurora-casestudy`](./packages/aurora-casestudy/) | npm |
| `@plone-collective/casestudy` (code both frontend add-ons share) | [`packages/casestudy`](./packages/casestudy/) | npm |

## Quick Start 🏁

### Prerequisites ✅

-   An [operating system](https://6.docs.plone.org/install/create-project-cookieplone.html#prerequisites-for-installation) that runs all the requirements mentioned.
-   [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv)
-   [Node.js and pnpm](https://6.docs.plone.org/install/create-project.html#node-js) 24
-   [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make), [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git), and [jq](https://jqlang.org/)
-   [Docker](https://docs.docker.com/get-started/get-docker/) (optional)

### Installation 🔧

```shell
git clone git@github.com:collective/collective.casestudy.git
cd collective.casestudy
make install
```

### Fire Up the Servers 🔥

1.  Create a new Plone site, with example content, on your first run.

    ```shell
    make backend-create-site
    ```

2.  Start the backend at http://localhost:8080/.

    ```shell
    make backend-start
    ```

3.  In a new shell session, start the Volto frontend at http://localhost:3000/.

    ```shell
    make volto-start
    ```

    Or start Plone Aurora at http://localhost:3100/.

    ```shell
    make aurora-start
    ```

### Local Stack Deployment 📦

Deploy a local Docker Compose environment, with the backend, the Volto and Plone Aurora frontends, a Traefik router, and a ZEO database, at [http://collective.casestudy.localhost](http://collective.casestudy.localhost).

```shell
make stack-create-site
make stack-start
```

## Project structure 🏗️

This repository follows the [repoplone](https://github.com/plone/repoplone) 2 layout, described in `repository.toml`.

| Folder | Holds |
| --- | --- |
| `packages/` | The published packages: the backend add-on, the Volto and Aurora add-ons, and the code they share |
| `backend/` | `demo`, the Plone project that installs `collective.casestudy` to develop it, and its acceptance layer |
| `volto/` | The Volto project that installs `@plone-collective/volto-casestudy` to develop it, with its Playwright acceptance tests |
| `aurora/` | The Plone Aurora app that installs `@plone-collective/aurora-casestudy` to develop it, with its Playwright acceptance tests |
| `docs/` | The documentation, a Sphinx project in MyST Markdown, built with `.venv` at the root of the repository |

The Python virtual environment is `.venv`, at the root of the repository.

## Code quality assurance 🧐

| Command | What it does |
| --- | --- |
| `make format` | Formats the backend (Ruff, `zpretty`) and the frontend add-ons (ESLint, Prettier, Stylelint) |
| `make lint` | Checks the same, without changing files, and type checks the frontend add-ons |
| `make test` | Runs the tests of the backend add-on and of the demo, and the unit tests of the frontend add-ons |
| `make storybook-build` | Builds the Storybook of the Aurora add-on, with the Storybook of the Volto add-on composed in it |

### Acceptance tests 🧪

The acceptance tests use Playwright, against the acceptance layer of the demo project.
In three shell sessions:

```shell
make acceptance-backend-start
make acceptance-volto-dev-start
make acceptance-volto-test
```

For Plone Aurora, use `make acceptance-aurora-dev-start` and `make acceptance-aurora-test`.

Install the browser once with `make -C volto install-acceptance` or `make -C aurora install-acceptance`.

## Internationalization 🌐

```shell
make i18n
```

## Credits and acknowledgements 🙏

Generated using [Cookieplone (2.0.0b3)](https://github.com/plone/cookieplone) and [cookieplone-templates (f4f4d41)](https://github.com/plone/cookieplone-templates/commit/f4f4d415d32271d41fb87d374b0f807767c1f1b3) on 2026-08-04 12:41:09.957188. A special thanks to all contributors and supporters!
