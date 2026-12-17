# Case Study for Plone: shared code

`@plone-collective/casestudy` holds the code that the frontend add-ons of [Case Study for Plone](https://github.com/collective/collective.casestudy) share, and that renders nothing:

- 🏷️ The TypeScript types of the Case Study and Organization content types.
- ⚙️ The settings of the add-ons, their defaults, and the functions that check them.
- 🔗 Helpers for the social links, the start date, the vocabularies, the preview images, and the workflow of service providers.

![An organization in Plone Aurora, with its logo, address, industry, and its case studies](https://raw.githubusercontent.com/collective/collective.casestudy/main/docs/docs/_static/screenshots/aurora-organization.png)

You don't install it yourself: [`@plone-collective/volto-casestudy`](https://www.npmjs.com/package/@plone-collective/volto-casestudy) and [`@plone-collective/aurora-casestudy`](https://www.npmjs.com/package/@plone-collective/aurora-casestudy) depend on it.
It's built with `tsup`, as ES modules and CommonJS, with type declarations.

## Documentation

The [documentation](https://collective.github.io/collective.casestudy/) explains how the packages fit together.

## Source code and contributions

This package is developed in [collective/collective.casestudy](https://github.com/collective/collective.casestudy).
Report issues in its [issue tracker](https://github.com/collective/collective.casestudy/issues).

## License

MIT.
