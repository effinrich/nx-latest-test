import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary — gradient hero CTA with signature glow
        primary: "bg-gradient-to-r from-[#006b5f] to-[#14b8a6] text-white shadow-cta-glow hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]",
        // Secondary — soft stone fill
        secondary: "bg-secondary text-primary hover:bg-secondary/80",
        // Outline — tertiary, quiet
        outline: "border border-border bg-background hover:bg-muted hover:text-foreground",
        // Ghost — inline, link-like
        ghost: "text-primary hover:bg-primary/10",
        // Destructive — danger actions
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // Link — text only
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 rounded-pill px-4 text-[13px]",
        md: "h-11 rounded-pill px-[22px] text-[15px]",
        lg: "h-14 rounded-pill px-7 text-[17px]",
        hero: "h-16 w-full rounded-pill px-8 text-lg",
        icon: "h-10 w-10 rounded-pill",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
