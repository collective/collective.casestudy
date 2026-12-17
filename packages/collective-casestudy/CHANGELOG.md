# Changelog

<!--
   You should *NOT* be adding new change log entries to this file.
   You should create a file in the news directory instead.
   For helpful instructions, please see:
   https://github.com/plone/plone.releaser/blob/master/ADD-A-NEWS-ITEM.rst
-->

<!-- towncrier release notes start -->

## 2.0.0b1 (2026-12-17)


### Internal

- Moved the package to `packages/collective-casestudy`, in the repoplone 2.x layout; the `backend` app of the repository, `demo`, installs it from there and owns the acceptance layer of the frontend. The change log names the types of change as the other packages do. @ericof [#52](https://github.com/collective/collective.casestudy/issues/52)

## 2.0.0a6 (2026-11-30)


### New features:

- Add the Country and Since fields to the Case Study content type. Country offers every country, as the address of an organization does, and feeds the same `country` index, so the country facet now lists the countries of case studies too. Since records the date the project started using Plone and is indexed in `start`. @ericof [#49](https://github.com/collective/collective.casestudy/issues/49)


### Bug fixes:

- Upgrade steps 2500 and 2600 keep the vocabulary records as they are. They import only the querystring fields, instead of the whole registry step that reset the vocabularies to the package defaults. @ericof [#47](https://github.com/collective/collective.casestudy/issues/47)


### Internal:

- Upgrade plonegovbr.socialmedia to 3.1.0. @ericof [#45](https://github.com/collective/collective.casestudy/issues/45)

## 2.0.0a5 (2026-10-30)

No significant changes.


## 2.0.0a4 (2026-10-23)


### New features:

- Translate the country names in the address form and the country facet into Brazilian Portuguese and Spanish, and list them alphabetically by their translated name. The names come from pycountry's own translations, which `make i18n` now copies into a separate `collective.casestudy.countries` catalog for each language the package supports. @ericof [#41](https://github.com/collective/collective.casestudy/issues/41)


### Bug fixes:

- Give the Facet and Provider Services filters their own translations. The Facet filter showed the Services label and description, and the Provider Services filter shared its label with the Services field. Existing sites get the fix by running the upgrade to profile version 2600. @ericof 

## 2.0.0a3 (2026-10-02)


### New features:

- Translate the backend to Brazilian Portuguese, including the field descriptions and help texts that changed since the last translation. @ericof [#38](https://github.com/collective/collective.casestudy/issues/38)

## 2.0.0a2 (2026-10-02)


### Internal:

- Update the example content: two case studies gain a description block, and the "Case Study Verified" listing is renamed to "Verified Case Studies". @ericof 

## 2.0.0a1 (2026-09-16)


### Breaking changes:

- Move the `collective.casestudy` package to the `backend` folder and require Plone 6.2 and Python 3.11 or newer. @ericof [#13](https://github.com/collective/collective.casestudy/issues/13)
- Remove the `Provider` content type in favour of `Organization`, together with its workflow and its add permission. Profile version 2200 removes it from an existing site, but only once no Provider content is left: converting an item is an editorial decision, so the upgrade counts what remains, says which items they are, and changes nothing until they are gone. Run the step again after migrating to finish the removal. @ericof [#15](https://github.com/collective/collective.casestudy/issues/15)
- Make the provider information of an organization staff-only until its listing is approved. The fields used to be readable by anyone, granted through the rolemap; they are now governed by `provider_workflow`, whose `created` and `pending` states do not name `Anonymous`. A provider becomes publicly readable again on `list` or `verify`. Existing content is unaffected until it is edited, because the marker interface that adds the workflow is applied on save. @ericof [#24](https://github.com/collective/collective.casestudy/issues/24)
- Replace `simple_publication_workflow` on case studies with a `casestudy_workflow` of their own. It moves through the same states as `provider_workflow` — `created`, `pending`, `listed`, `verified` and `archived` — and manages the standard `Access contents information`, `View` and `Modify portal content` permissions: a case study is visible to anonymous visitors once it is `listed`, `verified` or `archived`, and only site administrators can edit it once it is verified or archived. Listing, verifying and archiving require `Review portal content`. An upgrade step moves existing case studies onto the new workflow, mapping `private` to `created`, `pending` to `pending` and `published` to `listed`. Queries and listings that filter case studies on the `published` review state no longer match them. @ericof [#26](https://github.com/collective/collective.casestudy/issues/26)
- Require `collective.multiworkflow` 1.0.0a2. The Organization serialization no longer replaces the add-on's `workflow_states` key with a mapping of workflow id to state: like every other content type, it now carries the list of `<workflow-id>|<state-id>` values the add-on serializes, in chain order. REST API clients reading `workflow_states["provider_workflow"]` have to parse the list instead, for example with `collective.multiworkflow.utils.workflow.parse_state`. @ericof 
- Store the industries, usages, versions and services settings as an ordered list of `{token, title}` objects instead of `token|title` strings, and give `versions` the explicit titles it used to derive. Profile version 2100 migrates the values a site already holds, including terms it added itself. Two consequences worth knowing: a title may now contain a `|`, and reimporting the default profile replaces these records rather than merging into them, so a site that customised them should reapply its terms afterwards. @ericof 


### New features:

- Add an `initial` profile that creates example content to showcase the add-on. @ericof [#13](https://github.com/collective/collective.casestudy/issues/13)
- Add the `Organization` content type, representing any organization in the Plone ecosystem: a Plone user, a solution provider, or both. Provider fields move to a `provider_info` behavior, a `facets` index records which roles an organization plays, and the providers vocabulary lists the organizations flagged as such. The REST API representation of an organization gains a `case_studies` key with the case studies it provided and the ones it is the subject of. @ericof [#15](https://github.com/collective/collective.casestudy/issues/15)
- Track a provider's listing status in its own workflow. `collective.multiworkflow` appends a `provider_workflow` to an organization that opts in through `is_provider`, so the listing decision is separate from publishing the page: an organization moves through `created`, `pending`, `listed`, `verified` and `archived` while its page stays published throughout. The REST API representation of an organization gains a `workflow_states` key reporting the state of every workflow in its chain, because `review_state` only ever describes the publication one. The marker interface that adds the workflow to the chain is applied after the object was created, so the workflow is told the object exists before its role mappings are written: without that it has no status and no creation entry in its history, and DCWorkflow quietly answers a missing status with the workflow's initial state. @ericof [#24](https://github.com/collective/collective.casestudy/issues/24)
- Add Yes/No querystring filters for case studies and providers: `Case Study Listed`, `Case Study Verified`, `Provider Listed` and `Provider Verified`. *Yes* matches content that is listed or verified — or verified only, for the verified filters — and *No* matches the other states of the same workflow; content that does not run that workflow matches neither. The case study filters are now grouped under `Case Studies`, and `Country` and `Services` under `Providers`. An upgrade step brings the new filters and groups to existing sites. The filters are rewritten onto the `workflow_states` index, as `Review state` is, so a query combining two of them keeps only one of the criteria. @ericof [#27](https://github.com/collective/collective.casestudy/issues/27)
- Add a rich text `text` field to the `provider_info` behavior, so a provider can describe itself and its work in formatted text. It is set up like the `plone.richtext` behavior — rich text widget, primary field, searchable — and guarded like `services`: readable by anyone once the provider is listed or verified, and editable by whoever may edit the provider information. @ericof [#28](https://github.com/collective/collective.casestudy/issues/28)
- Make `contact_name` and `contact_email` optional on the `contact_info` behavior. An organization can now publish its address or its industry without naming a person, and the frontend drops the contact block entirely when none of the three fields is set. @ericof [#31](https://github.com/collective/collective.casestudy/issues/31)
- Add `plonegovbr.socialmedia` as a dependency, installing its default profile with the add-on. @ericof 
- Give the Case Study control panel an icon, so it is no longer the only unlabelled tile in the control panel listing. @ericof 
- Keep an organization's facets in step with the case studies about it. The `User` facet is derived from the case studies pointing at an organization, so creating or editing one now reindexes the organizations it names — without that a newly published case study left its organization listed as one nobody had written about. @ericof 
- Name `provider_workflow` "Provider listing" through the `label` attribute of `<plone:additionalworkflows />`. The `@workflow` endpoint, the Volto workflow control and history, and the options of the **Review state** collection criterion show the label in place of the workflow's title. @ericof 
- Report the `providerView` layout for an organization flagged as a provider whose listing is `listed` or `verified`, so Volto renders it with a page of its own. Other organizations keep their layout. @ericof 


### Bug fixes:

- Skip and log country codes the `country` index holds but `pycountry` cannot resolve, instead of raising from a vocabulary that every listing and edit form looks up. @ericof 
- Skip deleted providers when indexing the `providers` relation. Reindexing a case study whose provider had been removed raised, which also aborted a site-wide catalog rebuild at the first such item. @ericof 


### Internal:

- Use `plone.autoinclude` instead of `z3c.autoinclude`, hide the uninstall profile and the upgrades package from the quickinstaller, and drop the `zest.releaser` based release tooling. @ericof [#13](https://github.com/collective/collective.casestudy/issues/13)
- Add type annotations and reStructuredText docstrings to the serializers, indexers, vocabularies, setup handlers and upgrade steps. @ericof 
- Import `format_state`, `parse_state` and `WORKFLOW_STATES` from `collective.multiworkflow.utils.workflow`, their location since `collective.multiworkflow` 1.0.0a2, and stop requesting the `workflow_states` summary column, which the add-on now requests itself. @ericof 
- Require `plonegovbr.socialmedia` 3.0.0. It registers `social_links` as a site-wide catalog column and names it for every summary, so the key now rides along on any content summary with an empty value, exactly as `facets` does; the Organization summary serializer remains the only thing that fills it in. @ericof 


### Tests

- Add test coverage for the provider workflow, including the cases that only arise because an organization runs two workflows at once: the permission sets of the two proven disjoint, each workflow transitioning while the other's role mappings are watched, transition ids proven not to collide, guards that deny rather than merely exist, and each workflow keeping its own history under its own state variable. The workflow definition itself is checked for a state graph that closes — every exit transition defined, every transition targeting a real state, no unreachable transitions and no dead ends — none of which GenericSetup validates at import time. The test layer now loads `collective.multiworkflow`'s `meta.zcml` before this package's ZCML, without which the `plone:additionalworkflows` directive is unknown and every test errors during layer setup. @ericof [#24](https://github.com/collective/collective.casestudy/issues/24)
- Add test coverage for the Organization serializers, the site-wide summary metadata, and the case studies an organization exposes over the REST API, including the permission filtering that hides unpublished ones. @ericof 
- Test that a **Review state** criterion naming no workflow combines with the listing and verification querystring fields, and that the provider workflow's label reaches the `@workflow` endpoint and the review state vocabulary. @ericof 
- Test which roles hold each permission `casestudy_workflow` and `provider_workflow` manage, in every state, for anonymous visitors and users holding each standard role. @ericof
