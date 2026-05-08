// biome-ignore assist/source/organizeImports: <explanation>
import type { Meta, StoryObj } from "@storybook/nextjs"
import { AreaChart, BarChart, LineChart } from "./chart"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "./card"

const meta: Meta = {
  title: "Data Display/Chart",
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj

// Sample data
const balanceData = [
  { month: "Jan", balance: 12500 },
  { month: "Feb", balance: 14200 },
  { month: "Mar", balance: 13800 },
  { month: "Apr", balance: 15600 },
  { month: "May", balance: 18200 },
  { month: "Jun", balance: 17400 },
  { month: "Jul", balance: 19800 },
  { month: "Aug", balance: 21500 },
  { month: "Sep", balance: 23100 },
  { month: "Oct", balance: 25400 },
  { month: "Nov", balance: 28200 },
  { month: "Dec", balance: 32000 },
]

const expenseData = [
  { category: "Housing", amount: 2500 },
  { category: "Food", amount: 800 },
  { category: "Transport", amount: 450 },
  { category: "Utilities", amount: 320 },
  { category: "Entertainment", amount: 280 },
  { category: "Healthcare", amount: 150 },
]

const incomeExpenseData = [
  { month: "Jan", income: 8500, expenses: 5200 },
  { month: "Feb", income: 8500, expenses: 4800 },
  { month: "Mar", income: 9200, expenses: 5100 },
  { month: "Apr", income: 8500, expenses: 4900 },
  { month: "May", income: 10500, expenses: 5400 },
  { month: "Jun", income: 8500, expenses: 4700 },
]

const formatCurrency = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

export const AreaChartBalance: Story = {
  render: () => (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>Account Balance</CardTitle>
        <CardDescription>Your balance over the past 12 months</CardDescription>
      </CardHeader>
      <CardContent>
        <AreaChart
          data={balanceData}
          dataKey="balance"
          xAxisKey="month"
          formatter={formatCurrency}
          height={300}
        />
      </CardContent>
    </Card>
  ),
}

export const BarChartExpenses: Story = {
  render: () => (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>Monthly Expenses</CardTitle>
        <CardDescription>Breakdown by category</CardDescription>
      </CardHeader>
      <CardContent>
        <BarChart
          data={expenseData}
          dataKey="amount"
          xAxisKey="category"
          formatter={formatCurrency}
          height={300}
          color="secondary"
        />
      </CardContent>
    </Card>
  ),
}

export const LineChartComparison: Story = {
  render: () => (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle>Income vs Expenses</CardTitle>
        <CardDescription>6-month comparison</CardDescription>
      </CardHeader>
      <CardContent>
        <LineChart
          data={incomeExpenseData}
          dataKey={["income", "expenses"]}
          xAxisKey="month"
          formatter={formatCurrency}
          height={300}
          colors={["primary", "tertiary"]}
        />
      </CardContent>
    </Card>
  ),
}

export const ChartColors: Story = {
  render: () => (
    <div className="space-y-4 max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>Primary</CardTitle>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={balanceData.slice(0, 6)}
            dataKey="balance"
            xAxisKey="month"
            height={150}
            color="primary"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Secondary</CardTitle>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={balanceData.slice(0, 6)}
            dataKey="balance"
            xAxisKey="month"
            height={150}
            color="secondary"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Tertiary (Lime)</CardTitle>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={balanceData.slice(0, 6)}
            dataKey="balance"
            xAxisKey="month"
            height={150}
            color="tertiary"
          />
        </CardContent>
      </Card>
    </div>
  ),
}
