/**
 * Design System Tokens - Atomic Design Principles
 * Centralized configuration for colors, spacing, typography, and animations
 * Inspired by Groq's vibrant gradient aesthetic
 */

// ==================== COLOR TOKENS ====================

/**
 * Primary color palette (Orange - Energy & Innovation)
 */
export const PRIMARY_COLORS = {
  50: '#fff7ed',
  100: '#ffedd5',
  200: '#fed7aa',
  300: '#fdba74',
  400: '#fb923c',
  500: '#f97316', // Main
  600: '#ea580c',
  700: '#c2410c',
  800: '#9a3412',
  900: '#7c2d12',
  950: '#431407',
} as const;

/**
 * Secondary color palette (Pink - Creativity & Passion)
 */
export const SECONDARY_COLORS = {
  50: '#fdf4ff',
  100: '#fae8ff',
  200: '#f5d0fe',
  300: '#f0abfc',
  400: '#e879f9',
  500: '#d946ef', // Main
  600: '#c026d3',
  700: '#a21caf',
  800: '#86198f',
  900: '#701a75',
  950: '#4a044e',
} as const;

/**
 * Accent color palette (Purple - Technology & Future)
 */
export const ACCENT_COLORS = {
  50: '#faf5ff',
  100: '#f3e8ff',
  200: '#e9d5ff',
  300: '#d8b4fe',
  400: '#c084fc',
  500: '#a855f7', // Main
  600: '#9333ea',
  700: '#7e22ce',
  800: '#6b21a8',
  900: '#581c87',
  950: '#3b0764',
} as const;

/**
 * Semantic color mapping for common use cases
 */
export const COLORS = {
  primary: {
    light: PRIMARY_COLORS[400],
    main: PRIMARY_COLORS[500],
    dark: PRIMARY_COLORS[600],
    darker: PRIMARY_COLORS[700],
  },
  secondary: {
    light: SECONDARY_COLORS[400],
    main: SECONDARY_COLORS[500],
    dark: SECONDARY_COLORS[600],
    darker: SECONDARY_COLORS[700],
  },
  accent: {
    light: ACCENT_COLORS[400],
    main: ACCENT_COLORS[500],
    dark: ACCENT_COLORS[600],
    darker: ACCENT_COLORS[700],
  },
  background: {
    primary: '#F5F1EA', // Groq light beige
    secondary: '#FFFFFF', // White
    tertiary: '#F9F7F4', // Lighter beige
    dark: '#1a1a1a', // For dark sections (like CTA)
  },
  text: {
    primary: '#1a1a1a', // Dark gray/black
    secondary: '#4a5568', // Medium gray
    tertiary: '#718096', // Light gray
    muted: '#64748b',
  },
} as const;

/**
 * Gradient presets
 */
export const GRADIENTS = {
  groq: 'linear-gradient(135deg, #f97316 0%, #d946ef 50%, #a855f7 100%)',
  primary: 'linear-gradient(to right, #f97316, #ea580c)',
  secondary: 'linear-gradient(to right, #d946ef, #c026d3)',
  accent: 'linear-gradient(to right, #a855f7, #9333ea)',
  vibrant: 'linear-gradient(135deg, #fb923c 0%, #e879f9 50%, #c084fc 100%)',
  radial: 'radial-gradient(circle, #f97316 0%, #d946ef 50%, #a855f7 100%)',
} as const;

// ==================== SPACING TOKENS ====================

/**
 * Spacing scale (follows 4px base grid)
 */
export const SPACING_SCALE = {
  0: '0',
  1: '0.25rem', // 4px
  2: '0.5rem', // 8px
  3: '0.75rem', // 12px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  8: '2rem', // 32px
  10: '2.5rem', // 40px
  12: '3rem', // 48px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  32: '8rem', // 128px
  40: '10rem', // 160px
  48: '12rem', // 192px
  56: '14rem', // 224px
  64: '16rem', // 256px
} as const;

/**
 * Component-specific spacing utilities
 */
export const SPACING = {
  section: 'py-20 md:py-32',
  sectionSm: 'py-12 md:py-20',
  sectionLg: 'py-32 md:py-40',
  container: 'px-4 md:px-6 lg:px-8',
  containerSm: 'px-4 md:px-6',
  containerLg: 'px-6 md:px-8 lg:px-12',
  card: 'p-6 md:p-8',
  cardSm: 'p-4 md:p-6',
  cardLg: 'p-8 md:p-12',
} as const;

// ==================== TYPOGRAPHY TOKENS ====================

/**
 * Font families
 */
