/**
 * Features data configuration
 */

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const FEATURES: Feature[] = [
  {
    id: "performance",
    title: "Lightning Fast",
    description:
      "Built for speed with optimized performance and minimal bundle size.",
    icon: "⚡",
  },
  {
    id: "responsive",
    title: "Fully Responsive",
    description:
      "Perfect experience across all devices from mobile to desktop.",
    icon: "📱",
  },
  {
    id: "modern",
    title: "Modern Stack",
    description:
      "Built with React, TypeScript, and Tailwind CSS for maintainability.",
    icon: "🚀",
  },
  {
    id: "accessible",
    title: "Accessible",
    description:
      "WCAG compliant with keyboard navigation and screen reader support.",
    icon: "♿",
  },
  {
    id: "animations",
    title: "Smooth Animations",
    description: "Delightful micro-interactions powered by Framer Motion.",
    icon: "✨",
  },
  {
    id: "customizable",
    title: "Customizable",
    description:
      "Easy to customize with design tokens and theme configuration.",
    icon: "🎨",
  },
];
