"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
  Button,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@tidy/ui"
import { Search, Filter, Download } from "lucide-react"

const transactions = [
  {
    id: "TXN001",
    description: "Whole Foods Market",
    amount: -127.43,
    date: "May 6, 2025",
    category: "Groceries",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN002",
    description: "Direct Deposit - Acme Inc",
    amount: 4250.0,
    date: "May 5, 2025",
    category: "Income",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN003",
    description: "Netflix Subscription",
    amount: -15.99,
    date: "May 4, 2025",
    category: "Entertainment",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN004",
    description: "Transfer to Savings",
    amount: -500.0,
    date: "May 3, 2025",
    category: "Transfer",
    account: "Main Checking",
    status: "pending",
  },
  {
    id: "TXN005",
    description: "Coffee Shop",
    amount: -5.75,
    date: "May 3, 2025",
    category: "Food & Drink",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN006",
    description: "Amazon.com",
    amount: -89.99,
    date: "May 2, 2025",
    category: "Shopping",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN007",
    description: "Interest Payment",
    amount: 12.45,
    date: "May 1, 2025",
    category: "Income",
    account: "Savings",
    status: "completed",
  },
  {
    id: "TXN008",
    description: "Uber",
    amount: -24.5,
    date: "May 1, 2025",
    category: "Transportation",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN009",
    description: "Gym Membership",
    amount: -49.99,
    date: "Apr 30, 2025",
    category: "Health",
    account: "Main Checking",
    status: "completed",
  },
  {
    id: "TXN010",
    description: "Rent Payment",
    amount: -2500.0,
    date: "Apr 30, 2025",
    category: "Housing",
    account: "Main Checking",
    status: "completed",
  },
]

export default function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredTransactions = transactions.filter((txn) => {
    const matchesSearch = txn.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    if (activeTab === "all") return matchesSearch
    if (activeTab === "income") return matchesSearch && txn.amount > 0
    if (activeTab === "expenses") return matchesSearch && txn.amount < 0
    if (activeTab === "pending") return matchesSearch && txn.status === "pending"
    return matchesSearch
  })

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Transactions
          </h1>
          <p className="text-muted-foreground">
            View and manage your financial activity
          </p>
        </div>
        <Button variant="secondary">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="income">Income</TabsTrigger>
                <TabsTrigger value="expenses">Expenses</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search transactions..."
                  className="pl-9 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>
            {filteredTransactions.length} transactions found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((txn) => (
                <TableRow key={txn.id}>
                  <TableCell className="text-muted-foreground">
                    {txn.date}
                  </TableCell>
                  <TableCell className="font-medium">
                    {txn.description}
                  </TableCell>
                  <TableCell>
                    <Badge variant="stone">{txn.category}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {txn.account}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={txn.status === "completed" ? "teal" : "warning"}
                    >
                      {txn.status}
                    </Badge>
                  </TableCell>
                  <TableCell
                    className={`text-right font-mono ${
                      txn.amount > 0 ? "text-tidy-success" : ""
                    }`}
                  >
                    {txn.amount > 0 ? "+" : ""}
                    {txn.amount.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
