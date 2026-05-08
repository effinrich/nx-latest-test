import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Separator } from './separator'

const meta: Meta<typeof Separator> = {
  title: 'Ui/Separator',
  component: Separator,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Separator>

/**
 * Default Separator
 */
export const Default: Story = {
}

/**
 * Interactive test
 */
export const Interactive: Story = {
  play: async ({ canvasElement }) => {
    // Verify component renders
    await expect(canvasElement.firstElementChild).toBeInTheDocument()
  },
}
