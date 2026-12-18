import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS, formatRupiah } from '../data/products';

type CartItem = { id: string; qty: number };

type ProductModalProps = {
  productId: string;
  onClose: () => void;
  open: boolean;
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
};

export const ProductModal = ({ productId, onClose, open, wishlistIds, toggleWishlist }: ProductModalProps) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  const [qty, setQty] = useState(1);

  if (!product || !open) return null;

  const isWishlisted = wishlistIds.includes(product.id);

  const handleAddToCart = () => {
    const existing = sessionStorage.getItem('keebvibe-cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: { id: string; qty: number }) => i.id === product.id);
    if (itemIndex >= 0) {
      cart[itemIndex].qty += qty;
    } else {
      cart.push({ id: product.id, qty });
    }
    sessionStorage.setItem('keebvibe-cart', JSON.stringify(cart));
    sessionStorage.setItem('keebvibe-cart-count', String(cart.reduce((sum: number, i: CartItem) => sum + i.qty, 0)));
    window.dispatchEvent(new CustomEvent('keebvibe-toast', { detail: { msg: `${product.name} (${qty}x) ditambahkan ke Keranjang` } }));
    onClose();
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const contentVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: 20 },
  };

  return (
    <AnimatePresence>
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Detail Produk"
      >
        <motion.div
          className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm"
          onClick={onClose}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.22 }}
        />
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative bg-surface-container-lowest rounded-xl p-gutter-lg max-w-[900px] w-full mx-gutter-md max-h-[100dvh] flex flex-col md:flex-row overflow-y-auto"
        >
          <button type="button" onClick={() => { toggleWishlist(product.id); }} aria-label={isWishlisted ? 'Hapus dari wishlist' : 'Tambah ke wishlist'} className="absolute top-gutter-md left-gutter-md z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-inverse-surface text-inverse-on-surface hover:bg-inverse-surface/80 transition-colors cursor-pointer">
            <span className={`material-symbols-outlined text-base ${isWishlisted ? 'text-[#B91C1C]' : ''}`} aria-hidden="true">favorite</span>
          </button>
          <button type="button" onClick={onClose} aria-label="Tutup detail produk" className="absolute top-gutter-md right-gutter-md z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-inverse-surface text-inverse-on-surface hover:bg-inverse-surface/80 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-base" aria-hidden="true">close</span>
          </button>

          <div className="md:w-1/2 flex flex-col gap-gutter-md">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-surface-container">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="eager" width="600" height="450" onError={(e) => { e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23F0EDE9'/%3E%3Ctext x='200' y='150' font-family='Plus Jakarta Sans' font-size='16' fill='%2358413D' text-anchor='middle'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E"; }} />
            </div>
            <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-gutter-sm">
              {['thumbnail1', 'thumbnail2', 'thumbnail3'].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-16 h-16 rounded-md border border-outline-variant/50 overflow-hidden shrink-0" />
              ))}
            </div>
          </div>

          <div className="md:w-1/2 p-gutter-md flex flex-col justify-between gap-gutter-lg">
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-tight text-accent">{product.category}</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg font-extrabold leading-tight text-on-surface mb-gutter-sm">{product.name}</h2>
              <p className="font-sans text-base font-medium text-on-surface-variant mb-gutter-lg">{product.description}</p>

              <div className="bg-surface-container-low rounded-lg p-gutter-md border border-outline-variant/40 mb-gutter-lg">
                <h3 className="font-sans text-xs font-semibold text-on-surface-variant mb-gutter-sm">Spesifikasi</h3>
                <div className="grid grid-cols-2 gap-gutter-md font-sans text-xs font-medium text-on-surface">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Layout</span>
                    <span>{product.spec.layout}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Switch</span>
                    <span>{product.spec.switch}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Mounting</span>
                    <span>{product.spec.mounting}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Plate</span>
                    <span>{product.spec.plate}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Keycap</span>
                    <span>{product.spec.keycap}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Profil Suara</span>
                    <span>{product.profile}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-on-surface-variant">Stok</span>
                    <span>{product.stockLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-gutter-md mb-gutter-lg">
                <div className="flex flex-col">
                  <span className="font-sans text-xs font-semibold text-on-surface-variant">Harga Unit</span>
                  <span className="font-sans text-lg font-bold text-on-surface tabular-nums">{formatRupiah(product.price)}</span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-11 h-11 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer" disabled={qty <= 1}>
                    <span className="material-symbols-outlined text-base" aria-hidden="true">remove</span>
                  </button>
                  <span className="font-sans text-sm font-medium text-on-surface w-8 text-center">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="w-11 h-11 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors cursor-pointer">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">add</span>
                  </button>
                </div>
              </div>

              <button type="button" onClick={handleAddToCart} className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-accent text-on-primary font-sans text-base font-semibold hover:bg-light-primary-container transition-colors duration-state-change ease-state-change active:scale-[0.98] cursor-pointer">
                <span className="material-symbols-outlined text-base" aria-hidden="true">add_shopping_cart</span>
                <span>Tambah ke Keranjang</span>
              </button>
            </div>

            <div className="border-t border-outline-variant/40 pt-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs font-semibold text-on-surface-variant">Total</span>
                <span className="font-sans text-base font-bold text-on-surface tabular-nums">{formatRupiah(product.price * qty)}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
