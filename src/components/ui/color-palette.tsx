import * as React from "react"
import { Card } from "./card"

export function ColorPalette() {
  const colors = [
    {
      name: "Zapier Orange",
      hex: "#FF4F00",
      rgb: "255, 79, 0",
      usage: "Primary brand color, CTAs, important actions",
      className: "bg-zapier-orange",
      textClass: "text-zapier-orange-light"
    },
    {
      name: "Zapier Orange Light",
      hex: "#FFF3E6",
      rgb: "255, 243, 230",
      usage: "Background for primary elements",
      className: "bg-zapier-orange-light",
      textClass: "text-zapier-orange-dark"
    },
    {
      name: "Zapier Orange Dark",
      hex: "#CC3F00",
      rgb: "204, 63, 0",
      usage: "Hover states for primary elements",
      className: "bg-zapier-orange-dark",
      textClass: "text-zapier-orange-light"
    },
    {
      name: "Zapier Blue",
      hex: "#6366F1",
      rgb: "99, 102, 241",
      usage: "Secondary actions, links, highlights",
      className: "bg-zapier-blue",
      textClass: "text-white"
    },
    {
      name: "Warm White",
      hex: "#FBFBF8",
      rgb: "251, 250, 248",
      usage: "Header background, subtle backgrounds",
      className: "bg-warm-white",
      textClass: "text-charcoal"
    },
    {
      name: "Light Gray",
      hex: "#F8F9FA",
      rgb: "248, 249, 250",
      usage: "Secondary backgrounds, dividers",
      className: "bg-light-gray",
      textClass: "text-charcoal"
    },
    {
      name: "Medium Gray",
      hex: "#6B7280",
      rgb: "107, 114, 128",
      usage: "Secondary text, disabled states",
      className: "bg-medium-gray",
      textClass: "text-white"
    },
    {
      name: "Dark Gray",
      hex: "#374151",
      rgb: "55, 65, 81",
      usage: "Body text, headings",
      className: "bg-dark-gray",
      textClass: "text-white"
    },
    {
      name: "Charcoal",
      hex: "#2D2E2E",
      rgb: "45, 46, 46",
      usage: "Primary text, navigation",
      className: "bg-charcoal",
      textClass: "text-white"
    },
    {
      name: "Deep Charcoal",
      hex: "#201515",
      rgb: "32, 21, 21",
      usage: "Main headings, emphasis",
      className: "bg-deep-charcoal",
      textClass: "text-white"
    },
    {
      name: "Success Green",
      hex: "#10B981",
      rgb: "16, 185, 129",
      usage: "Success states, positive feedback",
      className: "bg-success-green",
      textClass: "text-white"
    },
    {
      name: "Warning Yellow",
      hex: "#F59E0B",
      rgb: "245, 158, 11",
      usage: "Warnings, caution states",
      className: "bg-warning-yellow",
      textClass: "text-white"
    },
    {
      name: "Error Red",
      hex: "#EF4444",
      rgb: "239, 68, 68",
      usage: "Errors, destructive actions",
      className: "bg-error-red",
      textClass: "text-white"
    }
  ]

  return (
    <div>
      <div className="zap-m-b-xl">
        <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
          Color Palette
        </h2>
        <p className="zap-text-body-medium zap-text-medium-gray">
          Primary, neutral, and semantic colors for consistent visual design.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {colors.map((color) => (
          <Card key={color.name} className="zap-p-lg">
            <div className="space-y-3">
              <div className={`w-full h-16 rounded-md ${color.className} flex items-center justify-center`}>
                <span className={`font-medium ${color.textClass}`}>
                  {color.name}
                </span>
              </div>
              <div>
                <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-sm">
                  {color.name}
                </h3>
                <div className="space-y-1">
                  <p className="zap-text-body-small zap-text-medium-gray">
                    HEX: {color.hex}
                  </p>
                  <p className="zap-text-body-small zap-text-medium-gray">
                    RGB: {color.rgb}
                  </p>
                  <p className="zap-text-body-small zap-text-medium-gray">
                    {color.usage}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
