import { motion } from 'framer-motion';

/**
 * Floating luxury logo with mix-blend-difference.
 * Text dynamically flips between white/black as background changes.
 */
export default function FloatingLogo() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[999] pointer-events-none flex justify-center pt-6 md:pt-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    >
      <div className="logo-blend text-center select-none">
        <h1
          className="text-2xl md:text-3xl font-light uppercase"
          style={{
            letterSpacing: '0.4em',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          THE BASKETS
        </h1>
        <p
          className="mt-1 uppercase"
          style={{
            letterSpacing: '0.6em',
            fontSize: '9px',
            color: 'rgba(168, 162, 158, 1)',
            fontFamily: "'Inter', sans-serif",
          }}
        >
          LAHORE, PAKISTAN
        </p>
      </div>
    </motion.header>
  );
}
