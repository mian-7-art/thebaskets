import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

/**
 * Full-screen product showcase slide.
 * Each product gets its own viewport section with:
 * - Alternating dark/light backgrounds
 * - Animated typography column
 * - Image gallery with thumbnails
 * - Size variant chips
 * - Price display with tier handling
 * - Real-time add to cart functionality
 */

const EASE_LUXURY = [0.16, 1, 0.3, 1];

export default function ProductSlide({ product, index }) {
  const { addItem } = useCart();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeSize, setActiveSize] = useState(0);

  // Alternate between dark and light themes
  const isDark = index % 2 === 0;
  const bgClass = isDark ? 'bg-stone-900' : 'bg-stone-100';
  const textClass = isDark ? 'text-stone-100' : 'text-stone-900';
  const subtextClass = isDark ? 'text-stone-400' : 'text-stone-500';
  const borderClass = isDark ? 'border-stone-700/30' : 'border-stone-300/50';
  const chipBorder = isDark ? 'border-stone-500/40' : 'border-stone-400/40';

  const activeImage = product.images[activeImageIdx] || product.images[0];

  const handleThumbnailClick = useCallback((idx) => {
    setActiveImageIdx(idx);
  }, []);

  const handleAddToCart = () => {
    if (!product.available) return;
    const selectedSize = product.sizeVariants[activeSize] || '';
    addItem(product, selectedSize);
  };

  return (
    <section
      className={`product-section ${bgClass} ${textClass}`}
      id={`product-${product.id}`}
      data-product-index={index}
    >
      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {/* Main content grid */}
      <div className="relative z-10 w-full h-full flex items-center px-6 md:px-12 lg:px-20 max-w-[1400px] mx-auto py-20 lg:py-0 overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          
          {/* ─── LEFT: Typography Column ─── */}
          <motion.div
            className="flex flex-col justify-center order-2 lg:order-1 min-h-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
          >
            {/* Product counter & categories */}
            <div className="flex items-center gap-3 mb-3 lg:mb-6">
              <span 
                className="product-counter text-xs"
                style={{ color: 'var(--color-gold-400)', letterSpacing: '0.1em' }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="h-px flex-1 max-w-[40px]" style={{ background: 'var(--color-gold-400)', opacity: 0.4 }} />
              <div className="flex gap-2 flex-wrap">
                {product.categories.slice(0, 3).map((cat) => (
                  <span
                    key={cat}
                    className={`text-[9px] uppercase ${subtextClass}`}
                    style={{ letterSpacing: '0.15em' }}
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Product title */}
            <motion.h2
              className="font-serif text-2xl md:text-4xl lg:text-5xl font-normal leading-tight mb-3 lg:mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE_LUXURY }}
            >
              {product.title}
            </motion.h2>

            {/* Description — hidden on very small screens, truncated on medium */}
            <motion.p
              className={`text-xs md:text-[13px] font-light leading-relaxed mb-4 lg:mb-6 max-w-md ${subtextClass} line-clamp-3 lg:line-clamp-none`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE_LUXURY }}
            >
              {product.description}
            </motion.p>

            {/* Features — hidden on mobile, show first 4 on desktop */}
            {product.features.length > 0 && (
              <motion.ul
                className="feature-list mb-4 lg:mb-6 max-w-md hidden lg:block"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.35, ease: EASE_LUXURY }}
              >
                {product.features.slice(0, 4).map((feat, i) => (
                  <li key={i} className={subtextClass}>{feat}</li>
                ))}
              </motion.ul>
            )}

            {/* Size variants */}
            {product.sizeVariants.length > 0 && (
              <motion.div
                className="mb-4 lg:mb-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4, ease: EASE_LUXURY }}
              >
                <p
                  className={`text-[10px] uppercase mb-2 lg:mb-3 ${subtextClass}`}
                  style={{ letterSpacing: '0.2em' }}
                >
                  Dimensions (cm)
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizeVariants.map((size, i) => (
                    <button
                      key={i}
                      className={`size-chip ${chipBorder} ${i === activeSize ? 'active' : ''}`}
                      onClick={() => setActiveSize(i)}
                      style={{ borderColor: i === activeSize ? 'var(--color-gold-400)' : undefined }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Price & availability & Add to Cart button */}
            <motion.div
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 lg:pt-4 border-t ${borderClass}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.5, ease: EASE_LUXURY }}
            >
              <div className="flex items-center justify-between sm:justify-start gap-4">
                <div>
                  <span className="price-badge text-xl md:text-2xl lg:text-3xl block">
                    {product.price}
                  </span>
                  {product.isPremiumAnomaly && (
                    <span
                      className={`block text-[10px] mt-1 ${subtextClass}`}
                      style={{ letterSpacing: '0.1em' }}
                    >
                      SET OF {product.sizeVariants.length} PIECES
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={`availability-dot ${product.available ? 'in-stock' : 'out-of-stock'}`} />
                  <span
                    className={`text-[10px] uppercase ${subtextClass}`}
                    style={{ letterSpacing: '0.15em' }}
                  >
                    {product.available ? 'In Stock' : 'Made to Order'}
                  </span>
                </div>
              </div>

              {/* Add to Cart button or Sold Out button */}
              <div className="w-full sm:w-auto">
                {product.available ? (
                  <button
                    onClick={handleAddToCart}
                    className={`w-full sm:px-8 py-3.5 sm:py-3 rounded-lg text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:brightness-110 active:scale-[0.98] ${
                      isDark 
                        ? 'bg-[var(--color-gold-400)] text-stone-900' 
                        : 'bg-stone-900 text-stone-100 hover:bg-stone-800'
                    }`}
                  >
                    Add to Bag
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full sm:px-8 py-3.5 sm:py-3 rounded-lg text-xs uppercase tracking-widest font-medium bg-stone-500/20 text-stone-500 border border-stone-700/20 cursor-not-allowed opacity-60 text-center"
                  >
                    Sold Out
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* ─── RIGHT: Image Column ─── */}
          <motion.div
            className="flex flex-col items-center justify-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE_LUXURY }}
          >
            {/* Main image — responsive sizing */}
            <div className="product-image-wrapper w-full max-w-[280px] md:max-w-[380px] lg:max-w-[480px] aspect-square relative">
              {activeImage && (
                <motion.img
                  key={activeImage.id}
                  src={activeImage.src}
                  alt={product.title}
                  className="w-full h-full object-cover rounded"
                  loading="lazy"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />
              )}
              
              {/* Price tag overlay on mobile */}
              <div 
                className="absolute top-3 right-3 lg:hidden px-2.5 py-1 rounded-full backdrop-blur-md"
                style={{
                  background: isDark ? 'rgba(28,25,23,0.7)' : 'rgba(245,240,234,0.7)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-serif)',
                }}
              >
                {product.price}
              </div>
            </div>

            {/* Thumbnail strip */}
            {product.images.length > 1 && (
              <motion.div
                className="thumbnail-strip mt-3 lg:mt-4 max-w-[480px] w-full justify-center"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.3, ease: EASE_LUXURY }}
              >
                {product.images.slice(0, 6).map((img, i) => (
                  <button
                    key={img.id}
                    className={`thumbnail-btn ${i === activeImageIdx ? 'active' : ''}`}
                    onClick={() => handleThumbnailClick(i)}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img
                      src={img.src}
                      alt={`${product.title} view ${i + 1}`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
