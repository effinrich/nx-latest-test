import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Stat,
  AreaChart,
  BarChart,
  LineChart,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@tidy/ui"
import { TrendingUp, TrendingDown, Target, Percent } from "lucide-react"

// Sample data
const monthlySpending = [
  { month: "Jan", amount: 4200 },
  { month: "Feb", amount: 3800 },
  { month: "Mar", amount: 4500 },
  { month: "Apr", amount: 3900 },
  { month: "May", amount: 3241 },
]

const categoryBreakdown = [
  { category: "Housing", amount: 2500 },
  { category: "Food", amount: 800 },
  { category: "Transport", amount: 450 },
  { category: "Utilities", amount: 320 },
  { category: "Entertainment", amount: 280 },
  { category: "Healthcare", amount: 150 },
]

const incomeVsExpenses = [
  { month: "Jan", income: 8500, expenses: 4200 },
  { month: "Feb", income: 8500, expenses: 3800 },
  { month: "Mar", income: 9200, expenses: 4500 },
  { month: "Apr", income: 8500, expenses: 3900 },
  { month: "May", income: 10500, expenses: 3241 },
]

const savingsRate = [
  { month: "Jan", rate: 51 },
  { month: "Feb", rate: 55 },
  { month: "Mar", rate: 51 },
  { month: "Apr", rate: 54 },
  { month: "May", rate: 69 },
]

const formatCurrency = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  })

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Analytics
        </h1>
        <p className="text-muted-foreground">
          Track your spending patterns and financial health
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <Stat
              label="Avg Monthly Spending"
              value="$3,928"
              change={-8.1}
              changeLabel="vs last period"
              icon={<TrendingDown className="h-4 w-4" />}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Stat
              label="Savings Rate"
              value="69%"
              change={15}
              changeLabel="vs last month"
              icon={<Percent className="h-4 w-4" />}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Stat
              label="Net Income"
              value="$7,259"
              change={22.4}
              icon={<TrendingUp className="h-4 w-4" />}
            />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Stat
              label="Goal Progress"
              value="90%"
              change={5}
              changeLabel="this month"
              icon={<Target className="h-4 w-4" />}
            />
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="spending">Spending</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
          <TabsTrigger value="savings">Savings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Income vs Expenses</CardTitle>
                <CardDescription>
                  Monthly comparison of income and spending
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LineChart
                  data={incomeVsExpenses}
                  dataKey={["income", "expenses"]}
                  xAxisKey="month"
                  formatter={formatCurrency}
                  height={300}
                  colors={["primary", "tertiary"]}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>
                  Where your money goes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BarChart
                  data={categoryBreakdown}
                  dataKey="amount"
                  xAxisKey="category"
                  formatter={formatCurrency}
                  height={300}
                  color="secondary"
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="spending">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Spending Trend</CardTitle>
              <CardDescription>
                Your spending over the past 5 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AreaChart
                data={monthlySpending}
                dataKey="amount"
                xAxisKey="month"
                formatter={formatCurrency}
                height={350}
                color="secondary"
              />
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Top Spending Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categoryBreakdown.map((item, index) => (
                    <div key={item.category} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>{item.category}</span>
                        <span className="font-medium">
                          {formatCurrency(item.amount)}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{
                            width: `${(item.amount / categoryBreakdown[0].amount) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Spending Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-tidy-success/10 border border-tidy-success/20">
                    <p className="text-sm font-medium text-tidy-success">
                      Great job!
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      You spent 8.1% less this month compared to your average.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm font-medium">
                      Top category: Housing
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Housing accounts for 55% of your monthly expenses.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted">
                    <p className="text-sm font-medium">
                      Biggest change: Entertainment
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Down 15% from last month. Keep it up!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="income">
          <Card>
            <CardHeader>
              <CardTitle>Income Sources</CardTitle>
              <CardDescription>
                Your monthly income breakdown
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <Card variant="muted" className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Primary Income
                    </p>
                    <p className="font-heading text-2xl font-semibold mt-2">
                      $8,500
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Salary · Acme Inc
                    </p>
                  </Card>
                  <Card variant="muted" className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Side Income
                    </p>
                    <p className="font-heading text-2xl font-semibold mt-2">
                      $2,000
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Freelance projects
                    </p>
                  </Card>
                  <Card variant="muted" className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      Passive Income
                    </p>
                    <p className="font-heading text-2xl font-semibold mt-2">
                      $245
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Interest & dividends
                    </p>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="savings">
          <Card>
            <CardHeader>
              <CardTitle>Savings Rate Trend</CardTitle>
              <CardDescription>
                Percentage of income saved each month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AreaChart
                data={savingsRate}
                dataKey="rate"
                xAxisKey="month"
                formatter={(v) => `${v}%`}
                height={300}
                color="tertiary"
              />
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mt-4">
            <Card variant="glass" className="p-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                  Current Savings Rate
                </p>
                <p className="font-heading text-5xl font-semibold mt-2">69%</p>
                <p className="text-sm opacity-80 mt-2">
                  You're saving $7,259 this month
                </p>
              </div>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Savings Goals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Emergency Fund</span>
                      <span className="font-medium">90%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[90%] bg-tidy-success rounded-full" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      $45,230 of $50,000
                    </p>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Vacation Fund</span>
                      <span className="font-medium">45%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[45%] bg-primary rounded-full" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      $2,250 of $5,000
                    </p>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>New Car</span>
                      <span className="font-medium">15%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className="h-full w-[15%] bg-primary rounded-full" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      $4,500 of $30,000
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
