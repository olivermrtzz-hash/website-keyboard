import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { CommunityShowcase } from './components/CommunityShowcase';
import { TuningLab } from './components/TuningLab';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { ProductModal } from './components/ProductModal';

type CartItem = { id: string; qty: number };

function App() {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = sessionStorage.getItem('keebvibe-cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    const stored = localStorage.getItem('keebvibe-wishlist');
    return stored ? JSON.parse(stored) : [];
  });
  const [toast, setToast] = useState<{ msg: string; show: boolean }>({ msg: '', show: false });

  useEffect(() => {
    const stored = localStorage.getItem('keebvibe-theme');
    const dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(dark);
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem('keebvibe-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setToast({ msg: e.detail.msg, show: true });
      setTimeout(() => setToast({ msg: '', show: false }), 3500);
    };
    window.addEventListener('keebvibe-toast', handler as EventListener);
    return () => window.removeEventListener('keebvibe-toast', handler as EventListener);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem('keebvibe-theme', next ? 'dark' : 'light');
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const next = prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id];
      localStorage.setItem('keebvibe-wishlist', JSON.stringify(next));
      return next;
    });
  };

  const onAddToCart = (id: string, qty = 1) => {
    setCartItems((prev) => {
      const next = prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      if (!prev.find((i) => i.id === id)) {
        next.push({ id, qty });
      }
      return next;
    });
  };

  return (
    <div className="min-h-svh flex flex-col transition-colors duration-surface-enter ease-surface-enter">
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className={isLoaded ? "page-enter" : "opacity-0"}
        >
          <Navbar
            onCartToggle={() => setCartOpen((p) => !p)}
            isDark={isDark}
            toggleTheme={toggleTheme}
            cartItems={cartItems}
            wishlistIds={wishlistIds}
          />
          <main className="flex-1">
            <Hero
              onProductSelect={(id) => {
                setSelectedProductId(id);
                setModalOpen(true);
              }}
              onExplore={() => {
              }}
            />
            <ProductCatalog
              wishlistIds={wishlistIds}
              toggleWishlist={toggleWishlist}
              onAddToCart={onAddToCart}
            />
            <CommunityShowcase />
            <TuningLab onAddToCart={onAddToCart} />
          </main>
          <Footer />

          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            setCartItems={setCartItems}
            onCheckout={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
          />

          <CheckoutDrawer
            open={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            onComplete={() => {
              setCheckoutOpen(false);
              setToast({ msg: 'Pesanan berhasil dibuat. Kami akan segera menghubungi Anda.', show: true });
              setTimeout(() => setToast({ msg: '', show: false }), 3500);
            }}
          />

          <ProductModal
            open={modalOpen}
            productId={selectedProductId}
            onClose={() => setModalOpen(false)}
            wishlistIds={wishlistIds}
            toggleWishlist={toggleWishlist}
            onAddToCart={onAddToCart}
          />

          {toast.show && (
            <div id="app-toast" className="fixed bottom-gutter-lg right-gutter-lg z-60 bg-inverse-surface text-inverse-on-surface px-gutter-lg py-gutter-md rounded-full shadow-lg flex items-center gap-gutter-sm animate-in fade-in slide-in-from-right-2 duration-300">
              <span className="material-symbols-outlined text-base text-secondary-container" aria-hidden="true">
                check_circle
              </span>
              <span className="font-sans text-sm font-medium">{toast.msg}</span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
