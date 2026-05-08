import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import Ui from './ui'

const meta: Meta<typeof Ui> = {
  title: 'Ui/Ui',
  component: Ui,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Ui>

/**
 * Default Ui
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
