import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Chart } from './chart'

const meta: Meta<typeof Chart> = {
  title: 'Ui/Chart',
  component: Chart,
  tags: [],
}

export default meta

type Story = StoryObj<typeof Chart>

/**
 * Default Chart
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
