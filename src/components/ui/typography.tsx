import * as React from "react"
import { Card } from "./card"

export function Typography() {
  return (
    <div>
      <div className="zap-m-b-xl">
        <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
          Typography
        </h2>
        <p className="zap-text-body-medium zap-text-medium-gray">
          Text styles and hierarchy for consistent communication.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="zap-p-lg">
          <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Display Text</h3>
          <div className="space-y-4">
            <div>
              <p className="zap-text-display-large zap-text-deep-charcoal">
                Display Large
              </p>
              <p className="zap-text-caption zap-text-medium-gray">48px / 48px / 600</p>
            </div>
            <div>
              <p className="zap-text-display-medium zap-text-deep-charcoal">
                Display Medium
              </p>
              <p className="zap-text-caption zap-text-medium-gray">36px / 40px / 600</p>
            </div>
          </div>
        </Card>

        <Card className="zap-p-lg">
          <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Headings</h3>
          <div className="space-y-4">
            <div>
              <p className="zap-text-heading-large zap-text-charcoal">
                Heading Large
              </p>
              <p className="zap-text-caption zap-text-medium-gray">24px / 32px / 600</p>
            </div>
            <div>
              <p className="zap-text-heading-medium zap-text-charcoal">
                Heading Medium
              </p>
              <p className="zap-text-caption zap-text-medium-gray">20px / 28px / 600</p>
            </div>
            <div>
              <p className="zap-text-heading-small zap-text-charcoal">
                Heading Small
              </p>
              <p className="zap-text-caption zap-text-medium-gray">16px / 24px / 600</p>
            </div>
          </div>
        </Card>

        <Card className="zap-p-lg">
          <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Body Text</h3>
          <div className="space-y-4">
            <div>
              <p className="zap-text-body-large zap-text-charcoal">
                Body Large - This is a longer sentence to demonstrate how body text looks in the design system.
              </p>
              <p className="zap-text-caption zap-text-medium-gray">18px / 28px / 400</p>
            </div>
            <div>
              <p className="zap-text-body-medium zap-text-charcoal">
                Body Medium - This is a longer sentence to demonstrate how body text looks in the design system.
              </p>
              <p className="zap-text-caption zap-text-medium-gray">16px / 24px / 400</p>
            </div>
            <div>
              <p className="zap-text-body-small zap-text-charcoal">
                Body Small - This is a longer sentence to demonstrate how body text looks in the design system.
              </p>
              <p className="zap-text-caption zap-text-medium-gray">14px / 20px / 400</p>
            </div>
          </div>
        </Card>

        <Card className="zap-p-lg">
          <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Utility Text</h3>
          <div className="space-y-4">
            <div>
              <p className="zap-text-caption zap-text-medium-gray">
                Caption - Labels, timestamps, fine print
              </p>
              <p className="zap-text-caption zap-text-medium-gray">12px / 16px / 400</p>
            </div>
            <div>
              <p className="zap-text-body-small zap-text-medium-gray">
                Secondary text for less important information
              </p>
              <p className="zap-text-caption zap-text-medium-gray">14px / 20px / 400</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
