import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS } from '../../constants/navigation';

/**
 * Dropdown menu component with smooth animations
 * Inspired by Together.ai's dropdown design
 */

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span>Products</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-80 bg-white backdrop-blur-lg rounded-xl shadow-xl border border-gray-200 overflow-hidden"
          >
            <div className="p-4">
              {MENU_ITEMS.map((section) => (
                <div key={section.title} className="mb-4 last:mb-0">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="block p-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 group"
                      >
                        <div className="text-gray-900 font-medium group-hover:text-primary-600 transition-colors">
                          {item.label}
                        </div>
                        {item.description && (
                          <div className="text-sm text-gray-600 mt-1">{item.description}</div>
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
