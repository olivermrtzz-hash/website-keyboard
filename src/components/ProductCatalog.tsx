import { useState, useEffect, useRef } from 'react';
import { PRODUCTS, CATEGORIES, PROFILES } from '../data/products';
import { ProductCard } from './ProductCard';

type ProductCatalogProps = {
  onProductSelect?: (id: string) => void;
  wishlistIds: string[];
  toggleWishlist: (id: string) => void;
  onAddToCart: (id: string, qty?: number) => void;
};

export const ProductCatalog = ({ onProductSelect, wishlistIds, toggleWishlist, onAddToCart }: ProductCatalogProps) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [profileFilter, setProfileFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
    const matchProf = profileFilter === 'all' || p.profile === profileFilter;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortSpec.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchProf && matchSearch;
  });

  const hasResults = filtered.length > 0;

  const categoryChipClass = (key: string) => {
    const active = categoryFilter === key;
    return `inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full border font-sans text-xs font-semibold transition-colors duration-state-change ${active
      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-white/10 dark:text-neutral-300'}`;
  };

  return (
    <section
      id="katalog"
      ref={sectionRef}
      className={`pt-16 md:pt-24 pb-20 reveal ${isVisible ? 'visible' : ''} reveal-delay-1`}
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        {/* Baris Atas: Header Judul */}
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <span className="text-xs font-bold tracking-widest uppercase text-[#B91C1C]">
            KATALOG &amp; ARSIP VIDEO
          </span>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mt-1 text-on-surface">
            Pilih Karakter Suara Favoritmu
          </h2>
        </div>

        {/* Toolbar Filter: 1 Baris Rapi */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pb-4 border-b border-neutral-200 dark:border-white/10">
          {/* Sisi Kiri: Tab Kategori Compact */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategoryFilter(c.key)}
                aria-pressed={categoryFilter === c.key}
                type="button"
                className={categoryChipClass(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Sisi Kanan: Profil Suara + Search */}
          <div className="flex items-center gap-2 flex-wrap md:flex-nowrap">
            <select
              value={profileFilter}
              onChange={(e) => setProfileFilter(e.target.value)}
              aria-label="Filter profil suara"
              className="h-9 text-xs rounded-full border border-neutral-300 dark:border-white/20 bg-white dark:bg-[#18181B] text-neutral-900 dark:text-white px-3 py-1 focus:ring-2 focus:ring-[#B91C1C] focus:outline-none transition-colors cursor-pointer appearance-none"
            >
              {PROFILES.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>

            <div className="relative w-full md:w-72 min-w-[180px]">
              <input
                type="text"
                placeholder="Cari produk..."
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Pencarian produk"
                className="w-full h-9 pl-10 pr-4 text-xs rounded-full bg-white dark:bg-[#18181B] text-neutral-900 dark:text-white border border-neutral-300 dark:border-white/20 focus:border-[#B91C1C] focus:outline-none focus:ring-1 focus:ring-[#B91C1C] transition-colors cursor-pointer"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 material-symbols-outlined text-xs" aria-hidden="true">
                search
              </span>
            </div>
          </div>
        </div>

        {!hasResults ? (
          <div className="flex flex-col items-center justify-center py-gutter-xl text-center reveal reveal-delay-2">
            <span className="material-symbols-outlined text-lg text-on-surface-variant mb-gutter-md" aria-hidden="true">
              search_off
            </span>
            <h3 className="font-sans text-base font-semibold text-on-surface">Produk tidak ditemukan</h3>
            <p className="font-sans text-base font-medium text-on-surface-variant">
              Coba ubah filter kata kunci atau kategori pencarian Anda.
            </p>
          </div>
        ) : (
          <div id="build-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onProductSelect || (() => {})}
                delay={index * 80}
                wishlistIds={wishlistIds}
                toggleWishlist={toggleWishlist}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
