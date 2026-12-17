---
myst:
  html_meta:
    "description": "The blocks of the Volto add-on of Case Study for Plone: Case Study Metadata and Organization Metadata."
    "property=og:description": "The blocks of the Volto add-on of Case Study for Plone: Case Study Metadata and Organization Metadata."
    "property=og:title": "Blocks"
    "keywords": "Plone, Volto, case study, block, metadata, organization"
---

# 🧱 Blocks

The Volto add-on registers two blocks.
Neither stores the details it shows: each reads them from a content item when it renders, so to change what a block shows, change the content item.
A section without a value is left out, and if the content item can't be read, the block shows nothing.

## 🗂️ Case Study Metadata

Block type `case_study_metadata`, offered only on `CaseStudy` items, and added to each new case study.

It shows the preview image, organizations, providers, industry, country, start date, usage, versions, website, and subjects of a case study.
Which of them, in which order, and how, comes from {doc}`frontend-settings`.

| Field | Value |
| --- | --- |
| `case_study_source` | A list with at most one `{"@id": path}`, the case study to show. Left out, the block shows the case study it is on. |
| `layout` | `full`, which spans the container, with the image first and the details below, or `compact`, a narrow aside floated to the right. Any other value reads as `full`. |

```json
{
  "@type": "case_study_metadata",
  "case_study_source": [{"@id": "/case-studies/plone.org"}],
  "layout": "compact"
}
```

## 🏢 Organization Metadata

Block type `organization_metadata`, offered only on `Organization` items.

It shows the logo, contact person, contact email, contact phone number, country, organization size, website, and subjects of an organization, in an aside floated to the right of the text.

| Field | Value |
| --- | --- |
| `organization_source` | A list with at most one `{"@id": path}`, the organization to show. Left out, the block shows the organization it is on. |

```json
{"@type": "organization_metadata"}
```

## 🧩 Views and slots

| View | Shows |
| --- | --- |
| `CaseStudy` content type view | The blocks of the case study |
| `Organization` content type view | The header, details, and social media links of the organization |
| `providerView` layout view | A provider whose listing is public, with its services |

Both organization views end with the slot `organizationFooter`.
The add-on registers its case studies there, as `caseStudies`, when the organization takes part in at least one.
A project can add its own components to the slot, or replace that one.
