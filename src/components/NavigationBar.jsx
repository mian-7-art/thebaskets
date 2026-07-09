import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

/**
 * Fixed navigation bar with:
 * - Hamburger menu (left)
 * - Luxury typographic lockup (center, mix-blend-difference)
 * - Cart bag icon with count badge (right)
 */
export default function NavigationBar({ onMenuOpen }) {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-[900] pointer-events-none"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    >
      <div className="flex items-start justify-between px-5 pt-5 md:pt-6">
        {/* Hamburger */}
        <button
          onClick={onMenuOpen}
          className="pointer-events-auto flex flex-col gap-[5px] p-2 group"
          aria-label="Open menu"
          style={{ mixBlendMode: 'difference' }}
        >
          <span className="block w-5 h-[1.5px] bg-white transition-all duration-300 group-hover:w-6" />
          <span className="block w-4 h-[1.5px] bg-white transition-all duration-300 group-hover:w-6" />
          <span className="block w-3 h-[1.5px] bg-white transition-all duration-300 group-hover:w-6" />
        </button>

        {/* Center Logo */}
        <div className="logo-blend text-center select-none absolute left-1/2 -translate-x-1/2 top-5 md:top-6">
          <h1
            className="text-xl md:text-2xl font-light uppercase text-white"
            style={{ letterSpacing: '0.35em', fontFamily: "'Inter', sans-serif" }}
          >
            THE BASKETS
          </h1>
          <span
            className="block mt-0.5 uppercase text-stone-400"
            style={{
              letterSpacing: '0.5em', fontSize: '8px',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            LAHORE, PAKISTAN
          </span>
        </div>

        {/* Cart Bag */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="pointer-events-auto relative p-2"
          aria-label="Open cart"
          style={{ mixBlendMode: 'difference' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {totalItems > 0 && (
            <motion.span
              className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full flex items-center justify-center text-[9px] font-semibold"
              style={{ background: 'var(--color-gold-400)', color: '#1c1917' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
            >
              {totalItems}
            </motion.span>
          )}
        </button>
      </div>
    </motion.header>
  );
}
