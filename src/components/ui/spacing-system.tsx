import * as React from "react"
import { Card } from "./card"

export function SpacingSystem() {
  const spacing = [
    { name: "XS", value: "4px", className: "w-1 h-1", description: "Tight spacing, icons" },
    { name: "SM", value: "8px", className: "w-2 h-2", description: "Small gaps, form elements" },
    { name: "MD", value: "16px", className: "w-4 h-4", description: "Standard spacing, content blocks" },
    { name: "LG", value: "24px", className: "w-6 h-6", description: "Large spacing, sections" },
    { name: "XL", value: "32px", className: "w-8 h-8", description: "Extra large spacing, major sections" },
    { name: "2XL", value: "48px", className: "w-12 h-12", description: "Hero spacing, page sections" },
    { name: "3XL", value: "64px", className: "w-16 h-16", description: "Maximum spacing, page breaks" }
  ]

  return (
    <div>
      <div className="zap-m-b-xl">
        <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
          Spacing System
        </h2>
        <p className="zap-text-body-medium zap-text-medium-gray">
          Consistent spacing scale based on 4px increments for harmonious layouts.
        </p>
      </div>
      
      <Card className="zap-p-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spacing.map((space) => (
            <div key={space.name} className="flex items-center space-x-4">
              <div className={`${space.className} bg-zapier-orange rounded-sm flex-shrink-0`} />
              <div>
                <h3 className="zap-text-heading-small zap-text-charcoal">
                  {space.name}
                </h3>
                <p className="zap-text-body-small zap-text-medium-gray">
                  {space.value}
                </p>
                <p className="zap-text-caption zap-text-medium-gray">
                  {space.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
