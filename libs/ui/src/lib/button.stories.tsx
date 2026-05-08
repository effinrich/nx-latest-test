import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from './button'

const meta: Meta<typeof Button> = {
  title: 'Ui/Button',
  component: Button,
  tags: [],
  argTypes: {
    asChild: {
        control: "boolean"
    }
},
  args: {
    asChild: false
},
}

export default meta

type Story = StoryObj<typeof Button>

/**
 * Default Button
 */
export const Default: Story = {
  args: {
    asChild: false
},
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
