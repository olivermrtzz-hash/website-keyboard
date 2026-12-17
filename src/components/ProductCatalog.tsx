import { useState, useEffect, useRef } from 'react';
import { PRODUCTS, CATEGORIES, PROFILES } from '../data/products';
import { ProductCard } from './ProductCard';

type ProductCatalogProps = {
  onProductSelect?: (id: string) => void;
};

export const ProductCatalog = ({ onProductSelect }: ProductCatalogProps) => {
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

  return (
    <section
      id="katalog"
      ref={sectionRef}
      className={`pt-16 md:pt-24 pb-20 reveal ${isVisible ? 'visible' : ''} reveal-delay-1`}
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-sans text-sm font-semibold uppercase tracking-tight text-accent">
              Katalog &amp; Arsip Video
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg font-extrabold leading-tight text-on-surface">
              Pilih Karakter Suara Favoritmu
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-gutter-md w-full md:w-auto">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter kategori">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setCategoryFilter(c.key)}
                  aria-pressed={categoryFilter === c.key}
                  type="button"
                  className={`filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border font-sans text-sm font-semibold transition-colors duration-state-change ${categoryFilter === c.key ? 'bg-secondary text-on-secondary' : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container'}`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter profil suara">
              {PROFILES.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setProfileFilter(p.key)}
                  aria-pressed={profileFilter === p.key}
                  type="button"
                  className={`filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border font-sans text-sm font-semibold transition-colors duration-state-change ${profileFilter === p.key ? 'bg-secondary text-on-secondary' : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:bg-surface-container'}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari produk..."
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Pencarian produk"
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors font-sans text-sm font-medium"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 material-symbols-outlined" aria-hidden="true">
              search
            </span>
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
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
