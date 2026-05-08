import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Switch } from './switch'

const meta: Meta<typeof Switch> = {
  title: 'Ui/Switch',
  component: Switch,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Switch>

/**
 * Default Switch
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
