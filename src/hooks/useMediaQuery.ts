import { useState, useEffect } from "react";
import { BREAKPOINTS } from "../constants/theme";

/**
 * Custom hook for responsive design
 * Returns current breakpoint and media query matches
 *
 * @example
 * const { isMobile, isTablet, isDesktop } = useMediaQuery();
 */

export const useMediaQuery = () => {
  const [matches, setMatches] = useState({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isLargeDesktop: false,
  });

  useEffect(() => {
    const mediaQueries = {
      isMobile: window.matchMedia(`(max-width: ${BREAKPOINTS.md})`),
      isTablet: window.matchMedia(
        `(min-width: ${BREAKPOINTS.md}) and (max-width: ${BREAKPOINTS.lg})`,
      ),
      isDesktop: window.matchMedia(`(min-width: ${BREAKPOINTS.lg})`),
      isLargeDesktop: window.matchMedia(`(min-width: ${BREAKPOINTS.xl})`),
    };

    const updateMatches = () => {
      setMatches({
        isMobile: mediaQueries.isMobile.matches,
        isTablet: mediaQueries.isTablet.matches,
        isDesktop: mediaQueries.isDesktop.matches,
        isLargeDesktop: mediaQueries.isLargeDesktop.matches,
      });
    };

    // Initial check
    updateMatches();

    // Add listeners
    Object.values(mediaQueries).forEach((mq) => {
      mq.addEventListener("change", updateMatches);
    });

    // Cleanup
    return () => {
      Object.values(mediaQueries).forEach((mq) => {
        mq.removeEventListener("change", updateMatches);
      });
    };
  }, []);

  return matches;
};
