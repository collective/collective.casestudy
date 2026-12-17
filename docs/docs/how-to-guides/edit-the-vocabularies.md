---
myst:
  html_meta:
    "description": "Edit the industries, services, usages, Plone versions, and organization sizes of Case Study for Plone, in its control panel."
    "property=og:description": "Edit the industries, services, usages, Plone versions, and organization sizes of Case Study for Plone, in its control panel."
    "property=og:title": "Edit the vocabularies"
    "keywords": "Plone, Volto, case study, control panel, vocabulary, industries, services"
---

# 🗂️ Edit the vocabularies

The choices editors get for a case study, an organization, or a provider come from the {guilabel}`Case Study Settings` control panel.
A site manager can rename them, reorder them, add new ones, and remove those the site does not use.

1.  Open {guilabel}`Site Setup`, then {guilabel}`Case Study Settings`.
2.  Choose the tab of the vocabulary.

    | Tab | Vocabulary | Used by |
    | --- | --- | --- |
    | {guilabel}`Default` | Organization sizes | Organizations |
    | {guilabel}`Plone` | Usage, Plone versions | Case studies |
    | {guilabel}`Organization` | Industries | Case studies and organizations |
    | {guilabel}`Provider` | Provided services | Providers |

3.  Each term has a token and a title.
    Change the title as you need: it is what editors and visitors read.
    Select {guilabel}`Add Term` to add one, drag a term by its handle to move it, and select the trash icon to remove it.
4.  Select {guilabel}`Save`.

```{image} /_static/screenshots/volto-controlpanel.png
:alt: The Organization tab of the Case Study Settings control panel in Volto, with the list of industries.
```

```{warning}
The token is what a content item stores.
Change or remove a token only when no content uses it: the content keeps the old token, which no longer has a title.
```

The order of the terms is the order of the choices in the forms.
Keep the Plone versions newest first, and the organization sizes smallest first.
