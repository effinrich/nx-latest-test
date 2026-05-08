import type { Meta, StoryObj } from '@storybook/react'
import { expect } from 'storybook/test'
import { Badge } from './badge'

const meta: Meta<typeof Badge> = {
  title: 'Ui/Badge',
  component: Badge,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Badge>

/**
 * Default Badge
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
