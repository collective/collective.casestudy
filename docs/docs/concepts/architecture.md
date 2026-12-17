---
myst:
  html_meta:
    "description": "The packages of Case Study for Plone, the apps that develop them, and where each piece of code belongs."
    "property=og:description": "The packages of Case Study for Plone, the apps that develop them, and where each piece of code belongs."
    "property=og:title": "Architecture"
    "keywords": "Plone, Volto, case study, architecture, repoplone, monorepo"
---

# 🏗️ Architecture

Case Study for Plone is a [repoplone](https://github.com/plone/repoplone) 2 repository.
`repository.toml` lists its packages and the apps that develop them, and the `Makefile` and the CI read their settings from it.

```{mermaid}
flowchart TB
    subgraph packages["📦 packages/"]
        PY["collective.casestudy"]
        VO["@plone-collective/volto-casestudy"]
    end
    subgraph apps["🧪 apps"]
        BE["backend/ (demo)"]
        VA["volto/"]
    end
    BE -- installs --> PY
    VA -- installs --> VO
    VA -- REST API --> BE
```

## 📦 Packages

The packages are what the project publishes, with one version for all of them.

-   `collective.casestudy`, in `packages/collective-casestudy`, is published on PyPI.
-   `@plone-collective/volto-casestudy`, in `packages/volto-casestudy`, is published on npm.

## 🧪 Apps

The apps develop the packages, and build the container images.
They are not published.

-   `backend/` is `demo`, a Plone project that installs `collective.casestudy` through `mx.ini`.
    Its acceptance layer, `demo.testing.ACCEPTANCE_TESTING`, is the site the acceptance tests run against.
-   `volto/` is a Volto project, with Volto checked out in `volto/core`.
    Its pnpm workspace installs the add-on from `../packages/volto-casestudy`.

## 🧭 Where code belongs

Content types, behaviors, workflows, and vocabularies belong in `collective.casestudy`.
Views, blocks, widgets, and styles belong in `@plone-collective/volto-casestudy`.
Anything only the demo needs belongs in `backend/` or `volto/`, never in `packages/`, so the add-ons keep working in any Plone project.
