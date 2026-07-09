import { motion } from 'framer-motion';

/**
 * Side dot navigation for scroll-snap sections.
 * Shows current position in the product catalog.
 */
export default function DotNavigation({ total, activeIndex, onDotClick }) {
  if (total <= 1) return null;

  // Only show a subset of dots if there are many products
  const maxDots = 20;
  const showDots = total <= maxDots;

  return (
    <nav className="dot-nav" aria-label="Product navigation">
      {showDots ? (
        Array.from({ length: total }, (_, i) => (
          <motion.button
            key={i}
            className={`dot-nav-item ${i === activeIndex ? 'active' : ''}`}
            onClick={() => onDotClick(i)}
            aria-label={`Go to product ${i + 1}`}
            whileHover={{ scale: 1.4 }}
            whileTap={{ scale: 0.9 }}
          />
        ))
      ) : (
        <>
          {/* Show first dot, current area, last dot with progress indicator */}
          <div className="flex flex-col items-center gap-1">
            <motion.button
              className={`dot-nav-item ${activeIndex === 0 ? 'active' : ''}`}
              onClick={() => onDotClick(0)}
              aria-label="Go to first product"
              whileHover={{ scale: 1.4 }}
            />
            
            {/* Progress bar */}
            <div className="w-[3px] h-16 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <motion.div
                className="w-full rounded-full"
                style={{ background: 'var(--color-gold-400)' }}
                animate={{ height: `${((activeIndex) / (total - 1)) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            
            <motion.button
              className={`dot-nav-item ${activeIndex === total - 1 ? 'active' : ''}`}
              onClick={() => onDotClick(total - 1)}
              aria-label="Go to last product"
              whileHover={{ scale: 1.4 }}
            />
          </div>
          
          {/* Current position indicator */}
          <div 
            className="text-center mt-2"
            style={{ 
              fontSize: '9px', 
              letterSpacing: '0.1em',
              color: 'var(--color-gold-400)',
              fontFamily: 'var(--font-serif)',
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')}
            <span style={{ opacity: 0.4 }}> / {String(total).padStart(2, '0')}</span>
          </div>
        </>
      )}
    </nav>
  );
}
