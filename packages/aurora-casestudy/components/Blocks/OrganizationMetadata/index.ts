import type { BlockConfigBase, JSONSchema } from '@plone/types';
import OrganizationMetadataView from './OrganizationMetadataView';

/** The settings of the `organization_metadata` block, in the sidebar. */
export function OrganizationMetadataSchema(): JSONSchema {
  return {
    title: 'Organization Settings',
    fieldsets: [
      { id: 'default', title: 'Settings', fields: ['organization_source'] },
    ],
    properties: {
      organization_source: {
        title: 'Source Organization',
        description: 'Leave empty to pull metadata from the current page.',
        widget: 'object_browser',
        mode: 'link',
        allowExternals: false,
        maximum: 1,
      },
    },
    required: [],
  };
}

/** The `organization_metadata` block. */
const OrganizationMetadataBlockInfo = {
  id: 'organization_metadata',
  title: 'Organization Metadata',
  category: 'text',
  view: OrganizationMetadataView,
  blockSchema: OrganizationMetadataSchema,
} satisfies Partial<BlockConfigBase>;

export default OrganizationMetadataBlockInfo;
