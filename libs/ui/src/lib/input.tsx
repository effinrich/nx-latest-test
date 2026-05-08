import * as React from "react"
import { cn } from "./utils/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-lg border bg-background px-3.5 font-body text-[15px] text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground transition-all duration-150",
          "focus-visible:outline-none focus-visible:ring-0 focus-visible:border-primary focus-visible:border-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-destructive border-2 focus-visible:border-destructive"
            : "border-border hover:border-muted-foreground/30",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
