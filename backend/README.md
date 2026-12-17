# Case Study: demo project

The `backend` app of this repository: `demo`, a Plone project to develop and try [`collective.casestudy`](../packages/collective-casestudy/).
It is not published.

`demo` installs the add-on from `../packages/collective-casestudy`, through `mx.ini`.
Its profile, `demo:default`, installs `collective.casestudy:default`.

`make create-site` creates the Plone site `Plone`, a Volto site with the demo profile and the example content of the add-on, for the Volto app in `../volto`.
Set `DELETE_EXISTING=1` to recreate it, and `EXAMPLE_CONTENT=0` to leave the example content out.

## Development

From the root of the repository:

```shell
make backend-install
make backend-create-site
make backend-start
```

The virtual environment is in `.venv`, at the root of the repository.
The documentation in `../docs` builds with it too.

`make test` runs the tests of the add-on, in `../packages/collective-casestudy/tests`, and those of the demo project, in `tests`.
`make test-coverage` runs the add-on's with coverage.
`make lint` and `make format` check both.

`make update-example-content` exports the content of the site `Plone` as the example content of the add-on.

`make acceptance-backend-start` starts the backend of the acceptance tests of the Volto app on port 55001, with the layer `demo.testing.ACCEPTANCE_TESTING`: a Volto site with the add-on installed.
`ACCEPTANCE_PORT` and `ACCEPTANCE_LISTENER_PORT` move it to other ports.

The container images build from the root of the repository, so they can copy the add-on next to the demo project:

```shell
docker build . -f backend/Dockerfile
```
