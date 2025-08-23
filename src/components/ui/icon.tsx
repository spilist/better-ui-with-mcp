import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const iconVariants = cva(
  "inline-flex items-center justify-center",
  {
    variants: {
      size: {
        small: "h-4 w-4",
        medium: "h-5 w-5",
        large: "h-6 w-6",
        "extra-large": "h-8 w-8",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  }
)

export interface IconProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof iconVariants> {
  children: React.ReactNode
}

const Icon = React.forwardRef<HTMLDivElement, IconProps>(
  ({ className, size, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(iconVariants({ size }), className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Icon.displayName = "Icon"

export { Icon, iconVariants }
