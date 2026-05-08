import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 font-body font-bold text-[11px] uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        // Teal variations
        teal: "bg-[rgba(0,107,95,0.15)] text-[#00423b] dark:bg-[rgba(90,218,206,0.15)] dark:text-[#5adace]",
        "teal-solid": "bg-primary text-primary-foreground",
        // Lime — active nav / completed
        lime: "bg-[rgba(172,248,71,0.3)] text-[#457000] dark:text-[#acf847]",
        // Gold — pro / celebrations
        gold: "bg-[rgba(233,195,73,0.2)] text-[#7a5a00] dark:text-[#e9c349]",
        // Stone — neutral / to-do
        stone: "bg-muted text-muted-foreground",
        // Semantic
        success: "bg-[#dcfce7] text-[#15803d] dark:bg-[rgba(34,197,94,0.15)] dark:text-[#4ade80]",
        warning: "bg-[#ffedd5] text-[#9a3412] dark:bg-[rgba(249,115,22,0.15)] dark:text-[#fb923c]",
        error: "bg-[#fee2e2] text-[#991b1b] dark:bg-[rgba(220,38,38,0.15)] dark:text-[#f87171]",
      },
    },
    defaultVariants: {
      variant: "stone",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
