import { ReactNode } from 'react';
import { motion } from 'framer-motion';

/**
 * Card component with hover effects
 */

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`bg-gray-50 border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