export const FONT_FAMILY = {
  sans: 'Inter, system-ui, -apple-system, sans-serif',
  display: 'Outfit, Inter, sans-serif',
  mono: 'Fira Code, monospace',
} as const;

/**
 * Font size scale
 */
export const FONT_SIZE = {
  xs: '0.75rem', // 12px
  sm: '0.875rem', // 14px
  base: '1rem', // 16px
  lg: '1.125rem', // 18px
  xl: '1.25rem', // 20px
  '2xl': '1.5rem', // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
  '5xl': '3rem', // 48px
  '6xl': '3.75rem', // 60px
  '7xl': '4.5rem', // 72px
  '8xl': '6rem', // 96px
  '9xl': '8rem', // 128px
} as const;

/**
 * Font weights
 */
export const FONT_WEIGHT = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

/**
 * Line heights
 */
export const LINE_HEIGHT = {
  none: 1,
  tight: 1.25,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
} as const;

// ==================== ANIMATION TOKENS ====================

/**
 * Animation durations (in milliseconds)
 */
export const ANIMATION_DURATION = {
  instant: 0,
  fast: 150,
  normal: 300,
  slow: 500,
  slower: 700,
  slowest: 1000,
} as const;

/**
 * Animation timing functions
 */
export const ANIMATION_TIMING = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  bounceIn: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  bounceOut: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

/**
 * Transition presets
 */
export const TRANSITIONS = {
  fast: 'all 150ms ease',
  normal: 'all 300ms ease',
  slow: 'all 500ms ease',
  color: 'color 300ms ease',
  transform: 'transform 300ms ease',
  opacity: 'opacity 300ms ease',
  all: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

// ==================== BREAKPOINT TOKENS ====================

/**
 * Responsive breakpoints
 */
export const BREAKPOINTS = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1920px',
} as const;

/**
 * Breakpoint ranges for media queries
 */
export const MEDIA_QUERIES = {
  mobile: `(max-width: ${BREAKPOINTS.md})`,
  tablet: `(min-width: ${BREAKPOINTS.md}) and (max-width: ${BREAKPOINTS.lg})`,
  desktop: `(min-width: ${BREAKPOINTS.lg})`,
  largeDesktop: `(min-width: ${BREAKPOINTS.xl})`,
} as const;

// ==================== SHADOW TOKENS ====================

/**
 * Box shadow presets
 */
export const SHADOWS = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  glowSm: '0 0 10px rgba(249, 115, 22, 0.3)',
  glowMd: '0 0 20px rgba(217, 70, 239, 0.4)',
  glowLg: '0 0 30px rgba(168, 85, 247, 0.5)',
  glowXl: '0 0 40px rgba(249, 115, 22, 0.6), 0 0 60px rgba(168, 85, 247, 0.4)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
} as const;

// ==================== Z-INDEX TOKENS ====================

/**
 * Z-index scale for layering
 */
export const Z_INDEX = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  fixed: 30,
  modalBackdrop: 40,
  modal: 50,
  popover: 60,
  tooltip: 70,
  notification: 80,
  max: 9999,
} as const;

// ==================== BORDER TOKENS ====================

/**
 * Border radius scale
 */
export const BORDER_RADIUS = {
  none: '0',
  sm: '0.125rem', // 2px
  base: '0.25rem', // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem', // 8px
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  '4xl': '2rem', // 32px
  full: '9999px',
} as const;

/**
 * Border width scale
 */
export const BORDER_WIDTH = {
  0: '0',
  DEFAULT: '1px',
  2: '2px',
  4: '4px',
  8: '8px',
} as const;

// ==================== COMPONENT VARIANTS ====================

/**
 * Button size variants
 */
export const BUTTON_SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-10 py-5 text-xl',
} as const;

/**
 * Input size variants
 */
export const INPUT_SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-5 py-3 text-lg',
} as const;

// ==================== UTILITY EXPORTS ====================

/**
 * Export all tokens for easy import
 */
export const DESIGN_TOKENS = {
  colors: COLORS,
  gradients: GRADIENTS,
  spacing: SPACING,
  typography: {
    fontFamily: FONT_FAMILY,
    fontSize: FONT_SIZE,
    fontWeight: FONT_WEIGHT,
    lineHeight: LINE_HEIGHT,
  },
  animation: {
    duration: ANIMATION_DURATION,
    timing: ANIMATION_TIMING,
    transitions: TRANSITIONS,
  },
  breakpoints: BREAKPOINTS,
  shadows: SHADOWS,
  zIndex: Z_INDEX,
  borderRadius: BORDER_RADIUS,
  borderWidth: BORDER_WIDTH,
} as const;

export default DESIGN_TOKENS;
