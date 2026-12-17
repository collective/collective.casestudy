---
myst:
  html_meta:
    "description": "Choose which details the Case Study Metadata block of Case Study for Plone shows, in which order, and how."
    "property=og:description": "Choose which details the Case Study Metadata block of Case Study for Plone shows, in which order, and how."
    "property=og:title": "Configure the Case Study Metadata block"
    "keywords": "Plone, Volto, case study, block, metadata, settings"
---

# 🧱 Configure the Case Study Metadata block

The {guilabel}`Case Study Metadata` block shows the details of a case study: its organizations, providers, industry, country, start date, usage, versions, website, and subjects.
What it shows, and how, is a setting of the site, so every case study looks the same.
Set it in the configuration of the policy add-on of your project, which runs after the add-on's.

## 🔢 Choose the sections and their order

`config.settings.casestudy.metadata.order` lists the sections, in the order they appear.
A section left out of the list is never shown.

```js
config.settings.casestudy.metadata.order = [
  'organizations',
  'industry',
  'country',
  'start',
  'website',
];
```

The sections are `organizations`, `providers`, `industry`, `country`, `start`, `usages`, `versions`, `website`, and `subjects`.
A section without a value is left out of the block too.

## 📅 Show the whole start date

The start date, labeled {guilabel}`Since`, shows the year by default.
To show the whole date:

```js
config.settings.casestudy.metadata.startFormat = 'date';
```

## 🏷️ Show names instead of logos

The block shows each organization and provider by its logo, and by its name when it has no logo.
To always show the names:

```js
config.settings.casestudy.metadata.organizationsDisplay = 'name';
config.settings.casestudy.metadata.providersDisplay = 'name';
```

## 📐 Choose the layout of one block

Each block has a {guilabel}`Layout` in the sidebar.
{guilabel}`Full width` spans the page, with the image first and the details below.
{guilabel}`Compact (floated right)` is a narrow aside next to the text.

A block can also show another case study: choose it in {guilabel}`Source Case Study`.
Leave it empty to show the case study the block is on.

```{seealso}
{doc}`/reference/frontend-settings` lists every setting, with its default.
```
