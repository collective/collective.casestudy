// Helpers of the add-on's tests. Not published: see `files` in package.json.
import type { ComponentType, ReactElement, ReactNode } from 'react';
import { render } from '@testing-library/react';
import { createRoutesStub, MemoryRouter } from 'react-router';
import config from '@plone/registry';

/** Renders an element inside a router, for the components with links. */
export function renderWithRouter(element: ReactElement) {
  return render(<MemoryRouter>{element}</MemoryRouter>);
}

/** A `Container` in the registry, as `@plone/layout` registers one. */
export function registerContainer() {
  config.registerComponent({
    name: 'Container',
    component: ({ children }: { children?: ReactNode }) => (
      <div className="container">{children}</div>
    ),
  });
}

/**
 * Renders a view or a block as Aurora does: under the `root` route, whose
 * loader gives the page's content.
 */
export function renderInRoot(Component: ComponentType, content: unknown) {
  const Stub = createRoutesStub([
    {
      id: 'root',
      path: '/*',
      Component,
      loader: () => ({ content }),
    },
  ]);
  return render(<Stub initialEntries={['/page']} />);
}
