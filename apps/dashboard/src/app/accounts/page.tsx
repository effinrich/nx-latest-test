import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Badge,
  Button,
  Separator,
} from "@tidy/ui"
import {
  Wallet,
  PiggyBank,
  TrendingUp,
  CreditCard,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

const accounts = [
  {
    id: 1,
    name: "Main Checking",
    number: "••••4829",
    type: "checking",
    balance: 12580.42,
    available: 12080.42,
    change: 8.2,
    icon: Wallet,
    color: "bg-primary",
  },
  {
    id: 2,
    name: "Emergency Savings",
    number: "••••7291",
    type: "savings",
    balance: 45230.0,
    available: 45230.0,
    change: 15.3,
    icon: PiggyBank,
    color: "bg-tidy-success",
  },
  {
    id: 3,
    name: "Investment Account",
    number: "••••3847",
    type: "investment",
    balance: 78420.15,
    available: 78420.15,
    change: 22.1,
    icon: TrendingUp,
    color: "bg-[#0ea5e9]",
  },
]

const cards = [
  {
    id: 1,
    name: "Visa Platinum",
    number: "••••5678",
    type: "credit",
    limit: 15000,
    balance: 2340.5,
    dueDate: "May 15, 2025",
    minPayment: 75.0,
  },
]

const recentActivity = [
  {
    id: 1,
    account: "Main Checking",
    type: "deposit",
    amount: 4250.0,
    description: "Direct Deposit",
    date: "May 5",
  },
  {
    id: 2,
    account: "Savings",
    type: "deposit",
    amount: 500.0,
    description: "Transfer from Checking",
    date: "May 3",
  },
  {
    id: 3,
    account: "Main Checking",
    type: "withdrawal",
    amount: -127.43,
    description: "Whole Foods",
    date: "May 6",
  },
]

export default function AccountsPage() {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0)

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Accounts
          </h1>
          <p className="text-muted-foreground">
            Manage your bank accounts and cards
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Link Account
        </Button>
      </div>

      {/* Total Balance Card */}
      <Card variant="glass" className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">
              Total Net Worth
            </p>
            <p className="font-heading text-4xl font-semibold mt-2">
              {totalBalance.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </p>
            <p className="text-sm opacity-80 mt-1">
              Across {accounts.length} accounts
            </p>
          </div>
          <Badge variant="lime">+12.5% this month</Badge>
        </div>
      </Card>

      {/* Accounts Grid */}
      <div>
        <h2 className="font-heading text-lg font-semibold mb-4">Bank Accounts</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <Card key={account.id} className="hover:shadow-soft-md transition-shadow cursor-pointer">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${account.color} text-white`}
                    >
                      <account.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{account.name}</CardTitle>
                      <CardDescription className="font-mono">
                        {account.number}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant="teal">{account.type}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mt-4">
                  <p className="text-2xl font-heading font-semibold">
                    {account.balance.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground">
                      Available:
                    </span>
                    <span className="text-sm">
                      {account.available.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-tidy-success">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      +{account.change}% this month
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Credit Cards */}
      <div>
        <h2 className="font-heading text-lg font-semibold mb-4">Credit Cards</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {cards.map((card) => (
            <Card key={card.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{card.name}</CardTitle>
                      <CardDescription className="font-mono">
                        {card.number}
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mt-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Current Balance
                    </span>
                    <span className="font-semibold">
                      {card.balance.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(card.balance / card.limit) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {Math.round((card.balance / card.limit) * 100)}% of{" "}
                      {card.limit.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Due Date</span>
                    <span>{card.dueDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Min Payment</span>
                    <span className="font-medium">
                      {card.minPayment.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Account Activity</CardTitle>
          <CardDescription>
            Latest deposits and withdrawals across all accounts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    activity.type === "deposit"
                      ? "bg-tidy-success/10 text-tidy-success"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {activity.type === "deposit" ? (
                    <ArrowDownRight className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.account} · {activity.date}
                  </p>
                </div>
                <p
                  className={`text-sm font-mono font-medium ${
                    activity.amount > 0 ? "text-tidy-success" : ""
                  }`}
                >
                  {activity.amount > 0 ? "+" : ""}
                  {activity.amount.toLocaleString("en-US", {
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
  )
}
