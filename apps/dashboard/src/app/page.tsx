
"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Stat,
  Badge,
  AreaChart,
} from "@tidy/ui"
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

// Sample data
const balanceData = [
  { month: "Jan", balance: 125000 },
  { month: "Feb", balance: 128000 },
  { month: "Mar", balance: 124000 },
  { month: "Apr", balance: 132000 },
  { month: "May", balance: 136230 },
]

const recentTransactions = [
  {
    id: 1,
    description: "Whole Foods Market",
    amount: -127.43,
    date: "Today",
    category: "Groceries",
    type: "expense",
  },
  {
    id: 2,
    description: "Direct Deposit - Acme Inc",
    amount: 4250.0,
    date: "Yesterday",
    category: "Income",
    type: "income",
  },
  {
    id: 3,
    description: "Netflix Subscription",
    amount: -15.99,
    date: "May 4",
    category: "Entertainment",
    type: "expense",
  },
  {
    id: 4,
    description: "Transfer to Savings",
    amount: -500.0,
    date: "May 3",
    category: "Transfer",
    type: "transfer",
  },
  {
    id: 5,
    description: "Coffee Shop",
    amount: -5.75,
    date: "May 3",
    category: "Food & Drink",
    type: "expense",
  },
]

const formatCurrency = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  })

export default function OverviewPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Tuesday · May 6, 2025
        </p>
        <h1 className="font-heading text-3xl font-medium tracking-tight mt-1">
          Good morning, Sam.
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's your financial overview.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
              icon={<TrendingUp className="h-4 w-4" />}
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

      {/* Charts & Transactions */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Balance Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Account Balance</CardTitle>
            <CardDescription>Your balance over the past 5 months</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={balanceData}
              dataKey="balance"
              xAxisKey="month"
              formatter={formatCurrency}
              height={280}
            />
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((txn) => (
                <div key={txn.id} className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      txn.type === "income"
                        ? "bg-tidy-success/10 text-tidy-success"
                        : txn.type === "transfer"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {txn.type === "income" ? (
                      <ArrowDownRight className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {txn.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{txn.date}</p>
                  </div>
                  <p
                    className={`text-sm font-mono font-medium ${
                      txn.amount > 0 ? "text-tidy-success" : ""
                    }`}
                  >
                    {txn.amount > 0 ? "+" : ""}
                    {txn.amount.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card variant="glass" className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
              Savings Goal
            </p>
            <p className="font-heading text-2xl font-semibold mt-1">
              Emergency Fund
            </p>
            <p className="text-sm opacity-80 mt-1">
              $45,230 of $50,000 saved
            </p>
          </div>
          <div className="text-right">
            <p className="font-heading text-4xl font-semibold">90%</p>
            <Badge variant="lime" className="mt-2">On Track</Badge>
          </div>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/40 overflow-hidden mt-4">
          <div className="h-full w-[90%] rounded-full bg-primary" />
        </div>
      </Card>
    </div>
  )
}
