import type { Meta, StoryObj } from "@storybook/nextjs"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table"
import { Badge } from "./badge"

const meta: Meta<typeof Table> = {
  title: "Data Display/Table",
  component: Table,
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

const transactions = [
  {
    id: "TXN001",
    description: "Whole Foods Market",
    amount: -127.43,
    date: "May 4, 2025",
    category: "Groceries",
    status: "completed",
  },
  {
    id: "TXN002",
    description: "Direct Deposit - Acme Inc",
    amount: 4250.0,
    date: "May 3, 2025",
    category: "Income",
    status: "completed",
  },
  {
    id: "TXN003",
    description: "Netflix Subscription",
    amount: -15.99,
    date: "May 2, 2025",
    category: "Entertainment",
    status: "completed",
  },
  {
    id: "TXN004",
    description: "Transfer to Savings",
    amount: -500.0,
    date: "May 1, 2025",
    category: "Transfer",
    status: "pending",
  },
  {
    id: "TXN005",
    description: "Coffee Shop",
    amount: -5.75,
    date: "May 1, 2025",
    category: "Food & Drink",
    status: "completed",
  },
]

export const Transactions: Story = {
  render: () => (
    <Table>
      <TableCaption>Recent transactions</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((txn) => (
          <TableRow key={txn.id}>
            <TableCell className="text-muted-foreground">{txn.date}</TableCell>
            <TableCell className="font-medium">{txn.description}</TableCell>
            <TableCell>
              <Badge variant="stone">{txn.category}</Badge>
            </TableCell>
            <TableCell>
              <Badge variant={txn.status === "completed" ? "teal" : "warning"}>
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
  ),
}

const accounts = [
  { name: "Main Checking", number: "••••4829", balance: 12580.42 },
  { name: "Savings", number: "••••7291", balance: 45230.0 },
  { name: "Investment", number: "••••3847", balance: 78420.15 },
]

export const Accounts: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Account</TableHead>
          <TableHead>Number</TableHead>
          <TableHead className="text-right">Balance</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {accounts.map((account) => (
          <TableRow key={account.number}>
            <TableCell className="font-medium">{account.name}</TableCell>
            <TableCell className="text-muted-foreground font-mono">
              {account.number}
            </TableCell>
            <TableCell className="text-right font-mono">
              {account.balance.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
