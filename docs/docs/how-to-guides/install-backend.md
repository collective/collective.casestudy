---
myst:
  html_meta:
    "description": "Install collective.casestudy, the backend add-on of Case Study for Plone, in a Plone 6.2 project."
    "property=og:description": "Install collective.casestudy, the backend add-on of Case Study for Plone, in a Plone 6.2 project."
    "property=og:title": "Install the backend add-on"
    "keywords": "Plone, case study, install, backend, collective.casestudy"
---

# 🐍 Install the backend add-on

`collective.casestudy` adds the content types, behaviors, workflows, vocabularies, and control panel of Case Study for Plone.
It needs Plone 6.2 and Python 3.11 or later.
It brings `collective.multiworkflow` and `plonegovbr.socialmedia` with it.

## 📦 Add the package

Add `collective.casestudy` to the dependencies of the policy package of your project, in its `pyproject.toml`.

```toml
dependencies = [
    "collective.casestudy",
]
```

Then install the project again.

```shell
make backend-install
```

## 🔌 Activate the add-on

Add the profile `collective.casestudy:default` to the `metadata.xml` of your policy package, so a new site installs it.

```xml
<dependencies>
  <dependency>profile-collective.casestudy:default</dependency>
</dependencies>
```

For an existing site, activate {guilabel}`Case Study: Install` in {guilabel}`Site Setup` › {guilabel}`Add-ons`.
Restart the backend after you change the dependencies of the project, so it loads the new ZCML.

## 🧪 Add the example content

The profile `collective.casestudy:initial` adds example case studies, organizations, and providers.
Apply it to try the add-on, not on a production site.

## ➡️ Next

Install the add-on of your frontend: {doc}`install-volto`.
