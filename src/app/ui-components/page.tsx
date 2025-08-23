import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Icon } from "@/components/ui/icon"
import { Navigation, NavigationLogo, NavigationPrimary, NavigationSecondary, NavigationItem } from "@/components/ui/navigation"
import { 
  Zap, 
  Settings, 
  Users, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  ArrowRight,
  Star,
  Mail,
  Phone,
  Globe
} from "lucide-react"

export default function UIComponentsPage() {
  return (
    <div className="min-h-screen bg-[#FBFBF8]">
      {/* Navigation */}
      <Navigation>
        <NavigationLogo>
          <Zap className="w-8 h-8 text-[#FF4F00] mr-2" />
          <span className="text-xl font-semibold text-[#2D2E2E]">Zapier UI</span>
        </NavigationLogo>
        <NavigationPrimary>
          <NavigationItem href="#buttons">Buttons</NavigationItem>
          <NavigationItem href="#cards">Cards</NavigationItem>
          <NavigationItem href="#badges">Badges</NavigationItem>
          <NavigationItem href="#forms">Forms</NavigationItem>
        </NavigationPrimary>
        <NavigationSecondary>
          <Button variant="text">Login</Button>
          <Button variant="primary">Sign Up</Button>
        </NavigationSecondary>
      </Navigation>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="zap-text-display-large text-[#2D2E2E] mb-6">
            Zapier Design System
          </h1>
          <p className="zap-text-body-large text-[#6B7280] max-w-2xl mx-auto">
            A comprehensive collection of UI components built with the Zapier design system. 
            Use these components to create consistent, beautiful interfaces.
          </p>
        </div>

        {/* Buttons Section */}
        <section id="buttons" className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Buttons</h2>
          <Card variant="hero" className="mb-8">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Button Variants</CardTitle>
              <CardDescription>
                Different button styles for various use cases and hierarchy levels.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="text">Text Button</Button>
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="sm">Small Primary</Button>
                <Button variant="secondary" size="sm">Small Secondary</Button>
                <Button variant="text" size="sm">Small Text</Button>
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="lg">Large Primary</Button>
                <Button variant="secondary" size="lg">Large Secondary</Button>
                <Button variant="text" size="lg">Large Text</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cards Section */}
        <section id="cards" className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>
                  Standard card for content display and information.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6B7280]">
                  This is the default card variant with subtle shadow and border.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="text" size="sm">
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>

            <Card variant="interactive">
              <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>
                  Clickable card with hover effects.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6B7280]">
                  This card has interactive hover states and cursor pointer.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="text" size="sm">
                  View Details <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>

            <Card variant="hero">
              <CardHeader>
                <CardTitle>Hero Card</CardTitle>
                <CardDescription>
                  Featured content with prominent styling.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#6B7280]">
                  Hero cards are used for featured content and major sections.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="primary">
                  Get Started
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Badges Section */}
        <section id="badges" className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Badges</h2>
          <Card variant="default">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Badge Variants</CardTitle>
              <CardDescription>
                Status indicators and labels for various contexts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="default">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Completed
                </Badge>
                <Badge variant="warning">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Pending
                </Badge>
                <Badge variant="error">
                  <XCircle className="w-3 h-3 mr-1" />
                  Failed
                </Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Forms Section */}
        <section id="forms" className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Form Elements</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card variant="default">
              <CardHeader>
                <CardTitle className="zap-text-heading-large">Input Fields</CardTitle>
                <CardDescription>
                  Text input and select components with Zapier styling.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Phone Number
                  </label>
                  <Input 
                    type="tel" 
                    placeholder="Enter your phone number"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Country
                  </label>
                  <Select className="w-full">
                    <option value="">Select a country</option>
                    <option value="us">United States</option>
                    <option value="ca">Canada</option>
                    <option value="uk">United Kingdom</option>
                    <option value="au">Australia</option>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle className="zap-text-heading-large">Icons</CardTitle>
                <CardDescription>
                  Icon components in different sizes for various use cases.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-4 items-center">
                  <Icon size="small">
                    <Star className="w-full h-full text-[#FF4F00]" />
                  </Icon>
                  <Icon size="medium">
                    <Mail className="w-full h-full text-[#6366F1]" />
                  </Icon>
                  <Icon size="large">
                    <Phone className="w-full h-full text-[#10B981]" />
                  </Icon>
                  <Icon size="extra-large">
                    <Globe className="w-full h-full text-[#F59E0B]" />
                  </Icon>
                </div>
                <div className="flex flex-wrap gap-4 items-center">
                  <Icon size="small">
                    <Settings className="w-full h-full text-[#6B7280]" />
                  </Icon>
                  <Icon size="medium">
                    <Users className="w-full h-full text-[#6B7280]" />
                  </Icon>
                  <Icon size="large">
                    <FileText className="w-full h-full text-[#6B7280]" />
                  </Icon>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Typography Section */}
        <section className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Typography</h2>
          <Card variant="default">
            <CardHeader>
              <CardTitle className="zap-text-heading-large">Text Scale</CardTitle>
              <CardDescription>
                Complete typography scale following Zapier design system.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h1 className="zap-text-display-large text-[#2D2E2E] mb-2">
                  Display Large (48px)
                </h1>
                <p className="text-sm text-[#6B7280]">Hero headings, main page titles</p>
              </div>
              <div>
                <h2 className="zap-text-display-medium text-[#2D2E2E] mb-2">
                  Display Medium (36px)
                </h2>
                <p className="text-sm text-[#6B7280]">Section headings, major content divisions</p>
              </div>
              <div>
                <h3 className="zap-text-heading-large text-[#2D2E2E] mb-2">
                  Heading Large (24px)
                </h3>
                <p className="text-sm text-[#6B7280]">Card titles, important content headings</p>
              </div>
              <div>
                <h4 className="zap-text-heading-medium text-[#2D2E2E] mb-2">
                  Heading Medium (20px)
                </h4>
                <p className="text-sm text-[#6B7280]">Subsection headings, form labels</p>
              </div>
              <div>
                <h5 className="zap-text-heading-small text-[#2D2E2E] mb-2">
                  Heading Small (16px)
                </h5>
                <p className="text-sm text-[#6B7280]">Small headings, navigation items</p>
              </div>
              <div>
                <p className="zap-text-body-large text-[#2D2E2E] mb-2">
                  Body Large (18px) - Large body text, descriptions
                </p>
              </div>
              <div>
                <p className="zap-text-body-medium text-[#2D2E2E] mb-2">
                  Body Medium (16px) - Standard body text, navigation
                </p>
              </div>
              <div>
                <p className="zap-text-body-small text-[#2D2E2E] mb-2">
                  Body Small (14px) - Small text, captions, metadata
                </p>
              </div>
              <div>
                <p className="zap-text-caption text-[#6B7280]">
                  Caption (12px) - Labels, timestamps, fine print
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Color Palette Section */}
        <section className="mb-16">
          <h2 className="zap-text-display-medium text-[#2D2E2E] mb-8">Color Palette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Primary Colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#FF4F00]"></div>
                  <div>
                    <p className="text-sm font-medium">Zapier Orange</p>
                    <p className="text-xs text-[#6B7280]">#FF4F00</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#6366F1]"></div>
                  <div>
                    <p className="text-sm font-medium">Zapier Blue</p>
                    <p className="text-xs text-[#6B7280]">#6366F1</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle>Semantic Colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#10B981]"></div>
                  <div>
                    <p className="text-sm font-medium">Success</p>
                    <p className="text-xs text-[#6B7280]">#10B981</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#F59E0B]"></div>
                  <div>
                    <p className="text-sm font-medium">Warning</p>
                    <p className="text-xs text-[#6B7280]">#F59E0B</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#EF4444]"></div>
                  <div>
                    <p className="text-sm font-medium">Error</p>
                    <p className="text-xs text-[#6B7280]">#EF4444</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle>Neutral Colors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#2D2E2E] border border-[#E5E7EB]"></div>
                  <div>
                    <p className="text-sm font-medium">Charcoal</p>
                    <p className="text-xs text-[#6B7280]">#2D2E2E</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#6B7280]"></div>
                  <div>
                    <p className="text-sm font-medium">Medium Gray</p>
                    <p className="text-xs text-[#6B7280]">#6B7280</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded bg-[#F8F9FA] border border-[#E5E7EB]"></div>
                  <div>
                    <p className="text-sm font-medium">Light Gray</p>
                    <p className="text-xs text-[#6B7280]">#F8F9FA</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
