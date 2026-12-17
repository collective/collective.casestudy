# syntax=docker/dockerfile:1
# Built from the repository root: `docker build . -f volto/Dockerfile`.
ARG VOLTO_VERSION=latest
FROM plone/frontend-builder:${VOLTO_VERSION} AS builder

# The workspace names the add-ons as `../packages/<name>`, but the builder's
# pnpm installs nothing in projects outside `/app`. They go to
# `/app/packages/<name>` instead, and the workspace and the lockfile are
# rewritten to match.
COPY --chown=node packages/volto-casestudy /app/packages/volto-casestudy
COPY --chown=node packages/casestudy /app/packages/casestudy
COPY --chown=node volto/volto.config.js /app/
COPY --chown=node volto/package.json /app/package.json.temp
COPY --chown=node volto/mrs.developer.json /app/
COPY --chown=node volto/pnpm-workspace.yaml /app/
COPY --chown=node volto/pnpm-lock.yaml /app/pnpm-lock.yaml

RUN --mount=type=cache,id=pnpm,target=/app/.pnpm-store,uid=1000 <<EOT
    set -e
    sed -i 's#\.\./packages/#packages/#' pnpm-workspace.yaml pnpm-lock.yaml
    python3 -c "import json; orig_data = json.load(open('package.json.temp')); orig_deps = orig_data['dependencies']; data = json.load(open('package.json')); data['dependencies'].update(orig_deps); json.dump(data, open('package.json', 'w'), indent=2)"
    rm package.json.temp
    pnpm dlx mrs-developer missdev --no-config --fetch-https
    pnpm install && pnpm build:deps
    pnpm --filter @plone-collective/casestudy build
    pnpm build
    # This is necessary because the build is trying to recreate the node_modules folder
    # by telling it to CI=1 it will just recreate them
    CI=1 pnpm install --prod
EOT

FROM plone/frontend-prod-config:${VOLTO_VERSION}

LABEL maintainer="Érico Andrei <ericof@plone.org>" \
      org.label-schema.name="collective.casestudy-volto" \
      org.label-schema.description="Case Study for Plone: Volto frontend image." \
      org.label-schema.vendor="Érico Andrei"

COPY --from=builder /app/ /app/

RUN <<EOT
    set -e
    CI=1 npm i -g corepack@latest && corepack enable pnpm
    CI=1 corepack prepare pnpm@10.20.0 --activate
EOT
