import { motion } from 'framer-motion';
import Button from '../common/Button';
import { MENU_ITEMS, SIMPLE_MENU_ITEMS } from '../../constants/navigation';

/**
 * Mobile menu component with slide-in animation
 */

interface MobileMenuProps {
  onClose: () => void;
}

const MobileMenu = ({ onClose }: MobileMenuProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200"
    >
      <div className="px-4 py-6 space-y-6">
        {/* Menu Sections */}
        {MENU_ITEMS.map((section) => (
          <div key={section.title}>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {section.title}
            </h3>
            <div className="space-y-2">
              {section.items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="block p-3 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="text-gray-900 font-medium">{item.label}</div>
                  {item.description && (
                    <div className="text-sm text-gray-600 mt-1">{item.description}</div>
                  )}
                </a>
              ))}
            </div>
          </div>
        ))}

        {/* Simple Menu Items */}
        <div className="space-y-2">
          {SIMPLE_MENU_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="block p-3 text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <button className="w-full px-6 py-3 text-base font-semibold text-gray-700 hover:text-gray-900 transition-colors">
            Sign In
          </button>
          <Button variant="primary" size="md" className="w-full">
            Get Started
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default MobileMenu;
