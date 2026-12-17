import type { ConfigType } from '@plone/registry';
import { CONTENT_ROUTE } from '../helpers/backend';

export default function install(config: ConfigType) {
  config.registerRoute({
    type: 'prefix',
    path: CONTENT_ROUTE.slice(1),
    children: [
      {
        type: 'route',
        path: '*',
        file: '@plone-collective/aurora-casestudy/routes/content.ts',
      },
    ],
  });

  return config;
}
