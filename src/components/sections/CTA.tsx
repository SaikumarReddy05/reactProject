import { motion } from 'framer-motion';
import Button from '../common/Button';
import Container from '../common/Container';
import { SPACING } from '../../constants/theme';

/**
 * Call-to-action section component
 */

const CTA = () => {
  return (
    <section className={`relative ${SPACING.section} bg-white`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-500 via-accent-500 to-secondary-500 p-1"
        >
          <div className="bg-gray-900 rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Join thousands of developers building amazing landing pages with our platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg">
                Start Building Now
              </Button>
              <button className="px-8 py-4 text-lg font-semibold text-white hover:text-gray-200 transition-colors">
                Talk to Sales
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;
