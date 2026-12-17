# Case Study: Volto app

The `volto` app of this repository: a Volto project to develop [`@plone-collective/volto-casestudy`](../packages/volto-casestudy/).
It is not published.

`make install` checks out Volto in `core/`, from `mrs.developer.json`, and its pnpm workspace installs the add-on from `../packages/volto-casestudy`.

## Development

From the root of the repository:

```shell
make volto-install
make volto-start
```

Volto runs at `http://localhost:3000`, against the backend at `http://localhost:8080/Plone`.

In this folder, `make lint`, `make format`, `make test`, and `make typecheck` check the add-on, and `make storybook-start` shows its Storybook on port 6006.

## Acceptance tests

The Playwright tests in `acceptance/tests` run against the acceptance server of the demo project in `../backend`.
See [`acceptance/README.md`](./acceptance/README.md).

The container image builds from the root of the repository, so it can copy the add-on next to the app:

```shell
docker build . -f volto/Dockerfile
```
