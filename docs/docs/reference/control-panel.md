---
myst:
  html_meta:
    "description": "The settings of the Case Study Settings control panel, and their registry records."
    "property=og:description": "The settings of the Case Study Settings control panel, and their registry records."
    "property=og:title": "Control panel"
    "keywords": "Plone, case study, control panel, registry, vocabulary"
---

# ⚙️ Control panel

The {guilabel}`Case Study Settings` control panel, with the id `case_study`, edits the registry records of the interface `collective.casestudy.interfaces.ICaseStudySettings`, with the prefix `casestudy`.
In Volto, it is at `/controlpanel/case_study`.

| Record | Tab | Feeds the vocabulary |
| --- | --- | --- |
| `casestudy.organization_sizes` | {guilabel}`Default` | `collective.casestudy.vocabulary.organization_size` |
| `casestudy.usages` | {guilabel}`Plone` | `collective.casestudy.vocabulary.usages` |
| `casestudy.versions` | {guilabel}`Plone` | `collective.casestudy.vocabulary.versions` |
| `casestudy.industries` | {guilabel}`Organization` | `collective.casestudy.vocabulary.industries` |
| `casestudy.services` | {guilabel}`Provider` | `collective.casestudy.vocabulary.services` |

Each record is an ordered list of terms, each one a `token` and a `title`.

```json
[
  {"token": "ngo", "title": "Non-Profit & NGO"},
  {"token": "edu", "title": "University & Education"}
]
```

The token is stored on content, and the title is shown.
The Volto add-on edits these records with the `vocabulary_terms` widget.
