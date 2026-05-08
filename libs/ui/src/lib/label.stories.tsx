import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Label } from './label'

const meta: Meta<typeof Label> = {
  title: 'Ui/Label',
  component: Label,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Label>

/**
 * Default Label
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
