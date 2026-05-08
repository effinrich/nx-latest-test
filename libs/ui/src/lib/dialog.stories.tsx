import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Dialog } from './dialog'

const meta: Meta<typeof Dialog> = {
  title: 'Ui/Dialog',
  component: Dialog,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Dialog>

/**
 * Default Dialog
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
