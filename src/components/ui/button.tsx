import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-zapier-blue",
  {
    variants: {
      variant: {
        primary:
          "bg-zapier-orange text-zapier-orange-light shadow-subtle hover:bg-zapier-orange-dark hover:shadow-medium active:scale-95 zap-transition-fast",
        secondary:
          "bg-transparent text-charcoal border border-border shadow-subtle hover:bg-light-gray hover:shadow-medium active:scale-95 zap-transition-fast",
        text:
          "bg-transparent text-zapier-blue hover:bg-zapier-blue/10 active:scale-95 zap-transition-fast",
        destructive:
          "bg-error-red text-white shadow-subtle hover:bg-error-red/90 active:scale-95 zap-transition-fast",
        outline:
          "border border-border bg-background text-foreground shadow-subtle hover:bg-accent hover:text-accent-foreground zap-transition-fast",
        ghost:
          "hover:bg-accent hover:text-accent-foreground zap-transition-fast",
        link: 
          "text-zapier-blue underline-offset-4 hover:underline zap-transition-fast",
      },
      size: {
        small: "h-8 px-3 py-1.5 text-sm rounded-md",
        default: "h-10 px-4 py-2 text-base rounded-md",
        large: "h-12 px-6 py-3 text-lg rounded-md",
        icon: "h-10 w-10 rounded-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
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
