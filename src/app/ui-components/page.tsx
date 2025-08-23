import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Icon } from "@/components/ui/icon";
import { Typography } from "@/components/ui/typography";
import { ColorPalette } from "@/components/ui/color-palette";
import { SpacingSystem } from "@/components/ui/spacing-system";
import { ShadowSystem } from "@/components/ui/shadow-system";
import { 
  Zap, 
  MessageSquare, 
  Database, 
  Settings, 
  Users, 
  Bell,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ArrowRight,
  Plus,
  Search
} from "lucide-react";

export default function UIComponentsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="zap-bg-warm-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Zap className="h-8 w-8 zap-text-orange" />
              <h1 className="zap-text-heading-large zap-text-deep-charcoal">
                Zapier Design System
              </h1>
            </div>
            <nav className="flex items-center space-x-6">
              <a href="#colors" className="zap-text-body-medium zap-text-medium-gray hover:zap-text-charcoal zap-transition-fast">
                Colors
              </a>
              <a href="#typography" className="zap-text-body-medium zap-text-medium-gray hover:zap-text-charcoal zap-transition-fast">
                Typography
              </a>
              <a href="#components" className="zap-text-body-medium zap-text-medium-gray hover:zap-text-charcoal zap-transition-fast">
                Components
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="zap-m-b-3xl">
          <div className="text-center">
            <h1 className="zap-text-display-large zap-text-deep-charcoal zap-m-b-lg">
              UI Components Library
            </h1>
            <p className="zap-text-body-large zap-text-medium-gray max-w-2xl mx-auto">
              A comprehensive collection of design system components inspired by Zapier's 
              clean and functional interface. Use these components to build consistent, 
              accessible, and beautiful user experiences.
            </p>
          </div>
        </section>

        {/* Color Palette */}
        <section id="colors" className="zap-m-b-3xl">
          <ColorPalette />
        </section>

        {/* Typography */}
        <section id="typography" className="zap-m-b-3xl">
          <Typography />
        </section>

        {/* Spacing System */}
        <section className="zap-m-b-3xl">
          <SpacingSystem />
        </section>

        {/* Shadow System */}
        <section className="zap-m-b-3xl">
          <ShadowSystem />
        </section>

        {/* Buttons */}
        <section id="components" className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Buttons
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Interactive elements for user actions and navigation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Primary Buttons</h3>
              <div className="space-y-4">
                <Button variant="primary" size="default">
                  Integrate for free
                </Button>
                <Button variant="primary" size="small">
                  Small Primary
                </Button>
                <Button variant="primary" size="large">
                  Large Primary
                </Button>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Secondary Buttons</h3>
              <div className="space-y-4">
                <Button variant="secondary" size="default">
                  Swap apps
                </Button>
                <Button variant="secondary" size="small">
                  Small Secondary
                </Button>
                <Button variant="secondary" size="large">
                  Large Secondary
                </Button>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Text Buttons</h3>
              <div className="space-y-4">
                <Button variant="text" size="default">
                  Try it
                </Button>
                <Button variant="text" size="small">
                  Small Text
                </Button>
                <Button variant="text" size="large">
                  Large Text
                </Button>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Button States</h3>
              <div className="space-y-4">
                <Button variant="primary" disabled>
                  Disabled
                </Button>
                <Button variant="primary" className="relative overflow-hidden">
                  Loading...
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </Button>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Icon Buttons</h3>
              <div className="space-y-4">
                <Button variant="primary" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon">
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="text" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Button with Icons</h3>
              <div className="space-y-4">
                <Button variant="primary">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Get Started
                </Button>
                <Button variant="secondary">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* Cards */}
        <section className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Cards
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Content containers for organizing information and interactions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="default" className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Default Card</h3>
              <p className="zap-text-body-medium zap-text-medium-gray zap-m-b-md">
                Standard content container with subtle shadow and border.
              </p>
              <Button variant="primary" size="small">
                Action
              </Button>
            </Card>

            <Card variant="interactive" className="zap-p-lg cursor-pointer hover:zap-shadow-medium zap-transition-fast">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Interactive Card</h3>
              <p className="zap-text-body-medium zap-text-medium-gray zap-m-b-md">
                Clickable card with hover effects and cursor pointer.
              </p>
              <div className="flex items-center zap-text-blue">
                <span className="zap-text-body-small">Click to view</span>
                <ArrowRight className="h-3 w-3 ml-1" />
              </div>
            </Card>

            <Card variant="hero" className="zap-p-2xl">
              <h3 className="zap-text-heading-large zap-text-deep-charcoal zap-m-b-md">Hero Card</h3>
              <p className="zap-text-body-large zap-text-medium-gray zap-m-b-lg">
                Featured content with larger padding and enhanced shadow.
              </p>
              <div className="flex space-x-3">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary Action</Button>
              </div>
            </Card>
          </div>
        </section>

        {/* Badges */}
        <section className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Badges
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Status indicators and labels for quick information display.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Status Badges</h3>
              <div className="space-y-3">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Success
                </Badge>
                <Badge variant="warning">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Warning
                </Badge>
                <Badge variant="destructive">
                  <XCircle className="h-3 w-3 mr-1" />
                  Error
                </Badge>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Feature Badges</h3>
              <div className="space-y-3">
                <Badge variant="feature">New</Badge>
                <Badge variant="feature">Popular</Badge>
                <Badge variant="feature">Beta</Badge>
                <Badge variant="feature">Pro</Badge>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Badge Sizes</h3>
              <div className="space-y-3">
                <Badge variant="default" size="small">Small</Badge>
                <Badge variant="default" size="default">Default</Badge>
                <Badge variant="default" size="large">Large</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* Form Elements */}
        <section className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Form Elements
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Input fields and form controls for user data collection.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Text Inputs</h3>
              <div className="space-y-4">
                <div>
                  <label className="zap-text-body-small zap-text-dark-gray zap-m-b-sm block">
                    Email Address
                  </label>
                  <Input 
                    type="email" 
                    placeholder="Enter your email"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="zap-text-body-small zap-text-dark-gray zap-m-b-sm block">
                    Password
                  </label>
                  <Input 
                    type="password" 
                    placeholder="Enter your password"
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="zap-text-body-small zap-text-dark-gray zap-m-b-sm block">
                    Search
                  </label>
                  <Input 
                    type="search" 
                    placeholder="Search integrations..."
                    className="w-full"
                    icon={<Search className="h-4 w-4" />}
                  />
                </div>
              </div>
            </Card>

            <Card className="zap-p-lg">
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-md">Select Dropdowns</h3>
              <div className="space-y-4">
                <div>
                  <label className="zap-text-body-small zap-text-dark-gray zap-m-b-sm block">
                    App Selection
                  </label>
                  <Select>
                    <option value="">Choose an app</option>
                    <option value="slack">Slack</option>
                    <option value="notion">Notion</option>
                    <option value="gmail">Gmail</option>
                    <option value="trello">Trello</option>
                  </Select>
                </div>
                <div>
                  <label className="zap-text-body-small zap-text-dark-gray zap-m-b-sm block">
                    Trigger Type
                  </label>
                  <Select>
                    <option value="">Select trigger</option>
                    <option value="new-item">New Item</option>
                    <option value="updated-item">Updated Item</option>
                    <option value="deleted-item">Deleted Item</option>
                  </Select>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Icons */}
        <section className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Icons
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Visual elements for navigation, status, and actions.
            </p>
          </div>
          
          <Card className="zap-p-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div className="text-center">
                <Icon size="small" className="zap-text-charcoal zap-m-b-sm">
                  <Zap />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Small</p>
              </div>
              <div className="text-center">
                <Icon size="medium" className="zap-text-charcoal zap-m-b-sm">
                  <MessageSquare />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Medium</p>
              </div>
              <div className="text-center">
                <Icon size="large" className="zap-text-charcoal zap-m-b-sm">
                  <Database />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Large</p>
              </div>
              <div className="text-center">
                <Icon size="extra-large" className="zap-text-charcoal zap-m-b-sm">
                  <Settings />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Extra Large</p>
              </div>
              <div className="text-center">
                <Icon size="medium" className="zap-text-orange zap-m-b-sm">
                  <Bell />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Colored</p>
              </div>
              <div className="text-center">
                <Icon size="medium" className="zap-text-blue zap-m-b-sm">
                  <Users />
                </Icon>
                <p className="zap-text-caption zap-text-medium-gray">Blue</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Layout Examples */}
        <section className="zap-m-b-3xl">
          <div className="zap-m-b-xl">
            <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
              Layout Examples
            </h2>
            <p className="zap-text-body-medium zap-text-medium-gray">
              Common layout patterns using the design system components.
            </p>
          </div>
          
          {/* Hero Section Example */}
          <Card variant="hero" className="zap-p-3xl zap-m-b-xl">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="zap-text-display-large zap-text-deep-charcoal zap-m-b-lg">
                Connect Notion and Slack
              </h1>
              <p className="zap-text-body-large zap-text-medium-gray zap-m-b-xl">
                Automate your workflow by sending Slack messages for new Notion database items. 
                Set up your first integration in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="large">
                  <Zap className="h-5 w-5 mr-2" />
                  Integrate for free
                </Button>
                <Button variant="secondary" size="large">
                  View documentation
                </Button>
              </div>
            </div>
          </Card>

          {/* Feature Grid Example */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 zap-m-b-xl">
            <Card className="zap-p-lg text-center">
              <Icon size="large" className="zap-text-orange zap-m-b-md mx-auto">
                <Zap />
              </Icon>
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-sm">
                Easy Setup
              </h3>
              <p className="zap-text-body-medium zap-text-medium-gray">
                Connect your apps in just a few clicks with our intuitive interface.
              </p>
            </Card>
            
            <Card className="zap-p-lg text-center">
              <Icon size="large" className="zap-text-blue zap-m-b-md mx-auto">
                <MessageSquare />
              </Icon>
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-sm">
                Real-time Sync
              </h3>
              <p className="zap-text-body-medium zap-text-medium-gray">
                Get instant notifications and updates across all your connected platforms.
              </p>
            </Card>
            
            <Card className="zap-p-lg text-center">
              <Icon size="large" className="zap-text-charcoal zap-m-b-md mx-auto">
                <Settings />
              </Icon>
              <h3 className="zap-text-heading-small zap-text-charcoal zap-m-b-sm">
                Customizable
              </h3>
              <p className="zap-text-body-medium zap-text-medium-gray">
                Tailor your automation rules to match your specific workflow needs.
              </p>
            </Card>
          </div>

          {/* Two Column Layout Example */}
          <Card className="zap-p-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="zap-text-display-medium zap-text-deep-charcoal zap-m-b-md">
                  Powerful Automation
                </h2>
                <p className="zap-text-body-large zap-text-medium-gray zap-m-b-lg">
                  Transform how you work by connecting your favorite apps. 
                  Automate repetitive tasks and focus on what matters most.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 zap-text-success-green mr-3" />
                    <span className="zap-text-body-medium zap-text-charcoal">
                      No coding required
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 zap-text-success-green mr-3" />
                    <span className="zap-text-body-medium zap-text-charcoal">
                      Instant setup
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 zap-text-success-green mr-3" />
                    <span className="zap-text-body-medium zap-text-charcoal">
                      Reliable performance
                    </span>
                  </div>
                </div>
                <div className="zap-m-t-lg">
                  <Button variant="primary">
                    Get Started
                  </Button>
                </div>
              </div>
              <div className="zap-bg-light-gray zap-rounded-lg zap-p-xl flex items-center justify-center">
                <div className="text-center">
                  <Icon size="extra-large" className="zap-text-medium-gray zap-m-b-md">
                    <Database />
                  </Icon>
                  <p className="zap-text-body-medium zap-text-medium-gray">
                    Integration Preview
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
