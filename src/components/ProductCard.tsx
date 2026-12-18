import type { Product } from '../data/products';
import { formatRupiah } from '../data/products';
import { useEffect, useState } from 'react';

type ProductCardProps = {
  product: Product;
  onSelect: (id: string) => void;
  delay?: number;
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
};

export const ProductCard = ({ product, onSelect, delay = 0, wishlistIds, toggleWishlist }: ProductCardProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Pill tags: layout + profile suara
  const pillTags = [
    { label: product.spec.layout, key: 'layout' },
    { label: product.profile, key: 'profile' },
  ];

  return (
    <article
      className={`reveal ${isVisible ? 'visible' : ''} reveal-delay-${Math.min(3, Math.ceil(delay / 100))} group relative flex flex-col h-full rounded-3xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1`}
    >
      {/* Area Foto Produk */}
      <div className="relative h-52 aspect-[4/3] bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-[#1E222B] dark:to-[#12151C] group-hover:scale-105 transition-transform duration-500 ease-state-change cursor-pointer overflow-hidden" onClick={() => onSelect(product.id)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          loading="lazy"
          width="400"
          height="300"
          onError={(e) => {
            e.currentTarget.src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23F0EDE9'/%3E%3Ctext x='200' y='150' font-family='Plus Jakarta Sans' font-size='16' fill='%2358413D' text-anchor='middle'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
          }}
        />

        {/* Wishlist button - top right */}
        <button type="button" onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }} className={`absolute top-3 right-3 w-9 h-9 rounded-full ${wishlistIds.includes(product.id) ? 'bg-[#B91C1C] text-white' : 'bg-white/10 backdrop-blur-md text-white/90'} flex items-center justify-center hover:bg-[#B91C1C] hover:text-white transition-colors duration-200 cursor-pointer z-20`} aria-label={wishlistIds.includes(product.id) ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}>
          <span className="material-symbols-outlined text-xs">favorite</span>
        </button>

        {/* Stock badge - top left */}
        <span className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full z-20">{product.stockLabel}</span>
      </div>

      {/* Panel Konten Bawah (overlapping foto) */}
      <div className="-mt-5 relative z-10 rounded-t-3xl p-5 border-t border-neutral-200/80 dark:border-white/10 bg-white text-[#111827] dark:bg-[#18181B] dark:text-white">
        {/* Judul Produk */}
        <h3 className="text-lg font-bold tracking-tight line-clamp-1 mb-1.5 cursor-pointer hover:underline hover:text-accent transition-colors" onClick={() => onSelect(product.id)}>
          {product.name}
        </h3>

        {/* Dua Pill Tag */}
        <div className="inline-flex gap-1.5 mt-1.5">
          {pillTags.map((tag) => (
            <span key={tag.key} className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded border border-neutral-300 dark:border-white/20 text-neutral-700 dark:text-neutral-300 bg-neutral-100 dark:bg-[#18181B]">
              {tag.label}
            </span>
          ))}
        </div>

        {/* Deskripsi Singkat */}
        <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 mt-3 line-clamp-2">
          {product.shortSpec}
        </p>

        {/* Baris Harga & Tombol CTA */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-wider uppercase text-neutral-400">PRICE</span>
            <span className="text-lg font-extrabold tracking-tight">{formatRupiah(product.price)}</span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              const existing = sessionStorage.getItem('keebvibe-cart');
              const cart = existing ? JSON.parse(existing) : [];
              const itemIndex = cart.findIndex((i: { id: string; qty: number }) => i.id === product.id);
              if (itemIndex >= 0) {
                cart[itemIndex].qty += 1;
              } else {
                cart.push({ id: product.id, qty: 1 });
              }
              sessionStorage.setItem('keebvibe-cart', JSON.stringify(cart));
              sessionStorage.setItem('keebvibe-cart-count', String(cart.reduce((sum: number, i: { qty: number }) => sum + i.qty, 0)));
              window.dispatchEvent(new CustomEvent('keebvibe-toast', { detail: { msg: `${product.name} ditambahkan ke Keranjang` } }));
            }}
            className="rounded-xl px-5 py-2.5 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] transition-colors cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};
