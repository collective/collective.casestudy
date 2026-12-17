---
myst:
  html_meta:
    "description": "What Case Study for Plone adds to the Plone REST API: the case studies of an organization, and the facets of listings."
    "property=og:description": "What Case Study for Plone adds to the Plone REST API: the case studies of an organization, and the facets of listings."
    "property=og:title": "REST API"
    "keywords": "Plone, REST API, case study, organization, serializer"
---

# 🔌 REST API

`collective.casestudy` adds no endpoint.
It adds data to what `plone.restapi` already returns.

## 🏢 The case studies of an organization

An organization takes part in a case study in two ways: as its subject, through the `organizations` relation, or as its provider, through the `providers` relation.
The serialization of an organization lists both, under `case_studies`.

```{http:example} curl httpie python-requests

GET /Plone/plone-foundation HTTP/1.1
Accept: application/json
```

```json
{
  "@type": "Organization",
  "title": "Plone Foundation",
  "case_studies": {
    "received": [
      {"@id": "http://localhost:8080/Plone/plone-org", "title": "The new Plone.org"}
    ],
    "provided": []
  }
}
```

The list follows the `View` permission of the user, so an anonymous visitor never sees an unpublished case study.

A provider whose listing is public, `listed` or `verified` in `provider_workflow`, is returned with the layout `providerView`.
Volto then shows the provider page for it.

## 🔎 Listings

Every summary in a listing or a search carries `facets`, which tells organizations apart: Plone user, solution provider, or both.
