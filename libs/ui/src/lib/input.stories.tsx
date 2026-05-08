import type { Meta, StoryObj } from "@storybook/nextjs"
import { Input } from "./input"
import { Label } from "./label"

const meta: Meta<typeof Input> = {
  title: "Primitives/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    error: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: "Enter your email...",
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-[320px]">
      <Label htmlFor="household">Household name</Label>
      <Input id="household" defaultValue="The Tillman Home" />
      <p className="text-xs text-muted-foreground">
        This is your sanctuary — where calm begins.
      </p>
    </div>
  ),
}

export const Focused: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-[320px]">
      <Label htmlFor="room">Room name</Label>
      <Input id="room" defaultValue="Kitchen" autoFocus />
      <p className="text-xs text-muted-foreground">
        2px brand border on focus.
      </p>
    </div>
  ),
}

export const Error: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-[320px]">
      <Label htmlFor="email">Email</Label>
      <Input id="email" error defaultValue="you@" />
      <p className="text-xs text-destructive">
        Please enter a valid email.
      </p>
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: "Disabled input",
  },
}

export const WithPlaceholder: Story = {
  args: {
    placeholder: "Search rituals...",
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-[320px]">
      <div className="flex flex-col gap-1.5">
        <Label>Default</Label>
        <Input placeholder="Default state" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>With value</Label>
        <Input defaultValue="The Tillman Home" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Error</Label>
        <Input error defaultValue="Invalid input" />
        <p className="text-xs text-destructive">This field has an error</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label>Disabled</Label>
        <Input disabled defaultValue="Cannot edit" />
      </div>
    </div>
  ),
}
