"use client"

import type * as React from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  Bar,
  BarChart as RechartsBarChart,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts'
import { cn } from './utils/utils'

// Chart colors from Tidy design system
const CHART_COLORS = {
  primary: 'hsl(var(--chart-1))',
  secondary: 'hsl(var(--chart-2))',
  tertiary: 'hsl(var(--chart-3))',
  quaternary: 'hsl(var(--chart-4))',
  quinary: 'hsl(var(--chart-5))'
}

interface ChartTooltipProps {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
  label?: string
  formatter?: (value: number) => string
}

function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps) {
  if (!active || !payload) return null

  return (
    <div className="rounded-lg border border-border bg-card p-3 shadow-soft-md">
      <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
      {payload.map((item, index) => (
        <p key={index} className="text-sm font-semibold" style={{ color: item.color }}>
          {formatter ? formatter(item.value) : item.value}
        </p>
      ))}
    </div>
  )
}

interface ChartContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  height?: number
}

function ChartContainer({ children, height = 350, className, ...props }: ChartContainerProps) {
  return (
    <div className={cn('w-full', className)} {...props}>
      <ResponsiveContainer width="100%" height={height}>
        {children}
      </ResponsiveContainer>
    </div>
  )
}

// Area Chart
interface AreaChartProps {
  data: Array<Record<string, unknown>>
  dataKey: string
  xAxisKey: string
  height?: number
  color?: keyof typeof CHART_COLORS
  showGrid?: boolean
  formatter?: (value: number) => string
  className?: string
}

function AreaChart({
  data,
  dataKey,
  xAxisKey,
  height = 350,
  color = 'primary',
  showGrid = true,
  formatter,
  className
}: AreaChartProps) {
  const chartColor = CHART_COLORS[color]

  return (
    <ChartContainer height={height} className={className}>
      <RechartsAreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />}
        <XAxis
          dataKey={xAxisKey}
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={formatter}
        />
        <Tooltip content={<ChartTooltip formatter={formatter} />} />
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
            <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey={dataKey} stroke={chartColor} strokeWidth={2} fill={`url(#gradient-${color})`} />
      </RechartsAreaChart>
    </ChartContainer>
  )
}

// Bar Chart
interface BarChartProps {
  data: Array<Record<string, unknown>>
  dataKey: string
  xAxisKey: string
  height?: number
  color?: keyof typeof CHART_COLORS
  showGrid?: boolean
  formatter?: (value: number) => string
  className?: string
}

function BarChart({
  data,
  dataKey,
  xAxisKey,
  height = 350,
  color = 'primary',
  showGrid = true,
  formatter,
  className
}: BarChartProps) {
  const chartColor = CHART_COLORS[color]

  return (
    <ChartContainer height={height} className={className}>
      <RechartsBarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />}
        <XAxis
          dataKey={xAxisKey}
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={formatter}
        />
        <Tooltip content={<ChartTooltip formatter={formatter} />} />
        <Bar dataKey={dataKey} fill={chartColor} radius={[4, 4, 0, 0]} />
      </RechartsBarChart>
    </ChartContainer>
  )
}

// Line Chart
interface LineChartProps {
  data: Array<Record<string, unknown>>
  dataKey: string | string[]
  xAxisKey: string
  height?: number
  colors?: Array<keyof typeof CHART_COLORS>
  showGrid?: boolean
  formatter?: (value: number) => string
  className?: string
}

function LineChart({
  data,
  dataKey,
  xAxisKey,
  height = 350,
  colors = ['primary', 'secondary'],
  showGrid = true,
  formatter,
  className
}: LineChartProps) {
  const dataKeys = Array.isArray(dataKey) ? dataKey : [dataKey]

  return (
    <ChartContainer height={height} className={className}>
      <RechartsLineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />}
        <XAxis
          dataKey={xAxisKey}
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={formatter}
        />
        <Tooltip content={<ChartTooltip formatter={formatter} />} />
        {dataKeys.map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={CHART_COLORS[colors[index % colors.length]]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </RechartsLineChart>
    </ChartContainer>
  )
}

const demoChartData = [
  { label: 'A', value: 24 },
  { label: 'B', value: 18 },
  { label: 'C', value: 32 },
  { label: 'D', value: 29 }
]

function Chart() {
  return (
    <AreaChart
      data={demoChartData}
      dataKey="value"
      xAxisKey="label"
      height={240}
      color="primary"
      showGrid
    />
  )
}

export { AreaChart, BarChart, LineChart, Chart, ChartContainer, ChartTooltip, CHART_COLORS }