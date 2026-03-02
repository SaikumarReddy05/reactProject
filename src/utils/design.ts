/**
 * Design System Utilities
 * Helper functions for working with design tokens
 */

import {
  GRADIENTS,
  SPACING_SCALE,
  BREAKPOINTS,
  ANIMATION_DURATION,
  SHADOWS,
  Z_INDEX,
  BORDER_RADIUS,
} from '../constants/theme';

/**
 * Generate a CSS variable string for colors
 * @param color - Color value
 * @returns CSS var() string
 */
export const toCSSVar = (color: string): string => {
  return `var(--color-${color}, ${color})`;
};

/**
 * Create a media query string
 * @param breakpoint - Breakpoint key
 * @param type - 'min' or 'max'
 * @returns Media query string
 */
export const mediaQuery = (
  breakpoint: keyof typeof BREAKPOINTS,
  type: 'min' | 'max' = 'min'
): string => {
  return `@media (${type}-width: ${BREAKPOINTS[breakpoint]})`;
};

/**
 * Convert milliseconds to seconds for CSS
 * @param ms - Milliseconds
 * @returns Seconds string with 's' suffix
 */
export const msToSeconds = (ms: number): string => {
  return `${ms / 1000}s`;
};

/**
 * Get spacing value from scale
 * @param scale - Spacing scale number
 * @returns Spacing value
 */
export const getSpacing = (scale: keyof typeof SPACING_SCALE): string => {
  return SPACING_SCALE[scale];
};

/**
 * Generate gradient CSS string
 * @param gradientKey - Key from GRADIENTS constant
 * @returns CSS gradient string
 */
export const getGradient = (gradientKey: keyof typeof GRADIENTS): string => {
  return GRADIENTS[gradientKey];
};

/**
 * Generate box shadow CSS string
 * @param shadowKey - Key from SHADOWS constant
 * @returns CSS box-shadow string
 */
export const getShadow = (shadowKey: keyof typeof SHADOWS): string => {
  return SHADOWS[shadowKey];
};

/**
 * Get z-index value
 * @param layer - Layer name
 * @returns Z-index number
 */
export const getZIndex = (layer: keyof typeof Z_INDEX): number => {
  return Z_INDEX[layer];
};

/**
 * Get border radius value
 * @param size - Border radius size
 * @returns Border radius value
 */
export const getBorderRadius = (size: keyof typeof BORDER_RADIUS): string => {
  return BORDER_RADIUS[size];
};

/**
 * Generate transition string
 * @param property - CSS property to transition
 * @param duration - Duration key from ANIMATION_DURATION
 * @param timing - Timing function
 * @returns CSS transition string
 */
export const transition = (
  property: string = 'all',
  duration: keyof typeof ANIMATION_DURATION = 'normal',
  timing: string = 'ease'
): string => {
  return `${property} ${msToSeconds(ANIMATION_DURATION[duration])} ${timing}`;
};

/**
 * Clamp value between min and max
 * @param value - Value to clamp
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Clamped value
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Generate responsive font size using clamp
 * @param minSize - Minimum size in rem
 * @param maxSize - Maximum size in rem
 * @param preferredSize - Preferred viewport-based size
 * @returns CSS clamp() string
 */
export const responsiveFontSize = (
  minSize: number,
  maxSize: number,
  preferredSize: string = '5vw'
): string => {
  return `clamp(${minSize}rem, ${preferredSize}, ${maxSize}rem)`;
};

/**
 * Generate color with opacity
 * @param hexColor - Hex color string
 * @param opacity - Opacity value (0-1)
 * @returns RGBA color string
 */
export const withOpacity = (hexColor: string, opacity: number): string => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

/**
 * Get contrasting text color (black or white) based on background
 * @param hexColor - Background hex color
 * @returns 'white' or 'black'
 */
export const getContrastText = (hexColor: string): 'white' | 'black' => {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance > 0.5 ? 'black' : 'white';
};

/**
 * Debounce function for performance optimization
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function for performance optimization
 * @param func - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled function
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Check if device prefers reduced motion
 * @returns boolean
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get viewport dimensions
 * @returns Object with width and height
 */
export const getViewport = (): { width: number; height: number } => {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }

  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
};

/**
 * Check if viewport is at specific breakpoint
 * @param breakpoint - Breakpoint key
 * @returns boolean
 */
export const isBreakpoint = (breakpoint: keyof typeof BREAKPOINTS): boolean => {
  if (typeof window === 'undefined') return false;

  const width = window.innerWidth;
  const breakpointValue = parseInt(BREAKPOINTS[breakpoint]);

  return width >= breakpointValue;
};

/**
 * Export all utilities
 */
export const designUtils = {
  toCSSVar,
  mediaQuery,
  msToSeconds,
  getSpacing,
  getGradient,
  getShadow,
  getZIndex,
  getBorderRadius,
  transition,
  clamp,
  responsiveFontSize,
  withOpacity,
  getContrastText,
  debounce,
  throttle,
  prefersReducedMotion,
  getViewport,
  isBreakpoint,
};

export default designUtils;
