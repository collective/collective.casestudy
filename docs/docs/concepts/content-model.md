---
myst:
  html_meta:
    "description": "How case studies, organizations, and providers relate in Case Study for Plone."
    "property=og:description": "How case studies, organizations, and providers relate in Case Study for Plone."
    "property=og:title": "Case studies, organizations, and providers"
    "keywords": "Plone, case study, organization, provider, relation, workflow"
---

# 🕸️ Case studies, organizations, and providers

A case study tells the story of one Plone site.
Two kinds of organizations take part in it: the organizations that use the site, and the providers that built it.

```{mermaid}
flowchart LR
    CS["🗂️ Case study"] -- organizations --> O["🏢 Organization"]
    CS -- providers --> P["🤝 Organization that is a provider"]
```

## 🤝 Why a provider is an organization

The same company can run a Plone site and build sites for others.
So there is one content type, `Organization`, and {guilabel}`Is Provider` marks the organizations that offer services.
A provider has its services and a text about them, and a page of its own, once its listing is public.

## 🔁 Why a provider has a second workflow

Publishing an organization and listing it as a provider are two decisions, often made by different people.
An organization follows the default workflow of the site.
A provider also follows `provider_workflow`, added by [`collective.multiworkflow`](https://github.com/collective/collective-multiworkflow), so the review of its listing, and its verification, never change whether the organization itself is published.

## 🔗 Why the relations point from the case study

The relations live on the case study, because that is where the story is written.
The page of an organization reads them in the other direction, from the relation catalog, and shows the case studies it received and those it provided.
It shows only those the visitor may see.

## 🗂️ Why the vocabularies live in the registry

Industries, services, usages, versions, and organization sizes change with the community, not with releases.
They are registry records, so a site manager edits them in the control panel.
Each term has a token, which content stores, and a title, which visitors read, so a title can change without touching content.
