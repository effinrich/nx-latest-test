import type { Meta, StoryObj } from "@storybook/nextjs"
import { Stat } from "./stat"
import { Card, CardContent } from "./card"
import { DollarSign, CreditCard, ArrowUpDown, PiggyBank } from "lucide-react"

const meta: Meta<typeof Stat> = {
  title: "Data Display/Stat",
  component: Stat,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: "Total Balance",
    value: "$136,230.57",
    change: 12.5,
    changeLabel: "from last month",
  },
}

export const Large: Story = {
  args: {
    label: "Daily Focus",
    value: "66%",
    size: "lg",
  },
}

export const WithIcon: Story = {
  args: {
    label: "Monthly Income",
    value: "$8,500.00",
    change: 4.2,
    changeLabel: "vs last month",
    icon: <DollarSign className="h-4 w-4" />,
  },
}

export const NegativeChange: Story = {
  args: {
    label: "Expenses",
    value: "$3,241.00",
    change: -8.1,
    changeLabel: "from last month",
    icon: <CreditCard className="h-4 w-4" />,
  },
}

export const NoChange: Story = {
  args: {
    label: "Pending",
    value: "$500.00",
    change: 0,
  },
}

export const DashboardStats: Story = {
  render: () => (
    <div className="grid grid-cols-4 gap-4 max-w-4xl">
      <Card>
        <CardContent className="pt-6">
          <Stat
            label="Total Balance"
            value="$136,230.57"
            change={12.5}
            changeLabel="from last month"
            icon={<DollarSign className="h-4 w-4" />}
          />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <Stat
            label="Monthly Income"
            value="$8,500.00"
            change={4.2}
            icon={<ArrowUpDown className="h-4 w-4" />}
          />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <Stat
            label="Expenses"
            value="$3,241.00"
            change={-8.1}
            icon={<CreditCard className="h-4 w-4" />}
          />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <Stat
            label="Savings"
            value="$45,230.00"
            change={15.3}
            icon={<PiggyBank className="h-4 w-4" />}
          />
        </CardContent>
      </Card>
    </div>
  ),
}

export const HeroStat: Story = {
  render: () => (
    <Card variant="glass" className="w-[350px] p-8">
      <Stat label="Daily Focus" value="66%" size="lg" />
      <div className="h-2.5 w-full rounded-full bg-white/40 overflow-hidden mt-4">
        <div className="h-full w-2/3 rounded-full bg-primary" />
      </div>
      <p className="text-right text-sm font-bold mt-3">Almost there</p>
    </Card>
  ),
}
