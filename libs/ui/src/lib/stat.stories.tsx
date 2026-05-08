import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'
import { Stat } from './stat'

const meta: Meta<typeof Stat> = {
  title: 'Ui/Stat',
  component: Stat,
  tags: [],
  argTypes: {
    label: {
        control: "text"
    },
    change: {
        control: "number"
    },
    changeLabel: {
        control: "text"
    }
},
  args: {
    label: "Label",
    change: 0
},
}

export default meta

type Story = StoryObj<typeof Stat>

/**
 * Default Stat
 */
export const Default: Story = {
  args: {
    label: "Label",
    change: 0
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
