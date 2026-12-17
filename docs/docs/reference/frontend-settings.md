---
myst:
  html_meta:
    "description": "The settings of the Volto add-on of Case Study for Plone, in config.settings.casestudy."
    "property=og:description": "The settings of the Volto add-on of Case Study for Plone, in config.settings.casestudy."
    "property=og:title": "Frontend settings"
    "keywords": "Plone, Volto, case study, settings, configuration"
---

# 🎛️ Frontend settings

The Volto add-on reads its settings from `config.settings.casestudy`.
A project changes them in the configuration of its policy add-on, which runs after the add-on's.

| Setting | Default | Values |
| --- | --- | --- |
| `metadata.order` | Every section, in the order of the next line | The sections of the Case Study Metadata block to show, in order: `organizations`, `providers`, `industry`, `country`, `start`, `usages`, `versions`, `website`, and `subjects` |
| `metadata.startFormat` | `year` | `year` or `date`: how the start date shows |
| `metadata.organizationsDisplay` | `logo` | `logo` or `name`: how each organization shows |
| `metadata.providersDisplay` | `logo` | `logo` or `name`: how each provider shows |

An unknown value falls back to the default.

The add-on also sets these Volto settings:

| Setting | What it adds |
| --- | --- |
| `controlPanelsIcons.case_study` | The icon of the Case Study Settings control panel |
| `contentIcons` | The icons of `CaseStudy` and `Organization` |
| `workflowMapping` | The colors of the states and transitions of both workflows |
