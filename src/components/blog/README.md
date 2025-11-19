# PostCard Component

A reusable editorial-style blog post card component that follows the STRATAA design system with magazine-quality typography and layout.

## Features

- ✅ **Editorial Design**: Magazine-style layout with sophisticated typography
- ✅ **Red Divider Rules**: Full-width red horizontal rules for visual separation
- ✅ **Next.js Integration**: Built-in Link component for optimal routing
- ✅ **Responsive Design**: Scales beautifully from mobile to desktop
- ✅ **Flexible Props**: Customizable section labels and rule display
- ✅ **Typography System**: Uses Playfair Display (serif) and Inter (sans-serif)

## Props

```typescript
interface PostCardProps {
  slug: string;           // URL slug for the post
  title: string;          // Post title (large serif display)
  excerpt: string;        // Post excerpt (2-3 lines recommended)
  date: string;           // Publication date
  section?: string;       // Section label (defaults to "Insight")
  tags: string[];         // Array of tag strings
  showRedRule?: boolean;  // Show red divider above (defaults to true)
}
```

## Usage

### Basic Usage
```tsx
import { PostCard } from '@/components/blog/PostCard';

<PostCard
  slug="strategic-analysis"
  title="Strategic Analysis of Market Trends"
  excerpt="An in-depth look at emerging market trends and their strategic implications for modern enterprises."
  date="November 18, 2025"
  tags={["Strategy", "Market Analysis", "Trends"]}
/>
```

### With Custom Section
```tsx
<PostCard
  slug="legal-update"
  title="New Regulatory Framework"
  excerpt="Understanding the implications of new regulations on business strategy."
  date="November 15, 2025"
  section="Legal Update"  // Custom section label
  tags={["Legal", "Regulation"]}
/>
```

### Without Red Rule (for sidebars/related posts)
```tsx
<PostCard
  slug="related-post"
  title="Related Strategic Insight"
  excerpt="A complementary perspective on strategic planning."
  date="November 10, 2025"
  tags={["Strategy"]}
  showRedRule={false}  // No red divider
/>
```

## Design System

### Typography Hierarchy
- **Section Label**: Small caps with wide tracking
- **Title**: Large serif (Playfair Display) with responsive sizing
- **Excerpt**: Sans-serif (Inter) body text in muted gray
- **Tags**: Small rounded pills with subtle backgrounds

### Interactive States
- **Title Hover**: Red underline with smooth transition
- **Tag Hover**: Subtle background color change
- **Link Navigation**: Proper Next.js Link integration

### Responsive Behavior
- **Mobile**: Centered layout with readable font sizes
- **Tablet**: Larger titles, improved spacing
- **Desktop**: Full editorial layout with maximum impact

## Styling

The component uses Tailwind CSS classes and follows the STRATAA design system:
- **Primary Red**: `#D0182A` (strata-red)
- **Typography**: Playfair Display + Inter fonts
- **Spacing**: Generous whitespace following editorial principles

## File Structure

```
src/
├── components/
│   └── blog/
│       ├── PostCard.tsx           # Main component
│       └── PostCard.examples.tsx  # Usage examples
├── types/
│   └── blog.ts                    # TypeScript definitions
└── app/
    └── page.tsx                   # Implementation example
```
