import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../contexts/CartContext';

const EASE_LUXURY = [0.16, 1, 0.3, 1];

export default function MasonryCatalog({ products }) {
  const { addItem } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSizes, setActiveSizes] = useState({}); // productId -> sizeIndex

  // Extract all categories dynamically from products
  const categories = useMemo(() => {
    const list = new Set(['All']);
    products.forEach(p => {
      p.categories.forEach(cat => list.add(cat));
    });
    return Array.from(list);
  }, [products]);

  // Filter products based on search and category
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === 'All' || 
        p.categories.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleSizeSelect = (productId, index) => {
    setActiveSizes(prev => ({ ...prev, [productId]: index }));
  };

  const handleAddToCart = (product) => {
    const selectedSizeIdx = activeSizes[product.id] || 0;
    const selectedSize = product.sizeVariants[selectedSizeIdx] || '';
    addItem(product, selectedSize);
  };

  return (
    <section id="catalog-section" className="bg-stone-950 text-stone-100 py-24 px-6 md:px-12 lg:px-20 min-h-screen">
      <div className="max-w-[1400px] mx-auto space-y-12">
        {/* Title */}
        <div className="text-center space-y-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400">Complete Archive</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light">The Atelier Catalog</h2>
          <div className="w-12 h-px bg-gold-400/40 mx-auto" />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center pb-8 border-b border-stone-900">
          {/* Search Input */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search collections..."
              className="input-luxury pr-10"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <svg
              className="absolute right-3.5 top-3.5 text-stone-500 pointer-events-none"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>

          {/* Dynamic Category Chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Masonry */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 opacity-40">
            <p className="text-sm tracking-widest">No items found matching your filters</p>
          </div>
        ) : (
          <div className="catalog-grid">
            <AnimatePresence>
              {filteredProducts.map(p => {
                const currentSizeIdx = activeSizes[p.id] || 0;
                
                return (
                  <motion.article
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, ease: EASE_LUXURY }}
                    className="catalog-card bg-stone-900/40 border border-stone-900/60 p-4 flex flex-col group"
                  >
                    {/* Image Box */}
                    <div className="w-full aspect-square overflow-hidden rounded-lg bg-stone-850 relative">
                      <img
                        src={p.images[0]?.src}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      {/* Price Badge Overlay */}
                      <span className="absolute top-3 right-3 text-xs font-serif px-2.5 py-1 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-800/40 text-cream-100">
                        {p.price}
                      </span>
                    </div>

                    {/* Details Box */}
                    <div className="mt-4 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          {p.categories.slice(0, 2).map(cat => (
                            <span key={cat} className="text-[9px] uppercase tracking-wider text-stone-500">
                              {cat}
                            </span>
                          ))}
                        </div>
                        <h3 className="text-sm font-medium text-cream-100 group-hover:text-gold-400 transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-2">
                          {p.description}
                        </p>
                      </div>

                      {/* Size Variant Chips inside card */}
                      {p.sizeVariants.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-[9px] uppercase tracking-wider text-stone-500">Select Size</p>
                          <div className="flex flex-wrap gap-1.5">
                            {p.sizeVariants.map((size, idx) => (
                              <button
                                key={size}
                                onClick={() => handleSizeSelect(p.id, idx)}
                                className={`px-2 py-1 border rounded text-[9px] tracking-wide transition-all ${
                                  idx === currentSizeIdx
                                    ? 'bg-gold-400/10 border-gold-400 text-gold-400 font-medium'
                                    : 'border-stone-800 text-stone-500 hover:border-stone-700'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Actions Footer */}
                      <div className="pt-2">
                        {p.available ? (
                          <button
                            onClick={() => handleAddToCart(p)}
                            className="w-full py-2.5 rounded-lg text-[10px] uppercase font-medium bg-transparent border border-stone-800 hover:border-gold-400 hover:bg-gold-400 hover:text-charcoal-900 transition-all duration-300 tracking-wider"
                          >
                            Add to Bag
                          </button>
                        ) : (
                          <button
                            disabled
                            className="w-full py-2.5 rounded-lg text-[10px] uppercase font-medium bg-stone-900/40 text-stone-600 border border-stone-900 cursor-not-allowed text-center"
                          >
                            Sold Out
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
