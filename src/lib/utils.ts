import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Zapier Design System Utilities
export const zapierVariants = {
  // Button variants
  button: {
    primary: "bg-[#FF4F00] text-[#FFF3E6] hover:bg-[#CC3F00] zap-transition-hover",
    secondary: "bg-transparent text-[#2D2E2E] border border-[#E5E7EB] hover:bg-[#F8F9FA] zap-transition-hover",
    text: "bg-transparent text-[#6366F1] hover:bg-[#F8F9FA] zap-transition-hover",
  },
  
  // Card variants
  card: {
    default: "bg-white border border-[#E5E7EB] rounded-lg p-6 zap-shadow-subtle",
    interactive: "bg-white border border-[#E5E7EB] rounded-lg p-5 zap-shadow-subtle cursor-pointer hover:zap-shadow-medium zap-transition-hover",
    hero: "bg-[#FBFBF8] border-none rounded-xl p-12 zap-shadow-medium",
  },
  
  // Badge variants
  badge: {
    default: "bg-[#F3F4F6] text-[#374151] text-xs font-medium px-2 py-1 rounded-full",
    success: "bg-[#D1FAE5] text-[#065F46] text-xs font-medium px-2 py-1 rounded-full",
    warning: "bg-[#FEF3C7] text-[#92400E] text-xs font-medium px-2 py-1 rounded-full",
    error: "bg-[#FEE2E2] text-[#991B1B] text-xs font-medium px-2 py-1 rounded-full",
  },
  
  // Input variants
  input: {
    default: "bg-white border border-[#D1D5DB] rounded-md px-4 py-3 text-base min-h-[44px] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/10 zap-transition-focus",
  },
}

// Zapier spacing scale
export const zapierSpacing = {
  xs: "4px",
  sm: "8px", 
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
  "3xl": "64px",
}

// Zapier border radius
export const zapierRadius = {
  none: "0px",
  small: "4px",
  medium: "8px",
  large: "12px",
  "extra-large": "16px",
}

// Zapier shadows
export const zapierShadows = {
  none: "none",
  subtle: "0 1px 3px rgba(0, 0, 0, 0.1)",
  medium: "0 4px 6px rgba(0, 0, 0, 0.1)",
  large: "0 10px 25px rgba(0, 0, 0, 0.15)",
}
