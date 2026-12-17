# Playwright acceptance tests

End-to-end acceptance tests driven by [Playwright](https://playwright.dev/),
running against the acceptance server of the demo project, started
from `../backend` (with `RobotRemote` enabled, so the backend can be reset
between tests) and a running Volto frontend.

They live in `tests/` and are configured through
`../playwright.config.ts`.

## Layout

- `tests/reset-fixture.ts` — `setup`/`teardown` helpers that call `RobotRemote`
  to reset the backend ZODB to the baseline of
  `demo.testing.ACCEPTANCE_TESTING`: a Volto site with the
  add-on installed.
- `tests/test.ts` — the extended `test`/`expect`. Provides an auto `resetBackend`
  fixture that tears down and sets up the backend around every test.
- `tests/login.ts` — `login(page)`, authenticates via `@login` and sets the
  `auth_token` cookie.
- `tests/content.ts` — `createContent(...)`, creates content through the REST
  API.
- `tests/casestudy.ts` — `createCaseStudy(...)`, creates a case study with the
  blocks its add form starts with.
- `tests/*.test.ts` — the tests themselves.

## Configuration

The helpers read the following environment variables (with sensible defaults for
the acceptance backend):

- `BACKEND_HOST` (default `127.0.0.1`)
- `SITE_ID` (default `plone`)
- `API_PATH` (default `http://${BACKEND_HOST}:55001/${SITE_ID}`)
- `FRONTEND_URL` (default `http://localhost:3000`)

## Running locally

Run these in the `volto/` folder. The first time, install the browser used by Playwright:

```shell
make install-acceptance
```

Start the servers, each in its own terminal session:

```shell
make acceptance-frontend-dev-start
```

```shell
make acceptance-backend-start
```

Then open the interactive runner:

```shell
make acceptance-test
```

Or run the suite headless:

```shell
make ci-acceptance-test
```
