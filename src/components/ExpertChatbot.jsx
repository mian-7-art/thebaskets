import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QUICK_PILLS = [
  "Do you offer free shipping?",
  "What sizes does the P-12 come in?",
  "Tell me about Velvet lining finishes",
  "Where is Raja Center located?",
];

export default function ExpertChatbot({ products }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Greetings. I am THE BASKETS Concierge. Ask me anything about our woodcraft creations, dimensions, materials, or custom velvet finishes."
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    // Generate bot reply after a small realistic delay
    setTimeout(() => {
      const response = generateBotResponse(text);
      setMessages(prev => [...prev, { sender: 'bot', text: response }]);
    }, 600);
  };

  const generateBotResponse = (input) => {
    const query = input.toLowerCase().trim();

    // Shipping info
    if (query.includes('shipping') || query.includes('delivery') || query.includes('charges')) {
      return "We deliver nationwide across Pakistan. Standard delivery is calculated at checkout, but we offer complimentary shipping on orders above Rs. 15,000. Custom orders take 7-10 working days.";
    }

    // Location / Raja center info
    if (query.includes('raja center') || query.includes('gulberg') || query.includes('location') || query.includes('where')) {
      return "Our display atelier and pickup hub is located at Raja Center, Main Boulevard, Gulberg II, Lahore. You are welcome to visit or coordinate order pickups directly with us.";
    }

    // Velvet finishes
    if (query.includes('velvet') || query.includes('valvet') || query.includes('lining') || query.includes('fabric')) {
      return "Our signature Velvet Wooden Trays (like the P-40) feature an ultra-soft, premium imported velvet lining that protects your fine decanters, jewelry, or perfumes from scratches. It is easy to clean using a soft lint brush.";
    }

    // Size queries
    if (query.includes('size') || query.includes('dimension') || query.includes('cm') || query.includes('height')) {
      // Find products matching size keywords
      const p12 = products.find(p => p.title.toLowerCase().includes('p-12'));
      const p40 = products.find(p => p.title.toLowerCase().includes('p-40'));
      
      let reply = "Our standard dimensions range from compact 14x14 cm gift inserts to generous 60x45 cm serving platters. ";
      if (query.includes('p-12') && p12) {
        reply += `Specifically, the Wooden Tray P-12 comes in the following dimensions: ${p12.sizeVariants.join(', ')}.`;
      } else if (query.includes('p-40') && p40) {
        reply += `The Velvet Wooden Tray P-40 is offered in: ${p40.sizeVariants.join(', ')}.`;
      } else {
        reply += "You can toggle size buttons directly on any item slide to inspect precise dimensions in centimeters.";
      }
      return reply;
    }

    // Finishes or material
    if (query.includes('wood') || query.includes('material') || query.includes('finish') || query.includes('pine') || query.includes('mahogany')) {
      return "We construct our products from premium seasoned Pine wood and Mahogany. They are finished with organic wax polishes to highlight the natural wood grains, ensuring water resistance and long-lasting structural integrity.";
    }

    // Dynamic keyword matching vector for products in catalog
    const matchedProducts = products.filter(p => 
      query.includes(p.title.toLowerCase()) || 
      query.includes(p.handle) || 
      (p.categories && p.categories.some(cat => query.includes(cat.toLowerCase())))
    );

    if (matchedProducts.length > 0) {
      const topP = matchedProducts[0];
      return `I found the "${topP.title}" in our collection. It is catalogued at ${topP.price} and categorized under ${topP.categories.join(', ')}. It features a premium seasoned wood build. ${topP.sizeVariants.length > 0 ? `Sizes: ${topP.sizeVariants.join(', ')}.` : ''}`;
    }

    // Default response
    return "I am a local woodcraft manufacturing expert. Try asking about a specific model (e.g. 'P-12', 'P-40'), our location at Raja Center Gulberg, custom velvet lining options, or delivery timelines.";
  };

  return (
    <div className="fixed bottom-5 right-5 z-[990] flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="w-[330px] h-[450px] bg-stone-950 border border-stone-800 rounded-xl shadow-2xl flex flex-col pointer-events-auto overflow-hidden mb-4"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="p-4 border-b border-stone-800/80 bg-stone-900 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-xs uppercase font-light tracking-widest text-cream-100">Live Concierge</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-stone-500 hover:text-stone-300 transition-colors"
                aria-label="Minimize chat"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="4 14 10 14 10 20" />
                  <polyline points="20 10 14 10 14 4" />
                </svg>
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`chat-bubble ${msg.sender === 'bot' ? 'bot' : 'user'}`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Pills */}
            <div className="px-4 py-2 bg-stone-900/30 overflow-x-auto flex gap-2 border-t border-stone-900 scrollbar-none">
              {QUICK_PILLS.map((pill, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(pill)}
                  className="quick-pill shrink-0"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-stone-850 bg-stone-900 flex gap-2"
            >
              <input
                type="text"
                className="flex-1 bg-stone-950 border border-stone-800 rounded-lg px-3 py-2 text-xs text-cream-100 focus:outline-none focus:border-gold-400 placeholder-stone-600"
                placeholder="Ask about woodcraft, sizes, custom..."
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                className="px-3 rounded-lg flex items-center justify-center transition-colors text-charcoal-900"
                style={{ background: 'var(--color-gold-400)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Trigger Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto w-12 h-12 rounded-full flex items-center justify-center shadow-2xl relative"
        style={{
          background: 'linear-gradient(135deg, var(--color-gold-400) 0%, var(--color-gold-600) 100%)',
          boxShadow: '0 8px 30px rgba(196,162,101,0.3)',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1c1917"
              strokeWidth="2.5"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1c1917"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
