import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-light-gray text-dark-gray hover:bg-light-gray/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-error-red text-white hover:bg-error-red/80",
        outline: "text-foreground",
        success:
          "border-transparent bg-success-green/20 text-success-green hover:bg-success-green/30",
        warning:
          "border-transparent bg-warning-yellow/20 text-warning-yellow hover:bg-warning-yellow/30",
        feature:
          "border-transparent bg-zapier-blue/20 text-zapier-blue hover:bg-zapier-blue/30",
      },
      size: {
        small: "px-2 py-0.5 text-xs",
        default: "px-2.5 py-0.5 text-xs",
        large: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
