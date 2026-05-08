import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Card } from './card'

const meta: Meta<typeof Card> = {
  title: 'Ui/Card',
  component: Card,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Card>

/**
 * Default Card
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
