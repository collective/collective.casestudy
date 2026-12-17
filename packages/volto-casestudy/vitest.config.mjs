import { defineConfig } from 'vitest/config';
import voltoVitestConfig from '@plone/volto/vitest.config.mjs';
import path from 'path';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const packageDir = path.dirname(fileURLToPath(import.meta.url));

/** Resolve an add-on's `src`, the way Volto's `AddonRegistry` aliases it. */
function addonSrc(name) {
  return path.join(
    path.dirname(require.resolve(`${name}/package.json`)),
    'src',
  );
}

const addonAlias = {
  '@plone-collective/volto-casestudy': path.resolve(packageDir, 'src'),
  '@plone/volto': path.resolve(
    packageDir,
    '../../volto/core/packages/volto/src',
  ),
  // Volto maps every add-on's package name onto its `src/` at build time.
  // vitest has no registry, so any add-on we import from needs the mapping
  // repeated here or the deep import resolves against the package root.
  '@plonegovbr/volto-social-media': addonSrc('@plonegovbr/volto-social-media'),
  '@plone-collective/volto-multiworkflow': addonSrc(
    '@plone-collective/volto-multiworkflow',
  ),
};

// This package lives in `packages/`, outside the Volto app in `volto/`, so Vite
// finds no workspace above it and serves only this package's files. Allow the
// whole repository: the Volto app (Volto in `volto/core`, `node_modules`) and
// the other packages.
const server = {
  fs: {
    allow: [path.resolve(packageDir, '../..')],
  },
};

/**
 * Runs after Volto's own setup files, whose widget mock omits
 * `widgets.views` -- see the file itself for why an add-on needs it back.
 */
const setupWidgets = path.resolve(packageDir, 'test-setup-widgets.js');

// `test.projects` each carry their own `resolve`, and a project's aliases win
// over the top-level ones — so the addon alias has to be merged into every
// project, not just the root config. `setupFiles` is per-project too, and
// ours has to come last, so it patches Volto's mock instead of preceding it.
const projects = (voltoVitestConfig.test?.projects ?? []).map((project) => ({
  ...project,
  server,
  test: {
    ...project.test,
    setupFiles: [...(project.test?.setupFiles ?? []), setupWidgets],
  },
  resolve: {
    ...project.resolve,
    alias: {
      ...(project.resolve?.alias ?? {}),
      ...addonAlias,
    },
  },
}));

export default defineConfig({
  ...voltoVitestConfig,
  server,
  resolve: {
    alias: {
      ...(voltoVitestConfig.resolve?.alias ?? {}),
      ...addonAlias,
    },
  },
  test: {
    ...voltoVitestConfig.test,
    projects,
  },
});
