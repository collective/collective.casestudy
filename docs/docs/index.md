---
myst:
  html_meta:
    "description": "Case Study for Plone shows how organizations use Plone: case studies, organizations, and service providers, in Plone sites with Volto or Plone Aurora."
    "property=og:description": "Case Study for Plone shows how organizations use Plone: case studies, organizations, and service providers, in Plone sites with Volto or Plone Aurora."
    "property=og:title": "Case Study for Plone"
    "keywords": "Plone, Volto, Aurora, case study, showcase, organization, provider, collective.casestudy"
---

# 📚 Case Study for Plone

Case Study for Plone shows how organizations use Plone.
It adds three kinds of content to a Plone site: case studies, the organizations behind them, and the service providers that build them.

```{image} /_static/screenshots/volto-case-study.png
:alt: A case study in Volto, with the screenshot of the site, and the organization, industry, country, start year, usage, versions, and website of the project below it.
```

With it, you can:

-   🗂️ Describe a Plone project: its website, industry, country, start date, usage, and Plone versions.
-   🏢 Link each case study to the organizations that run the site, and to the providers that built it.
-   🃏 Show the case studies of an organization as cards, at the foot of its page.
-   🤝 Keep a directory of service providers, with the services they offer, and verify them.
-   ⚙️ Edit the industries, services, usages, versions, and organization sizes that editors choose from, in a control panel.

(index-backend-label)=
## 🧭 Install the backend

````{grid} 1 1 1 1
:gutter: 3

```{grid-item-card} 🐍 Backend
:link: how-to-guides/install-backend
:link-type: doc
:img-top: /_static/screenshots/volto-controlpanel.png
:img-alt: The Case Study control panel in Volto, with the industries a case study can be filed under.

Install `collective.casestudy`, with the content types, workflows, and control panel, on Plone 6.2.
```
````

(index-frontend-label)=
## 🧭 Choose your frontend

A Plone site runs one frontend.
Case Study for Plone has an add-on for each frontend of Plone: Volto, and Plone Aurora.
Install the add-on of the frontend your site runs, together with the backend add-on.
Both show the same content, with the same settings and styles.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🌋 Volto
:link: how-to-guides/install-volto
:link-type: doc
:img-top: /_static/screenshots/volto-organization.png
:img-alt: An organization in Volto, with its logo, address, industry, and its case studies as cards.

Install `@plone-collective/volto-casestudy`, for sites on Volto 18 or 19.
```

```{grid-item-card} 🌅 Aurora
:link: how-to-guides/install-aurora
:link-type: doc
:img-top: /_static/screenshots/aurora-organization.png
:img-alt: An organization in Plone Aurora, with its logo, address, industry, and its case studies as cards.

Install `@plone-collective/aurora-casestudy`, for sites on Plone Aurora.
```
````

(index-packages-label)=

## 📦 Packages

The project publishes four packages, released together.

| Package | What it is | License |
| --- | --- | --- |
| `collective.casestudy` | The backend add-on: content types, behaviors, workflows, vocabularies, and the control panel | GPL version 2 |
| `@plone-collective/volto-casestudy` | The add-on for sites with Volto: views, blocks, and widgets | MIT |
| `@plone-collective/aurora-casestudy` | The add-on for sites with Plone Aurora: views, blocks, and widgets | MIT |
| `@plone-collective/casestudy` | The content types, settings, and helpers both frontend add-ons share | MIT |

(index-docs-label)=

## 📖 Documentation

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🎓 Tutorials
:link: tutorials/index
:link-type: doc

Run the demo of this repository and publish your first case study.
```

```{grid-item-card} 🛠️ How-to guides
:link: how-to-guides/index
:link-type: doc

Install the add-ons, edit the vocabularies, and configure the Case Study Metadata block.
```

```{grid-item-card} 📋 Reference
:link: reference/index
:link-type: doc

The content types, the control panel, the REST API, the blocks, and the settings of the frontend.
```

```{grid-item-card} 💡 Concepts
:link: concepts/index
:link-type: doc

How case studies, organizations, and providers relate, and how the packages fit together.
```
````

The [Storybook](https://collective.github.io/collective.casestudy/storybook/) shows each component of the Aurora add-on, and of the Volto add-on under {guilabel}`Volto add-on`.
To work on this project, read {doc}`contributing/index`.

```{toctree}
:maxdepth: 2
:hidden: true

tutorials/index
how-to-guides/index
reference/index
concepts/index
```

```{toctree}
:caption: Appendices
:maxdepth: 1
:hidden: true

contributing/index
glossary
genindex
```
