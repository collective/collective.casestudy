---
myst:
  html_meta:
    "description": "Install @plone-collective/aurora-casestudy, the Plone Aurora add-on of Case Study for Plone."
    "property=og:description": "Install @plone-collective/aurora-casestudy, the Plone Aurora add-on of Case Study for Plone."
    "property=og:title": "Install the Aurora add-on"
    "keywords": "Plone, Aurora, case study, install, frontend, aurora-casestudy"
---

# 🌅 Install the Aurora add-on

`@plone-collective/aurora-casestudy` adds the views and blocks of Case Study for Plone to Plone Aurora.
It shares its content types, settings, and helpers with the Volto add-on through `@plone-collective/casestudy`, which it installs with it.
The site needs the backend add-on too: see {doc}`install-backend`.

## 📦 Add the package

In the `package.json` of your Plone Aurora app, add the add-on to `dependencies`.

```json
"dependencies": {
    "@plone-collective/aurora-casestudy": "^1.0.0-alpha.0"
}
```

Then register it in the app's `registry.config.ts`, after the add-ons of Plone Aurora.

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plone-collective/aurora-casestudy');

export { addons };
```

Install the app again, and restart Plone Aurora.

```shell
pnpm install
pnpm start
```

## 🔎 Check the installation

Open a case study: Plone Aurora shows its title, its screenshot, and its metadata.
A case study made in Volto keeps its {guilabel}`Case Study Metadata` block: Aurora migrates the blocks of a page when it loads it.

```{image} /_static/screenshots/aurora-case-study.png
:alt: A case study in Plone Aurora, with the screenshot of the site, and the organization, industry, country, start year, usage, versions, and website of the project below it.
```

Open an organization: its page shows its logo, its address, and its case studies.

```{image} /_static/screenshots/aurora-organization.png
:alt: An organization in Plone Aurora, with its logo, address, industry, and its case studies as cards.
```

## 🧩 What the add-on adds

-   The views of `CaseStudy` and `Organization`, and the `providerView` layout of a listed provider.
-   The {guilabel}`Case Study Metadata` and {guilabel}`Organization Metadata` blocks, which a new case study starts with.
-   The case studies of an organization, in the `organizationFooter` slot.
-   The `vocabulary_terms` widget of the {guilabel}`Case Study Settings` control panel.
-   Translations in English, German, Spanish, and Brazilian Portuguese.

## ➡️ Next

-   {doc}`configure-the-metadata-block`: the settings are the same in both frontends.
-   {doc}`restyle-the-add-on`: both add-ons read the same CSS custom properties.
