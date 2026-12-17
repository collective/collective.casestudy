# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 2.0.0-beta.1 (2026-12-17)


### Internal

- Moved the add-on to `packages/volto-casestudy`, in the repoplone 2.x layout, developed by the Volto app in `volto/`. Releases are made by repoplone, so the release-it configuration is gone, and the package has a README of its own for npm. @ericof [#52](https://github.com/collective/collective.casestudy/issues/52)
- Take the settings and the helpers that render nothing from `@plone-collective/casestudy`, which the Plone Aurora add-on shares. @ericof [#55](https://github.com/collective/collective.casestudy/issues/55)

## 2.0.0-alpha.6 (2026-11-30)


### Feature

- Show the country and the start date ("Since") of a case study in the Case Study Metadata block. The new `config.settings.casestudy` setting controls the block: `metadata.order` lists its sections in display order, and a section left out of it is hidden; `metadata.startFormat` shows the start date as a `year` (the default) or as the whole `date`. `metadata.organizationsDisplay` and `metadata.providersDisplay` show organizations and providers by their `logo` (the default, falling back to the name) or always by `name`. @ericof [#49](https://github.com/collective/collective.casestudy/issues/49)
- Show the case studies of an organization as cards: a white panel with a rounded border and a shadow, the screenshot running to its edges, the text in a padded body below, and a lift on hover and keyboard focus. Every value is a `--case-study-card-*` token. The screenshot is now cropped to `--case-study-image-aspect-ratio` (16 / 10), which replaces `--case-study-image-max-height`. @ericof 


### Internal

- Upgrade @plonegovbr/volto-social-media to 3.1.0, which documents the Follow Us block and reads its form from the block configuration. @ericof [#45](https://github.com/collective/collective.casestudy/issues/45)
- Show the images in Storybook. The stories pointed at made-up URLs on a demo site, which never returned an image; they now use screenshots and a logo that Storybook serves from `/fixtures`. @ericof 

## 2.0.0-alpha.5 (2026-10-30)


### Bugfix

- The Case Study and Organization metadata block forms now pass `onChangeBlock`, `navRoot`, `contentType` and the validation errors to `BlockDataForm`, and read their schema from the block configuration, as the Volto core blocks do. @ericof [#43](https://github.com/collective/collective.casestudy/issues/43)


### Internal

- Upgrade Volto to 19.6.1. @ericof [#43](https://github.com/collective/collective.casestudy/issues/43)


### Documentation

- Document the Case Study and Organization metadata blocks for the `@blocks-schema` endpoint of Volto 19.6.0, so agents and developers can write their data correctly. @ericof [#43](https://github.com/collective/collective.casestudy/issues/43)

## 2.0.0-alpha.4 (2026-10-23)


### Feature

- Show dedicated icons for case studies and organizations in the contents view, the object browser and relation fields, instead of the generic folder and file icons. @ericof [#40](https://github.com/collective/collective.casestudy/issues/40)

## 2.0.0-alpha.3 (2026-10-02)


### Feature

- Translate the frontend to Brazilian Portuguese. @ericof [#38](https://github.com/collective/collective.casestudy/issues/38)

## 2.0.0-alpha.2 (2026-10-02)


### Feature

- Redesign the Case Study metadata block. By default it now spans the full width of its container, opening with the screenshot and laying the other details out as information boxes in centred rows of up to four. A new `Layout` option keeps the previous narrow aside, floated to the right of the text, as `Compact`. The organization and provider information blocks now share the same `InfoBox` base, and every box carries a class named after its content, such as `versions` or `usages`. @ericof [#36](https://github.com/collective/collective.casestudy/issues/36)
- Start a new case study with title, description and metadata blocks, and stop adding initial blocks to organizations, which no longer support blocks. @ericof 


### Internal

- Type check the add-on with `make typecheck`, now also run in CI, and fix the four type errors it reported. Tests and stories are type checked too. @ericof [#35](https://github.com/collective/collective.casestudy/issues/35)
- Update the locale catalogs: add the Case Study metadata block's layout labels and drop the messages it no longer uses. @ericof 

## 2.0.0-alpha.1 (2026-09-16)


### Breaking

- Require `@plone-collective/volto-multiworkflow` 1.0.0-alpha.2. `Organization['workflow_states']` is now the list of `<workflow-id>|<state-id>` values the backend serializes, and `ProviderInfo` reads the verified state from it with the add-on's `getWorkflowStates` and `formatWorkflowState` helpers. @ericof 


### Feature

- Add the `@plone-collective/volto-casestudy` package, a Volto add-on for the Case Study and Provider content types. @ericof [#13](https://github.com/collective/collective.casestudy/issues/13)
- Add the `Organization` view and the `OrganizationMetadata` block, replacing their `Provider` counterparts, and an `OrganizationLink` component that renders a related organization as its logo or its title. The Case Study metadata block uses it to list the organizations and the providers of a case study. @ericof [#15](https://github.com/collective/collective.casestudy/issues/15)
- Add CaseStudyMetadata block and CaseStudy view @fosten [#18](https://github.com/collective/collective.casestudy/issues/18)
- Show the address and the services of a provider on the organization view, and mark a verified provider with a badge. The block appears only for an organization flagged as a provider, the services list is dropped when there are none, and the badge follows the `provider_workflow` state rather than the publication state. @ericof [#24](https://github.com/collective/collective.casestudy/issues/24)
- Redesign the organization and provider pages. Both now open with a shared `OrganizationHeader` — logo, label, title, description and social links — and render their details through information blocks: address and industry for an organization, address, contact and services for a provider. The case studies move to the foot of the page as a full-width band, split into the ones the organization delivered and the ones it is the subject of. The provider page also renders the `text` field as an About section. @ericof [#31](https://github.com/collective/collective.casestudy/issues/31)
- Give the `provider_workflow` states their own colours in the workflow menu and the history. Volto paints each state from `settings.workflowMapping` and falls back to black for an id it does not know, so `created`, `listed`, `verified` and `archived` — and the transitions that lead to them — are registered there. The keys are site-wide, so a state id of another workflow with the same name is coloured too. @ericof [#32](https://github.com/collective/collective.casestudy/issues/32)
- Add `@plonegovbr/volto-social-media` as an add-on dependency. @ericof 
- Add a `ProviderView`, registered as the `providerView` layout, that renders a listed provider's address, services and verified badge next to its logo, social links and case studies. `OrganizationView` no longer shows provider information. The logo and social links are now the reusable `OrganizationLogo` and `OrganizationSocialLinks` components. @ericof 
- Edit the industries, usages, versions and services settings with a term-by-term widget instead of the raw JSON editor. Each row has a token and a title, and rows can be added, removed and reordered. A site that has not run the 2100 upgrade yet still gets an editable panel: the old `token|title` strings are read and converted on save. @ericof 
- Give the Case Study control panel an icon, matching the one the classic interface shows. @ericof 
- Render the case studies through an `organizationFooter` slot rather than calling the component from each view. The add-on registers `CaseStudies` in that slot behind a `hasCaseStudies` predicate, so a project can add components to the foot of an organization page, reorder them, or replace the listing without shadowing either view. The slot is named for the place, not for what currently fills it. @ericof 


### Internal

- Give every component a folder of its own, holding its implementation, styles, tests and stories. The information blocks — `AddressInfo`, `ContactInfo`, `IndustryInfo` and `ServicesInfo` — sit under `InfoBlocks`, `CaseStudyGroup` and `CaseStudyEntry` under `CaseStudies`, and each view under `Views/<Name>`. The repeated block rules moved into SCSS mixins shared by the callers, and the values they hardcoded into custom properties in `theme/root.css`. @ericof 
- Keep the monorepo-relative TypeScript paths in `tsconfig.json` and leave that file out of the published package. An IDE reads no other filename, so the paths have to live there; Volto's add-on registry reads a released add-on's `tsconfig.json` and lets its `paths` override the aliases it already resolved, so shipping them would break module resolution for consuming projects. @ericof 


### Tests

- Add test coverage and Storybook stories for the provider information components: the address block, the services list, the verified badge and the container that composes them, including one story per provider workflow state. @ericof [#24](https://github.com/collective/collective.casestudy/issues/24)
- Add test coverage for the content views, the metadata blocks and their registration, the add-on configuration, and the `useMetadataContent` hook; add Storybook stories for the views and the block edit forms. @ericof 
- Cover `ContactInfo`, `IndustryInfo`, `OrganizationHeader`, `OrganizationInfo` and the case studies slot with tests and stories, and split the configuration tests into one file per module under `config`. @ericof
