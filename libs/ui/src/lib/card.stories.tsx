import type { Meta, StoryObj } from "@storybook/nextjs"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./card"
import { Button } from "./button"
import { Badge } from "./badge"

const meta: Meta<typeof Card> = {
  title: "Layout/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "glass", "muted", "hero"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>This week</CardTitle>
        <CardDescription>Your progress at a glance</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">You've shown up for your home five times. Take a moment to notice.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">View details</Button>
      </CardFooter>
    </Card>
  ),
}

export const Glass: Story = {
  render: () => (
    <Card variant="glass" className="w-[350px] p-8">
      <div className="space-y-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-foreground/80">
          Daily<br />focus
        </p>
        <p className="text-[56px] font-heading font-semibold leading-none tracking-tight">
          66%
        </p>
        <div className="h-2.5 w-full rounded-full bg-white/40 overflow-hidden">
          <div className="h-full w-2/3 rounded-full bg-primary" />
        </div>
        <p className="text-right text-sm font-bold">Almost there</p>
      </div>
    </Card>
  ),
}

export const Muted: Story = {
  render: () => (
    <Card variant="muted" className="w-[350px] p-7">
      <div className="space-y-3">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Mindful moment
        </p>
        <p className="text-base italic text-foreground">
          "Notice the way the light hits your clean surfaces."
        </p>
      </div>
    </Card>
  ),
}

export const WithBadge: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Premium Features</CardTitle>
          <Badge variant="gold">Pro</Badge>
        </div>
        <CardDescription>Unlock your full potential</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm">
          <li>✓ Unlimited rooms</li>
          <li>✓ Custom routines</li>
          <li>✓ Family sharing</li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Upgrade Now</Button>
      </CardFooter>
    </Card>
  ),
}

export const AccountCard: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-bold">$</span>
            </div>
            <div>
              <CardTitle className="text-base">Main Checking</CardTitle>
              <CardDescription>••••4829</CardDescription>
            </div>
          </div>
          <Badge variant="teal">Active</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-heading font-semibold tracking-tight">$12,580.42</p>
        <p className="text-sm text-muted-foreground mt-1">Available balance</p>
      </CardContent>
    </Card>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-[720px]">
      <Card className="p-6">
        <p className="font-semibold">Default</p>
        <p className="text-sm text-muted-foreground">Standard white card</p>
      </Card>
      <Card variant="glass" className="p-6">
        <p className="font-semibold">Glass</p>
        <p className="text-sm text-foreground/70">Translucent teal gradient</p>
      </Card>
      <Card variant="muted" className="p-6">
        <p className="font-semibold">Muted</p>
        <p className="text-sm text-muted-foreground">Subtle background</p>
      </Card>
      <Card variant="hero" className="p-6">
        <p className="font-semibold">Hero</p>
        <p className="text-sm text-foreground/70">Feature highlight</p>
      </Card>
    </div>
  ),
}
