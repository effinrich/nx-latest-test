import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { HelloServerView } from './hello-server-view'

const meta: Meta<typeof HelloServerView> = {
  title: 'Ui/HelloServerView',
  component: HelloServerView,
  tags: [],
}

export default meta

type Story = StoryObj<typeof HelloServerView>

/**
 * Default HelloServerView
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
