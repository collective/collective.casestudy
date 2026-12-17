---
myst:
  html_meta:
    "description": "The content types of Case Study for Plone, their fields, behaviors, and workflows."
    "property=og:description": "The content types of Case Study for Plone, their fields, behaviors, and workflows."
    "property=og:title": "Content types and workflows"
    "keywords": "Plone, case study, content type, organization, provider, behavior, workflow"
---

# 🗃️ Content types and workflows

`collective.casestudy` installs two content types, `CaseStudy` and `Organization`.
A provider is an organization that offers Plone services: it has no type of its own.

## 🗂️ Case Study

Portal type `CaseStudy`, a folderish item with Volto blocks.
A new case study starts with the title, description, and Case Study Metadata blocks.

| Field | Type | Required | Vocabulary |
| --- | --- | --- | --- |
| `remoteUrl` | Text line, the URL of the site | Yes | |
| `industry` | Choice | Yes | `collective.casestudy.vocabulary.industries` |
| `country` | Choice | No | `collective.casestudy.vocabulary.available_countries` |
| `start` | Date, when the project started using Plone | No | |
| `usages` | List of choices | No | `collective.casestudy.vocabulary.usages` |
| `versions` | List of choices | No | `collective.casestudy.vocabulary.versions` |
| `organizations` | Relations to organizations, the users of the site | No | |
| `providers` | Relations to organizations, the providers that built the site | No | |

It has the behaviors `plone.dublincore`, `volto.blocks`, `volto.preview_image_link`, `collective.casestudy.organizations`, and `collective.casestudy.providers`, among others.
The preview image is the screenshot of the site.

## 🏢 Organization

Portal type `Organization`, a folderish item.

| Field | Type | Required |
| --- | --- | --- |
| `industry` | Choice of industries | Yes |
| `organization_size` | Choice of organization sizes | Yes |

The behaviors add the rest:

| Behavior | Adds |
| --- | --- |
| `collective.casestudy.address_info` | The address, including the country |
| `collective.casestudy.contact_info` | The contact person, email, and phone number |
| `collective.casestudy.provider_info` | {guilabel}`Is Provider`, the services the provider offers, and a text about it |
| `plonegovbr.socialmedia.links` | The social media links |
| `volto.preview_image_link` | The logo, as the preview image |

## 🔁 Workflows

| Workflow | Bound to | States |
| --- | --- | --- |
| `casestudy_workflow` | `CaseStudy` | `created`, `pending`, `listed`, `verified`, `archived` |
| `provider_workflow` | Organizations marked as providers | `created`, `pending`, `listed`, `verified`, `archived` |

An organization follows the default workflow of the site.
When it is a provider, `collective.multiworkflow` adds `provider_workflow` next to it, so its listing as a provider has a review of its own.
A case study or provider is public when it is `listed` or `verified`.

## 🔎 Catalog

The add-on indexes `industry`, `versions`, `providers`, and `facets`.
`facets` tells organizations apart in listings: Plone user, solution provider, or both.
`country` and `start` reuse the indexes of the same name.

The querystring fields `case_study_listed`, `case_study_verified`, `provider_listed`, and `provider_verified` filter listings by the state of these workflows.
