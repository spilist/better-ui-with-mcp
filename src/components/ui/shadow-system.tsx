import * as React from "react"
import { Card } from "./card"

export function ShadowSystem() {
  const shadows = [
    {
      name: "None",
      className: "shadow-none",
      description: "No elevation",
      example: "Default elements"
    },
    {
      name: "Subtle",
      className: "shadow-subtle",
      description: "Cards, subtle elevation",
      example: "Content cards, form elements"
    },
    {
      name: "Medium",
      className: "shadow-medium",
      description: "Modals, dropdowns",
      example: "Interactive elements, overlays"
    },
    {
      name: "Large",
      className: "shadow-large",
      description: "Hero elements, major focus",
      example: "Hero sections, featured content"
    }
  ]

  return (
    <div>
      <div className="zap-m-b-xl">
        <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
          Shadow System
        </h2>
        <p className="zap-text-body-medium zap-text-medium-gray">
          Elevation levels for creating depth and hierarchy in the interface.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {shadows.map((shadow) => (
          <div key={shadow.name} className="space-y-4">
            <div className={`w-full h-24 bg-white rounded-md ${shadow.className} flex items-center justify-center`}>
              <span className="zap-text-body-small zap-text-medium-gray">
                {shadow.name}
              </span>
            </div>
            <div>
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-sm">
                {shadow.name}
              </h3>
              <p className="zap-text-body-small zap-text-medium-gray zap-m-b-sm">
                {shadow.description}
              </p>
              <p className="zap-text-caption zap-text-medium-gray">
                {shadow.example}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
