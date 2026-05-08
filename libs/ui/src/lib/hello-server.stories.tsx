import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { HelloServer } from './hello-server'

const meta: Meta<typeof HelloServer> = {
  title: 'Ui/HelloServer',
  component: HelloServer,
  tags: [],
}

export default meta

type Story = StoryObj<typeof HelloServer>

/**
 * Default HelloServer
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
