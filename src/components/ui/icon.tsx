import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const iconVariants = cva(
  "inline-flex items-center justify-center",
  {
    variants: {
      size: {
        small: "w-4 h-4",
        medium: "w-5 h-5",
        large: "w-6 h-6",
        "extra-large": "w-8 h-8",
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
