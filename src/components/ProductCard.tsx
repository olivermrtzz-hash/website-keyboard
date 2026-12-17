import type { Product } from '../data/products';
import { formatRupiah } from '../data/products';
import { useEffect, useState } from 'react';

type ProductCardProps = {
  product: Product;
  onSelect: (id: string) => void;
  delay?: number;
};

export const ProductCard = ({ product, onSelect, delay = 0 }: ProductCardProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Filter out empty specs (-) for non-keyboard products
  const specItems: { label: string; value: string }[] = [
    { label: 'SW', value: product.spec.switch },
    { label: 'PL', value: product.spec.plate },
    { label: 'MT', value: product.spec.mounting },
    { label: 'KC', value: product.spec.keycap },
  ].filter((item) => item.value !== '-');

  return (
    <article
      className={`build-card h-full bg-surface-container-lowest rounded-lg p-gutter-md border border-outline-variant/40 shadow-sm hover:shadow-md transition-all duration-state-change ease-state-change group flex flex-col reveal ${isVisible ? 'visible' : ''} reveal-delay-${Math.min(3, Math.ceil(delay / 100))}`}
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="relative aspect-[16/10] rounded-md overflow-hidden bg-surface-container group-hover:scale-105 transition-transform duration-500 ease-state-change">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" loading="lazy" width="400" height="250" onError={(e) => { e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Crect width='400' height='250' fill='%23F0EDE9'/%3E%3Ctext x='200' y='125' font-family='Plus Jakarta Sans' font-size='16' fill='%2358413D' text-anchor='middle'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E"; }} />
          <div className="absolute top-gutter-sm left-gutter-sm px-gutter-sm py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-3 py-1">{product.stockLabel}</div>
        </div>

        <header className="flex items-start justify-between gap-gutter-md">
          <div>
            <h3 className="font-sans text-lg font-bold leading-tight text-on-surface">{product.name}</h3>
            <p className="font-sans text-sm font-medium text-on-surface-variant">{product.shortSpec}</p>
          </div>
          <span className="font-sans text-base font-bold text-accent tabular-nums shrink-0">{formatRupiah(product.price)}</span>
        </header>

        {specItems.length > 0 && (
          <div className="grid grid-cols-2 gap-gutter-sm bg-surface-container-low rounded-md p-gutter-sm font-sans text-xs font-medium text-on-surface-variant">
            {specItems.map((item) => (
              <div key={item.label} className="flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-lg bg-surface-container border border-outline-variant/50">
                <span className="text-accent font-bold">{item.label}:</span>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
        <button type="button" onClick={() => onSelect(product.id)} className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-lg bg-accent text-on-primary font-sans text-sm font-semibold hover:bg-light-primary-container transition-colors duration-state-change ease-state-change active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer">
          <span className="material-symbols-outlined text-base" aria-hidden="true">play_circle</span>
          <span>Lihat Detail</span>
        </button>
        <button type="button" aria-label={`Tambah ${product.name} ke keranjang`} className="w-11 h-11 rounded-lg bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change active:scale-[0.98] flex items-center justify-center cursor-pointer">
          <span className="material-symbols-outlined text-base" aria-hidden="true">add_shopping_cart</span>
        </button>
      </footer>
    </article>
  );
};
