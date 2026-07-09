import { motion } from 'framer-motion';

/**
 * Full-screen hero intro section.
 * First scroll-snap section before products begin.
 */
export default function HeroSection() {
  return (
    <section className="product-section bg-charcoal-950 relative" id="hero-section">
      {/* Background grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/50 to-stone-950" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 max-w-3xl mx-auto">
        {/* Decorative line */}
        <motion.div
          className="w-px h-20 mb-8"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--color-gold-400), transparent)' }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        
        {/* Subtitle */}
        <motion.p
          className="uppercase font-light mb-4"
          style={{
            letterSpacing: '0.5em',
            fontSize: '10px',
            color: 'var(--color-gold-400)',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          ARTISAN COLLECTION
        </motion.p>
        
        {/* Main heading */}
        <motion.h2
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-normal leading-tight text-cream-100 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Handcrafted <br />
          <span className="italic" style={{ color: 'var(--color-gold-400)' }}>with Soul</span>
        </motion.h2>
        
        {/* Description */}
        <motion.p
          className="text-sm md:text-base font-light leading-relaxed max-w-lg text-stone-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Premium wooden trays, baskets, and luxury home décor — 
          each piece meticulously crafted by artisans in Lahore, Pakistan.
        </motion.p>
        
        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <p 
            className="uppercase font-light"
            style={{ letterSpacing: '0.3em', fontSize: '9px', color: 'rgba(168,162,158,0.5)' }}
          >
            Scroll to explore
          </p>
          <motion.div
            className="w-px h-8"
            style={{ background: 'rgba(196, 162, 101, 0.3)' }}
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
