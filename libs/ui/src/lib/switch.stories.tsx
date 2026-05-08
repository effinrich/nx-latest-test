import type { Meta, StoryObj } from "@storybook/nextjs"
import { Switch } from "./switch"
import { Label } from "./label"

const meta: Meta<typeof Switch> = {
  title: "Primitives/Switch",
  component: Switch,
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="dark-mode" />
      <Label htmlFor="dark-mode" className="text-sm font-normal text-foreground">
        Dark mode
      </Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Switch disabled />
        <Label className="text-sm font-normal">Disabled (off)</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch disabled defaultChecked />
        <Label className="text-sm font-normal">Disabled (on)</Label>
      </div>
    </div>
  ),
}

export const SettingsRow: Story = {
  render: () => (
    <div className="w-[320px] space-y-4">
      <div className="flex items-center justify-between rounded-xl bg-card p-4">
        <div>
          <p className="text-sm font-medium">Push notifications</p>
          <p className="text-xs text-muted-foreground">Receive daily ritual reminders</p>
        </div>
        <Switch defaultChecked />
      </div>
      <div className="flex items-center justify-between rounded-xl bg-card p-4">
        <div>
          <p className="text-sm font-medium">Sound effects</p>
          <p className="text-xs text-muted-foreground">Play sounds on completion</p>
        </div>
        <Switch />
      </div>
    </div>
  ),
}
