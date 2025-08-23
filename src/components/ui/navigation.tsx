import * as React from "react"
import { cn } from "@/lib/utils"

export interface NavigationProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

const Navigation = React.forwardRef<HTMLElement, NavigationProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "bg-[#FBFBF8] border-b border-[#E5E7EB] px-10 py-4 h-16 flex items-center justify-between",
          className
        )}
        {...props}
      >
        {children}
      </nav>
    )
  }
)
Navigation.displayName = "Navigation"

const NavigationLogo = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center", className)}
      {...props}
    />
  )
)
NavigationLogo.displayName = "NavigationLogo"

const NavigationPrimary = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center space-x-8", className)}
      {...props}
    />
  )
)
NavigationPrimary.displayName = "NavigationPrimary"

const NavigationSecondary = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center space-x-4", className)}
      {...props}
    />
  )
)
NavigationSecondary.displayName = "NavigationSecondary"

const NavigationItem = React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ className, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "text-[#2D2E2E] hover:text-[#FF4F00] zap-transition text-base font-medium",
        className
      )}
      {...props}
    />
  )
)
NavigationItem.displayName = "NavigationItem"

export { Navigation, NavigationLogo, NavigationPrimary, NavigationSecondary, NavigationItem }
