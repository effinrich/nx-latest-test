import type { Meta, StoryObj } from "@storybook/nextjs"
import { Button } from "./button"
import { Plus, ArrowRight, Trash2 } from "lucide-react"

const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "destructive", "link"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "hero", "icon"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: "Start Task Now",
    variant: "primary",
  },
}

export const Secondary: Story = {
  args: {
    children: "Get Pro",
    variant: "secondary",
  },
}

export const Outline: Story = {
  args: {
    children: "Skip This Time",
    variant: "outline",
  },
}

export const Ghost: Story = {
  args: {
    children: "Restore Purchases",
    variant: "ghost",
  },
}

export const Destructive: Story = {
  args: {
    children: "Delete Account",
    variant: "destructive",
  },
}

export const Link: Story = {
  args: {
    children: "Learn more",
    variant: "link",
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <div className="w-[320px]">
        <Button size="hero">Start Today's Ritual</Button>
      </div>
    </div>
  ),
}

export const WithIcon: Story = {
  render: () => (
    <div className="flex gap-4">
      <Button>
        <Plus /> Add Room
      </Button>
      <Button variant="secondary">
        Continue <ArrowRight />
      </Button>
      <Button variant="destructive" size="icon">
        <Trash2 />
      </Button>
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    children: "Disabled",
    disabled: true,
  },
}
