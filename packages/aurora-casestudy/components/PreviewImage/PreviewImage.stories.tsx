import type { Meta, StoryObj } from '@storybook/react-vite';
import { SCREENSHOT } from '../../.storybook/fixtures';
import PreviewImage from './PreviewImage';

/** The image of a `preview_image_link` relation: the screenshot of a case study. */
const meta = {
  title: 'Components/PreviewImage',
  component: PreviewImage,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 600 }}>
        <Story />
      </div>
    ),
  ],
  args: { link: SCREENSHOT, caption: 'The home page of plone.org' },
} satisfies Meta<typeof PreviewImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Without an image, nothing. */
export const WithoutImage: Story = { args: { link: null } };
