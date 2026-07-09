import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

const EASE = [0.16, 1, 0.3, 1];

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    generateWhatsAppLink,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* Cart Panel */}
          <motion.aside
            className="fixed top-0 right-0 h-full z-[999] flex flex-col"
            style={{
              width: 'min(420px, 90vw)',
              background: 'linear-gradient(180deg, #0c0a09 0%, #1c1917 100%)',
              borderLeft: '1px solid rgba(196,162,101,0.1)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-stone-800/50">
              <div className="flex items-center gap-2">
                <p className="text-sm font-light uppercase" style={{ letterSpacing: '0.3em' }}>
                  Shopping Bag
                </p>
                <span className="text-[10px] font-mono text-stone-500">
                  ({items.reduce((sum, item) => sum + item.quantity, 0)})
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 text-stone-500 hover:text-stone-300 transition-colors"
                aria-label="Close cart"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="1" className="mb-4">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                  </svg>
                  <p className="text-xs uppercase tracking-widest">Your bag is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-xs text-gold-400 underline tracking-wider"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <motion.div
                    key={item.key}
                    layout
                    className="flex gap-4 p-3 rounded-lg bg-stone-900/60 border border-stone-800/40 relative group"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    {/* Item Image */}
                    <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-stone-850">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0 pr-6">
                      <h4 className="text-xs font-medium text-cream-100 truncate">{item.title}</h4>
                      {item.size && (
                        <p className="text-[10px] text-stone-500 mt-0.5">Size: {item.size}</p>
                      )}
                      <p className="text-xs text-gold-400 font-serif mt-1">
                        Rs. {item.price.toLocaleString()}
                      </p>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="w-5 h-5 rounded border border-stone-700 flex items-center justify-center text-[10px] text-stone-400 hover:text-stone-200 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono w-6 text-center text-cream-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="w-5 h-5 rounded border border-stone-700 flex items-center justify-center text-[10px] text-stone-400 hover:text-stone-200 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.key)}
                      className="absolute top-3 right-3 text-stone-500 hover:text-red-400 transition-colors"
                      aria-label="Remove item"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="p-5 border-t border-stone-800/60 bg-stone-950/20 space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-stone-400">
                  <span>Subtotal</span>
                  <span className="text-sm font-serif text-cream-100 font-semibold">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-[10px] text-stone-500 leading-normal">
                  Orders are processed and verified via WhatsApp chat. Pickup/delivery logistics coordinates out of Raja Center, Gulberg, Lahore.
                </p>
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3.5 rounded-lg text-xs uppercase font-medium text-charcoal-900 text-center transition-all duration-300 hover:brightness-110 tracking-widest"
                  style={{ background: 'var(--color-gold-400)' }}
                >
                  Checkout via WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
