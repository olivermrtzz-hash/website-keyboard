import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, formatRupiah } from '../data/products';

type CartItem = { id: string; qty: number };

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<{ msg: string; show: boolean }>({ msg: '', show: false });

  useEffect(() => {
    const stored = sessionStorage.getItem('keebvibe-cart');
    if (stored) setCart(JSON.parse(stored));
  }, []);

  const total = cart.reduce((sum: number, item: CartItem) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const itemCount = cart.reduce((sum: number, item: CartItem) => sum + item.qty, 0);

  const removeItem = (id: string) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.id !== id);
      sessionStorage.setItem('keebvibe-cart', JSON.stringify(next));
      sessionStorage.setItem('keebvibe-cart-count', String(next.reduce((s, i) => s + i.qty, 0)));
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    sessionStorage.removeItem('keebvibe-cart');
    sessionStorage.removeItem('keebvibe-cart-count');
  };

  const checkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setToast({ msg: 'Pesanan Anda telah kami terima. Kami akan segera menghubungi Anda untuk konfirmasi.', show: true });
    setTimeout(() => setToast({ msg: '', show: false }), 4000);
    clearCart();
    onClose();
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 },
    exit: { x: '100%' },
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-inverse-surface/40 backdrop-blur-sm" onClick={onClose}
          />
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant shadow-xl"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant/50">
                <h2 className="font-sans text-lg font-bold text-on-surface">Keranjang Belanja</h2>
                <button type="button" onClick={onClose} className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Tutup keranjang">
                  <span className="material-symbols-outlined text-base" aria-hidden="true">close</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar px-gutter-lg py-gutter-md">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-gutter-xl text-center">
                    <span className="material-symbols-outlined text-lg text-on-surface-variant mb-gutter-md" aria-hidden="true">shopping_cart</span>
                    <h3 className="font-sans text-base font-semibold text-on-surface">Keranjang masih kosong</h3>
                    <p className="font-sans text-base font-medium text-on-surface-variant">Jelajahi katalog dan tambahkan produk favorit Anda ke keranjang.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-gutter-md">
                    {cart.map((item) => {
                      const p = PRODUCTS.find((x) => x.id === item.id);
                      if (!p) return null;
                      return (
                        <div key={item.id} className="flex gap-gutter-md items-start bg-surface-container-low rounded-lg p-gutter-sm border border-outline-variant/40">
                          <div className="relative w-16 h-16 flex-shrink-0 rounded-md overflow-hidden bg-surface-container">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" loading="lazy" width="80" height="80" onError={(e) => { e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23F0EDE9'/%3E%3Ctext x='200' y='150' font-family='Plus Jakarta Sans' font-size='16' fill='%2358413D' text-anchor='middle'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E"; }} />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-sans text-base font-semibold text-on-surface">{p.name}</h4>
                              <span className="font-sans text-xs font-medium text-on-surface-variant">{formatRupiah(p.price)}</span>
                            </div>
                            <div className="flex items-center gap-gutter-sm mt-gutter-sm">
                              <button type="button" onClick={() => removeItem(item.id)} className="w-11 h-11 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer text-xs" aria-label={`Hapus ${p.name}`}>
                                <span className="material-symbols-outlined text-xs" aria-hidden="true">remove</span>
                              </button>
                              <span className="font-sans text-xs font-medium text-on-surface w-8 text-center">{item.qty}</span>
                              <button type="button" onClick={() => setCart((prev) => { const n = prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i); sessionStorage.setItem('keebvibe-cart', JSON.stringify(n)); sessionStorage.setItem('keebvibe-cart-count', String(n.reduce((s, i) => s + i.qty, 0))); return n; })} className="w-11 h-11 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer text-xs" aria-label={`Tambah ${p.name}`}>
                                <span className="material-symbols-outlined text-xs" aria-hidden="true">add</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-outline-variant/50 px-gutter-lg py-gutter-md">
                  <div className="flex items-center justify-between mb-gutter-md">
                    <span className="font-sans text-xs font-semibold text-on-surface-variant">Total ({itemCount} item)</span>
                    <span className="font-sans text-lg font-bold text-on-surface tabular-nums">{formatRupiah(total)}</span>
                  </div>
                  <form onSubmit={checkout} className="flex flex-col gap-gutter-sm">
                    <input type="text" placeholder="Nama Anda" required className="w-full px-gutter-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none transition-colors font-sans text-sm font-medium" />
                    <input type="text" placeholder="Nomor WhatsApp" required className="w-full px-gutter-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none transition-colors font-sans text-sm font-medium" />
                    <button type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-accent text-on-primary font-sans text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change ease-state-change active:scale-[0.98] cursor-pointer">
                      <span className="material-symbols-outlined text-base" aria-hidden="true">send</span>
                      <span>Checkout via WhatsApp</span>
                    </button>
                  </form>
                  <button type="button" onClick={clearCart} className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-surface-container text-on-surface border border-outline-variant font-sans text-base font-semibold hover:bg-surface-container-high transition-colors duration-state-change active:scale-[0.98] cursor-pointer">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">delete</span>
                    <span>Kosongkan Keranjang</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>

          {toast.show && (
            <div id="toast" className="fixed bottom-gutter-lg right-gutter-lg z-50 bg-inverse-surface text-inverse-on-surface px-gutter-lg py-gutter-md rounded-full shadow-lg flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-base text-secondary-container" aria-hidden="true">check_circle</span>
              <span className="font-sans text-sm font-medium">{toast.msg}</span>
            </div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};
