import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Input } from './input'

const meta: Meta<typeof Input> = {
  title: 'Ui/Input',
  component: Input,
  tags: [],
  argTypes: {
    error: {
        control: "boolean"
    }
},
  args: {
    error: false
},
}

export default meta

type Story = StoryObj<typeof Input>

/**
 * Default Input
 */
export const Default: Story = {
  args: {
    error: false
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
