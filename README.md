# Modern Landing Page

A high-performance, responsive landing page built with React, TypeScript, Tailwind CSS, and Framer Motion. Inspired by Together.ai, Databricks, and Groq designs.

## 🚀 Features

- ⚡ **Lightning Fast**: Built with Vite for instant dev server and optimized builds
- 🎨 **Beautiful Design**: Groq-inspired vibrant gradients (orange, pink, purple)
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ♿ **Accessible**: WCAG AA compliant with proper ARIA labels
- 🎭 **Smooth Animations**: Framer Motion powered interactions
- 🧩 **Component Architecture**: Clean, reusable, and well-documented components
- 📝 **TypeScript**: Type-safe code for better developer experience
- 💅 **Tailwind CSS**: Utility-first styling for rapid development

## 📂 Project Structure

```
landing-page/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Container.tsx
│   │   ├── navigation/      # Navigation components
│   │   │   ├── Header.tsx
│   │   │   ├── Dropdown.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── sections/        # Page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   └── CTA.tsx
│   │   └── layout/          # Layout components
│   │       └── Footer.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── useMediaQuery.ts
│   │   └── useIntersectionObserver.ts
│   ├── constants/           # Configuration and data
│   │   ├── theme.ts
│   │   ├── navigation.ts
│   │   └── features.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Code Quality**: ESLint + Prettier

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## 🎨 Design Tokens

### Colors

- **Primary (Orange)**: #f97316 - CTA buttons, highlights
- **Secondary (Pink)**: #d946ef - Accents, gradients
- **Accent (Purple)**: #a855f7 - Background effects
- **Dark**: #0f172a - Text, backgrounds

### Typography

- **Sans**: Inter - Body text
- **Display**: Outfit - Headlines

### Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🧩 Component Usage

### Button Component

```tsx
import { Button } from '@components/common/Button';

<Button variant="primary" size="lg">
  Get Started
</Button>;
```

### Card Component

```tsx
import { Card } from '@components/common/Card';

<Card variant="hover" className="p-6">
  <h3>Feature Title</h3>
  <p>Description</p>
</Card>;
```

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Color contrast ratios meeting WCAG AA
- Respects `prefers-reduced-motion`

## 🚀 Performance

- Code splitting with React.lazy()
- Optimized images with lazy loading
- Memoized components (React.memo)
- Minimal bundle size
- Tree-shaking enabled

## 📱 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## 🤝 Contributing

1. Follow the existing code style
2. Use TypeScript strict mode
3. Write meaningful commit messages
4. Test on multiple devices
5. Run `npm run lint` before committing

## 📝 Code Standards

- **Naming**: camelCase for variables, PascalCase for components
- **Files**: One component per file
- **Imports**: Group by external, internal, types
- **Props**: Use interfaces for component props
- **Comments**: JSDoc for public APIs

## 🐛 Debugging

```bash
# Check TypeScript errors
npm run build

# Check linting issues
npm run lint

# Format all files
npm run format
```

## 📄 License

MIT

## 👥 For Developers

This project follows best practices for React/TypeScript development:

- **Clean Code**: DRY principle, single responsibility
- **Type Safety**: No `any` types, strict TypeScript
- **Performance**: Optimized re-renders, code splitting
- **Accessibility**: WCAG compliant
- **Responsive**: Mobile-first approach
- **Maintainable**: Well-documented, modular architecture

Start by exploring the `src/components` directory to understand the component structure!
