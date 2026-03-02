# Design System Documentation

## 📐 Atomic Design Principles

This design system follows **Atomic Design** methodology, organizing components into a hierarchy:

1. **Atoms** - Basic building blocks (Button, Input, Icon)
2. **Molecules** - Simple component groups (FormField, SearchBar)
3. **Organisms** - Complex components (Header, Card, Footer)
4. **Templates** - Page layouts
5. **Pages** - Specific instances

---

## 🎨 Color Palette (Groq-Inspired)

### Primary Colors - Orange (Energy & Innovation)

```typescript
import { PRIMARY_COLORS } from '@constants/theme';

// Usage
PRIMARY_COLORS[500]; // #f97316 (Main)
PRIMARY_COLORS[400]; // #fb923c (Light)
PRIMARY_COLORS[600]; // #ea580c (Dark)
```

### Secondary Colors - Pink (Creativity & Passion)

```typescript
import { SECONDARY_COLORS } from '@constants/theme';

SECONDARY_COLORS[500]; // #d946ef (Main)
```

### Accent Colors - Purple (Technology & Future)

```typescript
import { ACCENT_COLORS } from '@constants/theme';

ACCENT_COLORS[500]; // #a855f7 (Main)
```

### Semantic Colors

```typescript
import { COLORS } from '@constants/theme';

COLORS.primary.main; // #f97316
COLORS.background.primary; // #0A0A0F (Groq dark)
COLORS.text.primary; // #ffffff
```

---

## 🌈 Gradients

### Built-in Gradients

```tsx
// Tailwind classes
className="bg-gradient-groq"
className="bg-gradient-vibrant"

// JavaScript/CSS
import { GRADIENTS } from '@constants/theme';

style={{ background: GRADIENTS.groq }}
```

### Available Gradients

- `groq` - Main brand gradient (orange → pink → purple)
- `primary` - Orange gradient
- `secondary` - Pink gradient
- `accent` - Purple gradient
- `vibrant` - Light vibrant gradient
- `radial` - Radial gradient

---

## 📏 Spacing System (4px Grid)

### Scale

```typescript
import { SPACING_SCALE } from '@constants/theme';

SPACING_SCALE[4]; // 1rem (16px)
SPACING_SCALE[8]; // 2rem (32px)
SPACING_SCALE[12]; // 3rem (48px)
```

### Component Spacing

```tsx
import { SPACING } from '@constants/theme';

// Section spacing
<section className={SPACING.section}>  // py-20 md:py-32

// Container padding
<div className={SPACING.container}>    // px-4 md:px-6 lg:px-8

// Card padding
<div className={SPACING.card}>         // p-6 md:p-8
```

---

## ✍️ Typography

### Font Families

```tsx
// Display font (headlines)
className = 'font-display'; // Outfit

// Body font
className = 'font-sans'; // Inter

// Monospace
className = 'font-mono'; // Fira Code
```

### Font Sizes

```tsx
// Responsive titles
className = 'text-5xl md:text-7xl';

// Body text
className = 'text-base md:text-lg';

// Small text
className = 'text-sm md:text-base';
```

### Font Weights

```typescript
import { FONT_WEIGHT } from '@constants/theme';

className = 'font-semibold'; // 600
className = 'font-bold'; // 700
```

---

## ⚡ Animations

### Duration

```typescript
import { ANIMATION_DURATION } from '@constants/theme';

ANIMATION_DURATION.fast; // 150ms
ANIMATION_DURATION.normal; // 300ms
ANIMATION_DURATION.slow; // 500ms
```

### Built-in Animations

```tsx
// Fade animations
className = 'animate-fade-in';
className = 'animate-fade-in-up';

// Slide animations
className = 'animate-slide-up';
className = 'animate-slide-down';

// Scale animations
className = 'animate-scale-in';

// Groq-style gradient animation
className = 'animate-gradient bg-gradient-groq bg-200%';

// Float effect
className = 'animate-float';

// Glow effect
className = 'animate-glow';
```

### Transitions

```typescript
import { TRANSITIONS } from '@constants/theme';

// Fast transition
style={{ transition: TRANSITIONS.fast }}

// Color transition
style={{ transition: TRANSITIONS.color }}
```

---

## 📱 Responsive Breakpoints

### Breakpoint Values

```typescript
import { BREAKPOINTS } from '@constants/theme';

BREAKPOINTS.sm; // 640px
BREAKPOINTS.md; // 768px
BREAKPOINTS.lg; // 1024px
BREAKPOINTS.xl; // 1280px
BREAKPOINTS['2xl']; // 1536px
```

### Usage in Tailwind

```tsx
// Mobile-first approach
<div className="text-base md:text-lg lg:text-xl">
  Responsive text
</div>

// Hide on mobile
<div className="hidden md:block">
  Desktop only
</div>

// Show on mobile only
<div className="block md:hidden">
  Mobile only
</div>
```

### Media Queries in JS

```typescript
import { MEDIA_QUERIES } from '@constants/theme';

const isMobile = window.matchMedia(MEDIA_QUERIES.mobile).matches;
```

---

