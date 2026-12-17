# Case Study for Plone Aurora

`@plone-collective/aurora-casestudy` shows how organizations use Plone, in sites with [Plone Aurora](https://github.com/plone/aurora), Plone's React Router frontend.
It is the frontend of [`collective.casestudy`](https://pypi.org/project/collective.casestudy/), which adds the Case Study and Organization content types to the Plone site.

![A case study in Plone Aurora, with its screenshot and its metadata](https://raw.githubusercontent.com/collective/collective.casestudy/main/docs/docs/_static/screenshots/aurora-case-study.png)

## Features

- 📚 Views for case studies, organizations, and service providers.
- 🧱 The **Case Study Metadata** and **Organization Metadata** blocks. A case study made in Volto keeps its metadata block: Plone Aurora migrates it when it loads the page.
- 🃏 The case studies of an organization, as cards, at the foot of its page.
- 🗂️ A widget to edit the vocabularies of the Case Study control panel.
- 🎨 Every style value is a CSS custom property, so a site can restyle the add-on without overriding its rules.
- 🌐 Translations in English, German, Spanish, and Brazilian Portuguese.

## Requirements

- Plone Aurora 1.0.0-alpha.38 or newer.
- [`collective.casestudy`](https://pypi.org/project/collective.casestudy/) installed on the Plone site.

## Install

In the `package.json` of your Plone Aurora app:

```json
"dependencies": {
    "@plone-collective/aurora-casestudy": "^1.0.0-alpha.0"
}
```

Then register the add-on in the app's `registry.config.ts`:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plone-collective/aurora-casestudy');

export { addons };
```

The add-on brings [`@plone-collective/casestudy`](https://www.npmjs.com/package/@plone-collective/casestudy), the code it shares with the Volto add-on, with it.

## Documentation

The [documentation](https://collective.github.io/collective.casestudy/) explains how to install and configure the add-on.
The [Storybook](https://collective.github.io/collective.casestudy/storybook/) shows each of its components.

## Source code and contributions

This package is developed in [collective/collective.casestudy](https://github.com/collective/collective.casestudy), together with the backend add-on and the Volto add-on.
Report issues in its [issue tracker](https://github.com/collective/collective.casestudy/issues).

## License

MIT.
