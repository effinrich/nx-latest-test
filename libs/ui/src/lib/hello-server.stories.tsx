import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, within } from 'storybook/test';
import { HelloServerView } from './hello-server-view';

const meta: Meta<typeof HelloServerView> = {
  component: HelloServerView,
  title: 'Components / HelloServer',
  parameters: {
    docs: {
      description: {
        component:
          'Storybook renders **HelloServerView** (sync). In Next.js `app/`, use async **HelloServer** from `@tidy/ui/server`.',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof HelloServerView>;
type StoryPlayContext = Parameters<NonNullable<Story['play']>>[0];

export const Default: Story = {};

export const RendersCorrectly: Story = {
  play: async ({ canvasElement }: StoryPlayContext) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Hello Server',
    );
  },
};

export const AccessibilityAudit: Story = {
  tags: ['a11y'],
  play: async ({ canvasElement }: StoryPlayContext) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByRole('heading', { level: 1 })).toBeInTheDocument();
  },
};