## 🎭 Shadows & Glows

### Standard Shadows

```tsx
className = 'shadow-sm'; // Small shadow
className = 'shadow-md'; // Medium shadow
className = 'shadow-lg'; // Large shadow
className = 'shadow-xl'; // Extra large shadow
```

### Glow Effects (Groq-style)

```tsx
className = 'shadow-glow-sm'; // Small glow
className = 'shadow-glow-md'; // Medium glow
className = 'shadow-glow-lg'; // Large glow
className = 'shadow-glow-xl'; // Extra large glow

// Color-specific glows
className = 'shadow-glow-primary'; // Orange glow
className = 'shadow-glow-secondary'; // Pink glow
className = 'shadow-glow-accent'; // Purple glow
```

---

## 🔢 Z-Index Scale

```typescript
import { Z_INDEX } from '@constants/theme';

Z_INDEX.dropdown; // 10
Z_INDEX.sticky; // 20
Z_INDEX.fixed; // 30
Z_INDEX.modal; // 50
Z_INDEX.tooltip; // 70
Z_INDEX.notification; // 80
```

---

## 🔘 Component Variants

### Button Sizes

```tsx
import { BUTTON_SIZES } from '@constants/theme';

<Button className={BUTTON_SIZES.sm}>Small</Button>
<Button className={BUTTON_SIZES.md}>Medium</Button>
<Button className={BUTTON_SIZES.lg}>Large</Button>
```

### Pre-built Button Variants

```tsx
<Button variant="primary">   // Gradient background
<Button variant="secondary"> // Pink background
<Button variant="outline">   // Outlined
<Button variant="ghost">     // Transparent
```

---

## 🛠️ Utility Functions

### Import Utilities

```typescript
import {
  getGradient,
  getShadow,
  transition,
  withOpacity,
  prefersReducedMotion,
  isBreakpoint,
} from '@utils/design';
```

### Usage Examples

#### Get Gradient

```typescript
const gradient = getGradient('groq');
// Returns: 'linear-gradient(135deg, #f97316 0%, #d946ef 50%, #a855f7 100%)'
```

#### Create Transition

```typescript
const transition = transition('opacity', 'slow', 'ease-out');
// Returns: 'opacity 0.5s ease-out'
```

#### Add Opacity to Color

```typescript
const semiTransparent = withOpacity('#f97316', 0.5);
// Returns: 'rgba(249, 115, 22, 0.5)'
```

#### Check Breakpoint

```typescript
if (isBreakpoint('lg')) {
  // Desktop view logic
}
```

#### Respect User Preferences

```typescript
if (!prefersReducedMotion()) {
  // Add animations
}
```

---

## 📦 Import Patterns

### Individual Imports

```typescript
import { COLORS, SPACING, BREAKPOINTS } from '@constants/theme';
```

### All Tokens

```typescript
import DESIGN_TOKENS from '@constants/theme';

DESIGN_TOKENS.colors.primary.main;
DESIGN_TOKENS.spacing.section;
DESIGN_TOKENS.animation.duration.normal;
```

### Utility Functions

```typescript
import designUtils from '@utils/design';

designUtils.getGradient('groq');
designUtils.transition('all', 'normal');
```

---

## 🎯 Best Practices

### 1. Use Design Tokens

❌ **Don't:** `className="text-[#f97316]"`  
✅ **Do:** `className="text-primary-500"`

### 2. Responsive First

❌ **Don't:** Fixed pixel values  
✅ **Do:** `className="text-base md:text-lg lg:text-xl"`

### 3. Consistent Spacing

❌ **Don't:** Random padding values  
✅ **Do:** Use `SPACING` constants

### 4. Animation Performance

❌ **Don't:** Animate `width`, `height`, `left`, `top`  
✅ **Do:** Animate `transform` and `opacity`

### 5. Accessibility

```typescript
// Always check for reduced motion preference
if (!prefersReducedMotion()) {
  // Safe to animate
}
```

### 6. Color Contrast

```typescript
import { getContrastText } from '@utils/design';

const textColor = getContrastText(backgroundColor);
```

---

## 🔍 Quick Reference

### Common Patterns

#### Hero Section

```tsx
<section className={`${SPACING.section} relative overflow-hidden`}>
  <div className="absolute inset-0 bg-gradient-groq opacity-20 blur-3xl animate-gradient" />
  <Container>
    <h1 className="text-5xl md:text-7xl font-display font-bold">
      <span className="bg-gradient-groq bg-clip-text text-transparent">Your Title</span>
    </h1>
  </Container>
</section>
```

#### Card with Glow

```tsx
<Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:shadow-glow-md transition-all">
  <h3 className="text-xl font-semibold text-white mb-2">Title</h3>
  <p className="text-gray-300">Description</p>
</Card>
```

#### Animated Button

```tsx
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-gradient-primary text-white px-8 py-4 rounded-xl shadow-glow-primary"
>
  Click Me
</motion.button>
```

---

## 📚 Additional Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **Atomic Design**: https://atomicdesign.bradfrost.com/

---

**Last Updated**: March 2, 2026  
**Version**: 1.0.0
