import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

const NAV_LINKS = [
  { label: 'Home Experience', id: 'hero-section' },
  { label: 'Complete Catalog', id: 'catalog-section' },
  { label: 'Account Login Console', id: 'account' },
  { label: 'Live Concierge Hub', id: 'concierge' },
];

export default function MenuDrawer({ isOpen, onClose, onNavigate, onOpenChat }) {
  const [showAccount, setShowAccount] = useState(false);
  const [accountView, setAccountView] = useState('login'); // 'login' | 'profile'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleNav = (link) => {
    if (link.id === 'account') {
      setShowAccount(true);
      return;
    }
    if (link.id === 'concierge') {
      onClose();
      onOpenChat?.();
      return;
    }
    onClose();
    onNavigate?.(link.id);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setAccountView('profile');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => { onClose(); setShowAccount(false); setAccountView('login'); }}
          />

          {/* Drawer Panel */}
          <motion.aside
            className="fixed top-0 left-0 h-full z-[999] flex flex-col"
            style={{
              width: 'min(320px, 85vw)',
              background: 'linear-gradient(180deg, #0c0a09 0%, #1c1917 100%)',
              borderRight: '1px solid rgba(196,162,101,0.1)',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-stone-800/50">
              <div>
                <p className="text-sm font-light uppercase" style={{ letterSpacing: '0.3em' }}>
                  Menu
                </p>
              </div>
              <button onClick={() => { onClose(); setShowAccount(false); setAccountView('login'); }}
                className="p-1 text-stone-500 hover:text-stone-300 transition-colors"
                aria-label="Close menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <AnimatePresence mode="wait">
              {!showAccount ? (
                <motion.nav
                  key="nav"
                  className="flex-1 flex flex-col py-8 px-5 gap-1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {NAV_LINKS.map((link, i) => (
                    <motion.button
                      key={link.id}
                      onClick={() => handleNav(link)}
                      className="text-left py-3.5 text-stone-300 hover:text-cream-100 transition-colors group flex items-center gap-3"
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08, duration: 0.4, ease: EASE }}
                    >
                      <span className="w-5 h-px bg-stone-700 group-hover:bg-gold-400 group-hover:w-8 transition-all duration-300" />
                      <span className="text-sm font-light" style={{ letterSpacing: '0.06em' }}>
                        {link.label}
                      </span>
                    </motion.button>
                  ))}
                </motion.nav>
              ) : (
                /* Account Panel */
                <motion.div
                  key="account"
                  className="flex-1 flex flex-col py-6 px-5 overflow-y-auto"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    onClick={() => { setShowAccount(false); setAccountView('login'); }}
                    className="flex items-center gap-2 text-stone-500 hover:text-stone-300 text-xs mb-6 transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                    Back
                  </button>

                  <AnimatePresence mode="wait">
                    {accountView === 'login' ? (
                      <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <h3 className="font-serif text-xl mb-1">Welcome Back</h3>
                        <p className="text-[11px] text-stone-500 mb-6" style={{ letterSpacing: '0.05em' }}>
                          Sign in to your account
                        </p>
                        <form onSubmit={handleLogin} className="flex flex-col gap-4">
                          <div>
                            <label className="block text-[10px] uppercase text-stone-500 mb-1.5"
                              style={{ letterSpacing: '0.15em' }}>Email</label>
                            <input
                              type="email" className="input-luxury"
                              placeholder="you@example.com"
                              value={email} onChange={e => setEmail(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase text-stone-500 mb-1.5"
                              style={{ letterSpacing: '0.15em' }}>Password</label>
                            <input
                              type="password" className="input-luxury"
                              placeholder="••••••••"
                              value={password} onChange={e => setPassword(e.target.value)}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="checkbox" checked={remember}
                                onChange={e => setRemember(e.target.checked)}
                                className="w-3.5 h-3.5 rounded border-stone-600 accent-[var(--color-gold-400)]" />
                              <span className="text-[11px] text-stone-400">Remember me</span>
                            </label>
                            <button type="button" className="text-[11px] text-gold-400 hover:underline">
                              Forgot Password?
                            </button>
                          </div>
                          <button
                            type="submit"
                            className="mt-2 py-3 rounded-lg text-xs uppercase font-medium text-charcoal-900 transition-all duration-300 hover:brightness-110"
                            style={{ letterSpacing: '0.15em', background: 'var(--color-gold-400)' }}
                          >
                            Sign In
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-serif"
                            style={{ background: 'var(--color-gold-400)', color: '#1c1917' }}>
                            TB
                          </div>
                          <div>
                            <p className="text-sm font-medium text-cream-100">The Baskets</p>
                            <p className="text-[10px] text-stone-500">Premium Member</p>
                          </div>
                        </div>

                        <h4 className="text-[10px] uppercase text-stone-500 mb-3" style={{ letterSpacing: '0.2em' }}>
                          Recent Orders
                        </h4>
                        {[
                          { id: 'TB-2026-0847', status: 'Delivered', date: 'Jul 5, 2026' },
                          { id: 'TB-2026-0821', status: 'In Transit', date: 'Jul 2, 2026' },
                          { id: 'TB-2026-0795', status: 'Processing', date: 'Jun 28, 2026' },
                        ].map((order) => (
                          <div key={order.id} className="flex items-center justify-between py-3 border-b border-stone-800/50">
                            <div>
                              <p className="text-xs font-mono text-cream-100">{order.id}</p>
                              <p className="text-[10px] text-stone-500 mt-0.5">{order.date}</p>
                            </div>
                            <span className={`text-[9px] uppercase px-2 py-1 rounded-full ${
                              order.status === 'Delivered'
                                ? 'bg-emerald-900/30 text-emerald-400'
                                : order.status === 'In Transit'
                                  ? 'bg-amber-900/30 text-amber-400'
                                  : 'bg-stone-800/50 text-stone-400'
                            }`} style={{ letterSpacing: '0.1em' }}>
                              {order.status}
                            </span>
                          </div>
                        ))}

                        <div className="mt-5 p-3 rounded-lg" style={{ background: 'rgba(196,162,101,0.06)', border: '1px solid rgba(196,162,101,0.1)' }}>
                          <p className="text-[10px] uppercase text-stone-500 mb-1" style={{ letterSpacing: '0.1em' }}>Pickup Location</p>
                          <p className="text-xs text-cream-200">Raja Center, Gulberg, Lahore</p>
                        </div>

                        <button
                          onClick={() => setAccountView('login')}
                          className="mt-6 w-full py-2.5 rounded-lg text-[11px] uppercase border border-stone-700 text-stone-400 hover:text-stone-200 hover:border-stone-500 transition-all"
                          style={{ letterSpacing: '0.15em' }}
                        >
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="p-5 border-t border-stone-800/40">
              <p className="text-[9px] text-stone-600 text-center" style={{ letterSpacing: '0.1em' }}>
                © {new Date().getFullYear()} The Baskets · Lahore, PK
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
