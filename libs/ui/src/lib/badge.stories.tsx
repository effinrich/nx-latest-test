import type { Meta, StoryObj } from "@storybook/nextjs"
import { Badge } from "./badge"

const meta: Meta<typeof Badge> = {
  title: "Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["teal", "teal-solid", "lime", "gold", "stone", "success", "warning", "error"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Teal: Story = {
  args: {
    children: "Routine",
    variant: "teal",
  },
}

export const TealSolid: Story = {
  args: {
    children: "Best Value",
    variant: "teal-solid",
  },
}

export const Lime: Story = {
  args: {
    children: "Completed",
    variant: "lime",
  },
}

export const Gold: Story = {
  args: {
    children: "Pro",
    variant: "gold",
  },
}

export const Stone: Story = {
  args: {
    children: "To Do",
    variant: "stone",
  },
}

export const Success: Story = {
  args: {
    children: "Approved",
    variant: "success",
  },
}

export const Warning: Story = {
  args: {
    children: "Awaiting",
    variant: "warning",
  },
}

export const Error: Story = {
  args: {
    children: "Overdue",
    variant: "error",
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="teal">Routine</Badge>
      <Badge variant="teal-solid">Best Value</Badge>
      <Badge variant="lime">Completed</Badge>
      <Badge variant="gold">Pro</Badge>
      <Badge variant="stone">To Do</Badge>
      <Badge variant="success">Approved</Badge>
      <Badge variant="warning">Awaiting</Badge>
      <Badge variant="error">Overdue</Badge>
    </div>
  ),
}
