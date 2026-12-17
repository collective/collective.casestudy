---
myst:
  html_meta:
    "description": "Install @plone-collective/volto-casestudy, the Volto add-on of Case Study for Plone."
    "property=og:description": "Install @plone-collective/volto-casestudy, the Volto add-on of Case Study for Plone."
    "property=og:title": "Install the Volto add-on"
    "keywords": "Plone, Volto, case study, install, frontend, volto-casestudy"
---

# 🌋 Install the Volto add-on

`@plone-collective/volto-casestudy` adds the views, blocks, and widgets of Case Study for Plone to Volto 18 or 19.
The site needs the backend add-on too: see {doc}`install-backend`.

## 📦 Add the package

In the `package.json` of the policy add-on of your project, in its `packages/` folder, add the add-on to `addons` and to `dependencies`.

```json
"addons": [
    "@plone-collective/volto-casestudy"
],
"dependencies": {
    "@plone-collective/volto-casestudy": "^2.0.0-alpha.6"
}
```

The add-on brings `@plone-collective/volto-multiworkflow` and `@plonegovbr/volto-social-media` with it, and registers them as add-ons too.

Then install the project again, and restart Volto.

```shell
make frontend-install
make frontend-start
```

## 🔎 Check the installation

Add a case study: it starts with the {guilabel}`Case Study Metadata` block.

```{image} /_static/screenshots/volto-add-case-study.png
:alt: The add form of a case study in Volto, with the title, the description, and the Case Study Metadata block.
```

The {guilabel}`Case Study Settings` control panel appears in {guilabel}`Site Setup`.

## ➡️ Next

-   {doc}`configure-the-metadata-block`
-   {doc}`restyle-the-add-on`
