# Better UI with MCP - Zapier Design System

A comprehensive UI components library built with Next.js, TypeScript, and Tailwind CSS, inspired by Zapier's clean and functional design system.

## 🎨 Design System

This project implements a complete design system based on Zapier's interface patterns, featuring:

### Colors
- **Primary**: Zapier Orange (#FF4F00) for CTAs and important actions
- **Secondary**: Zapier Blue (#6366F1) for links and highlights
- **Neutrals**: Warm whites, grays, and charcoals for text and backgrounds
- **Semantic**: Success green, warning yellow, and error red for status indicators

### Typography
- **Font Family**: Inter with system fallbacks
- **Scale**: Display, heading, body, and caption text sizes
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing
- **Base Unit**: 4px increments
- **Scale**: XS (4px) to 3XL (64px)
- **Consistent**: Harmonious spacing throughout the interface

### Components
- **Buttons**: Primary, secondary, text, and icon variants
- **Cards**: Default, interactive, and hero variants
- **Badges**: Status and feature indicators
- **Form Elements**: Inputs and selects with consistent styling
- **Icons**: Multiple sizes with consistent styling

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **View the UI Components**:
   Open [http://localhost:3000/ui-components](http://localhost:3000/ui-components) in your browser.

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles with Zapier design system
│   ├── page.tsx             # Home page with navigation
│   └── ui-components/       # UI components showcase page
├── components/
│   └── ui/                  # Reusable UI components
│       ├── button.tsx       # Button component with variants
│       ├── card.tsx         # Card component with variants
│       ├── badge.tsx        # Badge component with variants
│       ├── input.tsx        # Input component
│       ├── select.tsx       # Select component
│       ├── icon.tsx         # Icon wrapper component
│       ├── typography.tsx   # Typography showcase
│       ├── color-palette.tsx # Color palette showcase
│       ├── spacing-system.tsx # Spacing system showcase
│       └── shadow-system.tsx # Shadow system showcase
└── lib/
    └── utils.ts             # Utility functions
```

## 🎯 Usage

### Using Components

```tsx
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Primary button
<Button variant="primary" size="large">
  Get Started
</Button>

// Interactive card
<Card variant="interactive" className="cursor-pointer">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

// Status badge
<Badge variant="success">
  <CheckCircle className="h-3 w-3 mr-1" />
  Success
</Badge>
```

### Using Design System Classes

```tsx
// Typography
<h1 className="zap-text-display-large zap-text-deep-charcoal">
  Main Heading
</h1>

// Colors
<div className="zap-bg-orange zap-text-orange-light">
  Primary content
</div>

// Spacing
<div className="zap-p-lg zap-m-xl">
  Content with consistent spacing
</div>

// Shadows
<div className="zap-shadow-medium">
  Elevated content
</div>
```

## 🎨 Design Principles

1. **Consistency**: All components follow the same design patterns
2. **Accessibility**: Built with accessibility in mind (ARIA labels, focus states)
3. **Responsive**: Mobile-first design with responsive breakpoints
4. **Performance**: Optimized for fast loading and smooth interactions
5. **Maintainability**: Well-structured, reusable components

## 🔧 Customization

The design system is built with CSS custom properties and Tailwind CSS, making it easy to customize:

- **Colors**: Modify the CSS custom properties in `globals.css`
- **Typography**: Adjust font sizes and weights in the theme
- **Spacing**: Update the spacing scale in the theme
- **Components**: Extend or modify components in the `ui/` directory

## 📚 Resources

- [Zapier Design System Reference](references/zapier-design-system.xml)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add new components to the `ui/` directory
3. Update the showcase page to include new components
4. Ensure all components are accessible and responsive
5. Test across different browsers and devices

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
