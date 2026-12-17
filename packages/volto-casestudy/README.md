# Case Study for Volto

`@plone-collective/volto-casestudy` shows how organizations use Plone, in sites with [Volto](https://github.com/plone/volto), Plone's React frontend.
It is the frontend of [`collective.casestudy`](https://pypi.org/project/collective.casestudy/), which adds the Case Study and Organization content types to the Plone site.

![A case study in Volto, with its screenshot, its metadata and the organizations behind it](https://raw.githubusercontent.com/collective/collective.casestudy/main/docs/docs/_static/screenshots/volto-case-study.png)

## Features

- 📚 Views for case studies, organizations, and service providers.
- 🧱 The **Case Study Metadata** and **Organization Metadata** blocks, which show the industry, the country, the start date, the services, and the organizations of a case study, or the address and contacts of an organization.
- 🃏 The case studies of an organization, as cards, at the foot of its page.
- 🗂️ A widget to edit the vocabularies of the Case Study control panel: industries, services, and usages.
- 🎨 Every style value is a CSS custom property, so a site can restyle the add-on without overriding its rules.

## Requirements

- Volto 18 or newer.
- [`collective.casestudy`](https://pypi.org/project/collective.casestudy/) installed on the Plone site.

## Install

In the `package.json` of your policy package (usually `packages/<policy-package>/package.json`):

```json
"addons": [
    "@plone-collective/volto-casestudy"
],
"dependencies": {
    "@plone-collective/volto-casestudy": "^2.0.0-alpha.6"
}
```

The add-on brings [`@plone-collective/volto-multiworkflow`](https://www.npmjs.com/package/@plone-collective/volto-multiworkflow) and [`@plonegovbr/volto-social-media`](https://www.npmjs.com/package/@plonegovbr/volto-social-media) with it.

## Documentation

The [documentation](https://collective.github.io/collective.casestudy/) explains how to install and configure the add-on, and lists its blocks, views, and settings.
The [Storybook](https://collective.github.io/collective.casestudy/storybook/) shows each of its components.

## Source code and contributions

This package is developed in [collective/collective.casestudy](https://github.com/collective/collective.casestudy), together with the backend add-on.
Report issues in its [issue tracker](https://github.com/collective/collective.casestudy/issues).

## License

MIT.
