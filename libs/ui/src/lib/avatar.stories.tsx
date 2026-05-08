import type { Meta, StoryObj } from '@storybook/react'
import { expect } from 'storybook/test'
import { Avatar } from './avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Ui/Avatar',
  component: Avatar,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Avatar>

/**
 * Default Avatar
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
