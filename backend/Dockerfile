# syntax=docker/dockerfile:1
ARG PLONE_VERSION=6.2.1
FROM plone/server-builder:${PLONE_VERSION} AS builder
ARG PLONE_VERSION

WORKDIR /app

# Built from the repository root: `docker build . -f backend/Dockerfile`.
# The demo project goes to `src`, and the add-on to
# `packages/collective-casestudy`, where `../packages` in `mx.ini` finds it.
COPY backend/scripts/ scripts/
COPY backend src
COPY packages/collective-casestudy packages/collective-casestudy

# Install the add-on with Plone's constraints, and pre-compile the mo files.
RUN <<EOT
    set -e
    bin/pip install mxdev uv
    # The production image installs the demo and the add-on without their
    # test extras.
    sed -i 's/-e .\[test\]/./g' src/mx.ini
    sed -i '/^extras = test$/d' src/mx.ini
    cd /app/src
    # Remove a virtual environment that a local build may have left.
    rm -rf .venv
    echo "-c https://dist.plone.org/release/${PLONE_VERSION}/constraints.txt" > requirements.txt
    ../bin/mxdev -c mx.ini
    ../bin/uv pip install -r requirements-mxdev.txt
    ../bin/python /compile_mo.py
EOT

FROM plone/server-prod-config:${PLONE_VERSION}

LABEL maintainer="Érico Andrei <ericof@plone.org>" \
      org.label-schema.name="collective.casestudy-backend" \
      org.label-schema.description="Plone backend with collective.casestudy." \
      org.label-schema.vendor="Érico Andrei"

# Copy /app from builder
COPY --from=builder /app /app

RUN <<EOT
    set -e
    ln -s /data /app/var
EOT
