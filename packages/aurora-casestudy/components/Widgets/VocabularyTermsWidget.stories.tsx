import type { Meta, StoryObj } from '@storybook/react-vite';
import { createFormStore, FormProvider } from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import { fn } from '../../.storybook/test';
import VocabularyTermsWidget from './VocabularyTermsWidget';

/**
 * A vocabulary of the **Case Study** control panel, such as the industries:
 * a table of terms, each with a token and a title.
 */
const meta = {
  title: 'Widgets/VocabularyTerms',
  component: VocabularyTermsWidget,
  decorators: [
    (Story, { args }) => (
      <FormProvider
        form={createFormStore<Record<string, unknown>>({
          initialValues: { industries: args.value },
          onSubmit: () => {},
        })}
      >
        <WidgetContextProvider mode="edit" path="/">
          <div style={{ width: 640, maxWidth: '100%' }}>
            <Story />
          </div>
        </WidgetContextProvider>
      </FormProvider>
    ),
  ],
  tags: ['autodocs'],
  parameters: {
    a11y: {
      // Two violations of cmsui's own object list, which the widget renders:
      // the contrast of Quanta's "Add" button (3.95:1), and the header of the
      // drag handle column, which has no text. Every other rule applies.
      config: {
        rules: [
          { id: 'color-contrast', enabled: false },
          { id: 'empty-table-header', enabled: false },
        ],
      },
    },
  },
  args: {
    name: 'industries',
    label: 'Industries',
    value: [
      { token: 'gov', title: 'Government' },
      { token: 'ngo', title: 'Non-profit' },
      { token: 'edu', title: 'Education' },
    ],
    onChange: fn(),
  },
} satisfies Meta<typeof VocabularyTermsWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** A record from before version 2100 of the profile: `token|title` strings. */
export const LegacyValues: Story = {
  args: { value: ['gov|Government', 'ngo|Non-profit'] },
};

export const Empty: Story = { args: { value: [] } };
