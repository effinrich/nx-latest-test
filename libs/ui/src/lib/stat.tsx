import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const statVariants = cva("", {
  variants: {
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: {
    size: "md",
  },
})

export interface StatProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statVariants> {
  label: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
}

const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ className, label, value, change, changeLabel, icon, size, ...props }, ref) => {
    const isPositive = change && change > 0
    const isNegative = change && change < 0
    const isNeutral = change === 0

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        <div className="flex items-center gap-2">
          {icon && (
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              {icon}
            </div>
          )}
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            {label}
          </p>
        </div>
        <p
          className={cn(
            "font-heading font-semibold tracking-tight",
            size === "sm" && "text-2xl",
            size === "md" && "text-4xl",
            size === "lg" && "text-[56px] leading-none"
          )}
        >
          {value}
        </p>
        {change !== undefined && (
          <div className="flex items-center gap-1.5">
            {isPositive && (
              <TrendingUp className="h-4 w-4 text-tidy-success" />
            )}
            {isNegative && (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            {isNeutral && <Minus className="h-4 w-4 text-muted-foreground" />}
            <span
              className={cn(
                "text-sm font-medium",
                isPositive && "text-tidy-success",
                isNegative && "text-destructive",
                isNeutral && "text-muted-foreground"
              )}
            >
              {isPositive && "+"}
              {change}%
            </span>
            {changeLabel && (
              <span className="text-sm text-muted-foreground">
                {changeLabel}
              </span>
            )}
          </div>
        )}
      </div>
    )
  }
)
Stat.displayName = "Stat"

export { Stat, statVariants }
