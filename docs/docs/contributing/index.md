---
myst:
  html_meta:
    "description": "Set up collective.casestudy for development, check a change, and update the documentation."
    "property=og:description": "Set up collective.casestudy for development, check a change, and update the documentation."
    "property=og:title": "Contribute to Case Study for Plone"
    "keywords": "Plone, Volto, case study, contributing, development"
---

# 🤝 Contribute to Case Study for Plone

This guide shows you how to set up the repository for development, check a change, and update the documentation.
The repository is [`collective/collective.casestudy`](https://github.com/collective/collective.casestudy).

(contributing-layout-label)=

## 🧭 Find your way around

| Folder | Holds |
| --- | --- |
| `backend/` | The backend app: `demo`, a Plone project that installs `collective.casestudy` |
| `volto/` | The Volto app that develops the Volto add-on, with Volto checked out in `volto/core` |
| `packages/collective-casestudy/` | The backend add-on `collective.casestudy` |
| `packages/volto-casestudy/` | The Volto add-on `@plone-collective/volto-casestudy` |
| `docs/` | This documentation |

The `Makefile` at the root runs the targets of each folder.
`make help` lists them.
{doc}`/concepts/architecture` explains how the pieces fit together.

## 📋 Install the prerequisites

-   Node.js 24, with pnpm through Corepack
-   Make, Git, and [jq](https://jqlang.org/)
-   [uv](https://docs.astral.sh/uv/), for the backend and to read `repository.toml`
-   Docker, for the container images and the local stack, optionally

## 🚀 Install and start

```shell
git clone https://github.com/collective/collective.casestudy.git
cd collective.casestudy
make install
```

`make install` installs the backend app and the add-on in `.venv`, at the root of the repository, and the Volto app.

Create a site once, then start the backend and the frontend, each in its own terminal session.

```shell
make backend-create-site
make backend-start
make volto-start
```

The backend serves the site `Plone` at `http://localhost:8080/Plone`, with `admin` as user and password.
Volto runs at `http://localhost:3000`.

## ✅ Check a change

| Command | Checks |
| --- | --- |
| `make lint` | The backend's lint, and ESLint, Prettier, Stylelint, and the type check of the Volto add-on |
| `make format` | Fixes what `make lint` reports and can fix |
| `make test` | The tests of the backend add-on and of the demo, and the unit tests of the Volto add-on |
| `make i18n` | The message catalogs of both add-ons |
| `make storybook-build` | Builds the Storybook of the Volto add-on in `.storybook-build` |

## 🧪 Run the acceptance tests

The acceptance tests use Playwright.
They run against the acceptance server of the demo project, which `make acceptance-backend-start` starts from `backend/` on port 55001.
In three terminal sessions:

```shell
make -C volto install-acceptance
make acceptance-backend-start
make acceptance-volto-dev-start
make acceptance-volto-test
```

## 📚 Update the documentation

The documentation is a Sphinx project in `docs/`, written in MyST Markdown.
It builds with the virtual environment of the backend app, `.venv` at the root of the repository.

```shell
make docs-install
make docs-livehtml
```

`make docs-livehtml` serves the documentation at `http://localhost:8050`, and rebuilds it when a page changes.
Before you push, run the checks of CI from the `docs/` folder.

```shell
make -C docs build
make -C docs vale
make -C docs linkcheckbroken
```

The screenshots in `docs/docs/_static/screenshots/` come from `make docs-screenshots`, which runs `docs/scripts/capture_screenshots.py` against a running backend and Volto.
Add a step to that script for a new screenshot, rather than capturing it by hand.

## 📝 Add a news fragment

Every change needs a news fragment, in the `news/` folder of the package it changes, or in the `news/` folder at the root for the repository itself.
Name it `<issue>.<type>`, where the type is `breaking`, `feature`, `bugfix`, `internal`, `documentation`, or `tests`.
The release of the project builds the change logs from them.

## 🚢 Release

A maintainer releases every package together, with one version, using [repoplone](https://github.com/plone/repoplone).

```shell
uvx --prerelease=allow repoplone release a
```

Both packages use trusted publishing, so `repoplone release` uploads nothing.
It bumps the versions, builds the change logs from the news fragments, tags the release, and creates the GitHub release.
The GitHub release starts `.github/workflows/release.yml`, which reads the trusted packages with the `packages` action of repoplone, builds them all, and then publishes them: `collective.casestudy` to PyPI and `@plone-collective/volto-casestudy` to npm.
Neither registry needs a token: each package has a trusted publisher for this repository, the workflow `release.yml`, and the environment `release`.
A maintainer approves the release once, in that environment, after all the packages are built.
That one approval covers every package.

To publish a release again after a failure, run the workflow `Release` by hand from `main`, with the tag of the release.
Versions already on a registry are skipped.
