import type { JSONSchema } from '@plone/types';
import { DEFAULT_LAYOUT } from '@plone-collective/casestudy';

/** The settings of the `case_study_metadata` block, in the editor's sidebar. */
export function CaseStudyMetadataSchema(): JSONSchema {
  return {
    title: 'Case Study Settings',
    fieldsets: [
      {
        id: 'default',
        title: 'Settings',
        fields: ['case_study_source', 'layout'],
      },
    ],
    properties: {
      case_study_source: {
        title: 'Source Case Study',
        description: 'Leave empty to pull metadata from the current page.',
        widget: 'object_browser',
        mode: 'link',
        allowExternals: false,
        maximum: 1,
      },
      layout: {
        title: 'Layout',
        choices: [
          ['full', 'Full width'],
          ['compact', 'Compact (floated right)'],
        ],
        default: DEFAULT_LAYOUT,
        noValueOption: false,
      },
    },
    required: [],
  };
}
