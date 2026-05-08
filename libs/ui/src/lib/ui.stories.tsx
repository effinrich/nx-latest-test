import type { Meta, StoryObj } from '@storybook/nextjs';
import { expect, within } from 'storybook/test';
import { Ui } from './ui';

const meta: Meta<typeof Ui> = {
  component: Ui,
  title: 'Components / Ui'
};

export default meta;

type Story = StoryObj<typeof Ui>;
type StoryPlayContext = Parameters<NonNullable<Story['play']>>[0];

export const Default: Story = {
};


export const RendersCorrectly: Story = {
  play: async ({ canvasElement }: StoryPlayContext) => {
    const canvas = within(canvasElement);

    // Verify the component renders without crashing
    await expect(canvas.getByRole('generic')).toBeInTheDocument();
  },
};

export const AccessibilityAudit: Story = {
  tags: ['a11y'],
  play: async ({ canvasElement }: StoryPlayContext) => {
    const canvas = within(canvasElement);

    // Verify component is rendered and visible
    await expect(canvas.getByRole('generic')).toBeInTheDocument();

    // Verify no implicit ARIA role violations
    // The @storybook/addon-a11y will run axe-core checks on this story
    // Configure rules in .storybook/preview.tsx via the a11y addon parameter
  },
};
