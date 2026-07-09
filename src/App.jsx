import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { useProducts } from './hooks/useProducts';
import { CartProvider, useCart } from './contexts/CartContext';
import NavigationBar from './components/NavigationBar';
import MenuDrawer from './components/MenuDrawer';
import CartDrawer from './components/CartDrawer';
import DotNavigation from './components/DotNavigation';
import HeroSection from './components/HeroSection';
import ProductSlide from './components/ProductSlide';
import MasonryCatalog from './components/MasonryCatalog';
import ExpertChatbot from './components/ExpertChatbot';
import LoadingScreen from './components/LoadingScreen';

/**
 * THE BASKETS — Main Application Content
 */
function AppContent() {
  const { products, loading, error } = useProducts();
  const { isCartOpen, setIsCartOpen } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  
  const scrollRef = useRef(null);

  // Find the flagship products for Tier A storytelling slides
  const flagshipProducts = useMemo(() => {
    if (!products.length) return [];
    
    const targets = [
      'velvet tray p-40',
      'wooden tray p-12',
      'rattan basket d-4',
      'masala box k-18'
    ];
    
    return targets
      .map(target => products.find(p => p.title.toLowerCase().includes(target)))
      .filter(Boolean);
  }, [products]);

  // Total snap sections = Hero + Flagships + Catalog + Footer
  const totalSnapSections = 1 + flagshipProducts.length + 1 + 1; // 7 sections

  // Track active section index based on scroll position
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      
      requestAnimationFrame(() => {
        const scrollTop = container.scrollTop;
        const sectionHeight = window.innerHeight;
        const newIndex = Math.round(scrollTop / sectionHeight);
        setActiveIndex(Math.min(newIndex, totalSnapSections - 1));
        ticking = false;
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [totalSnapSections]);

  // Smooth scroll to a section index
  const scrollToSection = useCallback((index) => {
    const container = scrollRef.current;
    if (!container) return;
    
    container.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth',
    });
  }, []);

  // Handle menu drawer links navigation
  const handleMenuNavigate = useCallback((id) => {
    if (id === 'hero-section') {
      scrollToSection(0);
    } else if (id === 'catalog-section') {
      // Catalog section is right after Hero (1) + Flagships (4) = index 5
      scrollToSection(1 + flagshipProducts.length);
    }
  }, [flagshipProducts.length, scrollToSection]);

  const handleOpenChat = useCallback(() => {
    // We can simulate opening the chatbot by targeting the chat trigger
    const chatTrigger = document.querySelector('.chat-trigger-btn');
    if (chatTrigger) {
      chatTrigger.click();
    } else {
      // Alternate fallback
      setIsChatOpen(true);
    }
  }, []);

  if (error) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-stone-950 text-stone-300">
        <div className="text-center px-6">
          <h2 className="font-serif text-2xl mb-4">Unable to load collection</h2>
          <p className="text-sm text-stone-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <LoadingScreen isVisible={loading} />
      
      {!loading && (
        <>
          {/* Top navigation overlay */}
          <NavigationBar onMenuOpen={() => setIsMenuOpen(true)} />
          
          {/* Side navigation menu drawer */}
          <MenuDrawer
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            onNavigate={handleMenuNavigate}
            onOpenChat={handleOpenChat}
          />
          
          {/* Cart Drawer Panel */}
          <CartDrawer />

          {/* Expert Concierge Chatbot */}
          <ExpertChatbot products={products} />
          
          {/* Dot navigation */}
          <DotNavigation
            total={totalSnapSections}
            activeIndex={activeIndex}
            onDotClick={scrollToSection}
          />
          
          <main className="scroll-container" ref={scrollRef}>
            {/* Slide 0: Hero section */}
            <HeroSection />
            
            {/* Slides 1-4: Flagship products storytelling engine */}
            {flagshipProducts.map((product, index) => (
              <ProductSlide
                key={product.id}
                product={product}
                index={index}
              />
            ))}

            {/* Slide 5: Comprehensive Atelier Catalog (Masonry Grid) */}
            <div className="snap-start min-h-screen h-auto overflow-y-auto">
              <MasonryCatalog products={products} />
            </div>
            
            {/* Slide 6: Footer section */}
            <section className="product-section bg-stone-950 relative snap-start">
              <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
                <div
                  className="w-px h-16 mb-8"
                  style={{ background: 'linear-gradient(to bottom, transparent, var(--color-gold-400), transparent)' }}
                />
                
                <h2 className="font-serif text-3xl md:text-5xl text-cream-100 mb-4">
                  Crafted with <span className="italic" style={{ color: 'var(--color-gold-400)' }}>Purpose</span>
                </h2>
                
                <p className="text-sm text-stone-400 font-light max-w-md leading-relaxed mb-8">
                  Every piece in our collection tells a story of artisan heritage, 
                  sustainable woodcraft, and the timeless elegance of handmade goods.
                </p>
                
                <div className="flex flex-col items-center gap-1">
                  <p className="uppercase font-light text-stone-500" style={{ letterSpacing: '0.4em', fontSize: '9px' }}>
                    THE BASKETS
                  </p>
                  <p className="uppercase text-stone-600" style={{ letterSpacing: '0.6em', fontSize: '8px' }}>
                    LAHORE, PAKISTAN
                  </p>
                </div>
                
                <p className="mt-6 text-[10px] text-stone-700" style={{ letterSpacing: '0.1em' }}>
                  © {new Date().getFullYear()} The Baskets. All rights reserved.
                </p>
              </div>
            </section>
          </main>
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
