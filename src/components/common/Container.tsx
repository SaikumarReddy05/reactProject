import { ReactNode } from 'react';
import { SPACING } from '../../constants/theme';

/**
 * Container component for consistent spacing and max-width
 */

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

const Container = ({ children, className = '' }: ContainerProps) => {
  return <div className={`max-w-7xl mx-auto ${SPACING.container} ${className}`}>{children}</div>;
};

export default Container;
