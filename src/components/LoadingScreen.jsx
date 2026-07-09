import { motion, AnimatePresence } from 'framer-motion';

/**
 * Luxury loading screen that fades out once data is ready.
 */
export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: '#0c0a09' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="text-center">
            {/* Animated logo */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1
                className="text-xl font-light uppercase text-cream-100"
                style={{ letterSpacing: '0.4em' }}
              >
                THE BASKETS
              </h1>
              <p
                className="mt-1 uppercase text-stone-500"
                style={{ letterSpacing: '0.6em', fontSize: '8px' }}
              >
                LAHORE, PAKISTAN
              </p>
            </motion.div>
            
            {/* Loading bar */}
            <motion.div
              className="mt-8 mx-auto w-32 h-px overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            >
              <motion.div
                className="h-full"
                style={{ background: 'var(--color-gold-400)' }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
