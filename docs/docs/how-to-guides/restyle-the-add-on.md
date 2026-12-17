---
myst:
  html_meta:
    "description": "Restyle the Volto add-on of Case Study for Plone through its CSS custom properties."
    "property=og:description": "Restyle the Volto add-on of Case Study for Plone through its CSS custom properties."
    "property=og:title": "Restyle the add-on"
    "keywords": "Plone, Volto, case study, CSS, custom properties, theme"
---

# 🎨 Restyle the add-on

Every color, spacing, and size of the Volto add-on is a CSS custom property, declared on `:root` in `src/theme/root.css`.
To restyle the add-on, give the properties new values in the theme of your project, without overriding its rules.

```css
:root {
  --case-study-card-background-color: #f7f7f2;
  --case-study-image-aspect-ratio: 4 / 3;
  --case-studies-provided-background-color: #e8f1f8;
}
```

The properties are grouped by what they style:

| Prefix | Styles |
| --- | --- |
| `--case-studies-*` | The band of case studies at the foot of an organization |
| `--case-study-card-*` | Each case study card in that band |
| `--case-study-image-*` | The screenshot of a case study |
| `--casestudy-metadata-*` | The Case Study Metadata block |
| `--info-block-*` | The labeled boxes of details, such as the address or the industry |
| `--organization-header-*`, `--organization-logo-*` | The header and the logo of an organization |
| `--provider-about-*` | The description of a provider |
| `--social-links-*` | The social media links of an organization |
| `--verified-badge-*` | The badge of a verified provider |

The [Storybook](https://collective.github.io/collective.casestudy/storybook/) shows each component, so you can check a change there.

Breakpoints follow Volto: `767px` for tablets, and `479px` for phones.
