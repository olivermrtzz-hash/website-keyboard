import React, { useState } from 'react';

function materialSymbol(name: string, className?: string) {
  return <span className={`material-symbols-outlined ${className || ''}`} aria-hidden="true">{name}</span>;
}

export const Navbar = ({ onCartToggle, isDark, toggleTheme }: { onCartToggle: () => void; isDark: boolean; toggleTheme: () => void }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [cartCount, setCartCount] = React.useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  React.useEffect(() => {
    const stored = sessionStorage.getItem('keebvibe-cart-count');
    if (stored) setCartCount(parseInt(stored, 10));
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <a href="#" className="flex items-baseline gap-gutter-sm group" onClick={(e) => e.preventDefault()}>
          <span className="font-display text-display-lg-mobile md:text-display-lg font-extrabold tracking-tight text-white">KEEBVIBE</span>
          <span className="font-sans text-sm font-semibold text-white/80 hidden sm:inline">CUSTOM KEYBOARD STUDIO</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#hero"
            onClick={() => setActiveSection('hero')}
            className={`flex items-center gap-1 pb-1 transition-colors duration-state-change ${activeSection === 'hero' ? 'text-white font-semibold' : 'text-white/80 hover:text-white'}`}
          >
            <span className="relative flex flex-col items-center pb-1 group">
              <span className="absolute bottom-0 left-0 h-[2px] bg-white rounded-full transition-all duration-300 ${activeSection === 'hero' ? 'w-full' : 'w-0'}"></span>
              Beranda
            </span>
          </a>
          <a
            href="#katalog"
            onClick={() => setActiveSection('katalog')}
            className={`flex items-center gap-1 pb-1 transition-colors duration-state-change ${activeSection === 'katalog' ? 'text-white font-semibold' : 'text-white/80 hover:text-white'}`}
          >
            <span className="relative flex flex-col items-center pb-1 group">
              <span className="absolute bottom-0 left-0 h-[2px] bg-white rounded-full transition-all duration-300 ${activeSection === 'katalog' ? 'w-full' : 'w-0'}"></span>
              Katalog
            </span>
          </a>
          <a
            href="#tuning"
            onClick={() => setActiveSection('tuning')}
            className={`flex items-center gap-1 pb-1 transition-colors duration-state-change ${activeSection === 'tuning' ? 'text-white font-semibold' : 'text-white/80 hover:text-white'}`}
          >
            <span className="relative flex flex-col items-center pb-1 group">
              <span className="absolute bottom-0 left-0 h-[2px] bg-white rounded-full transition-all duration-300 ${activeSection === 'tuning' ? 'w-full' : 'w-0'}"></span>
              Tuning Lab
            </span>
          </a>
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button id="cart-button" type="button" onClick={onCartToggle} aria-label="Buka keranjang belanja" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 font-sans text-sm font-semibold text-white transition-colors duration-state-change ease-state-change tabular-nums">
            <span className="material-symbols-outlined text-base" aria-hidden="true">shopping_bag</span>
            <span>Keranjang (<span id="cart-count">{cartCount}</span>)</span>
          </button>

          <button id="theme-toggle" type="button" onClick={toggleTheme} aria-label={isDark ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'} className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white transition-colors duration-state-change cursor-pointer">
            <span className="material-symbols-outlined text-base" aria-hidden="true">{isDark ? 'brightness_7' : 'brightness_3'}</span>
          </button>

          <button id="mobile-menu-button" type="button" onClick={() => setMobileMenuOpen((p) => !p)} aria-label="Buka menu mobile" className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white transition-colors duration-state-change cursor-pointer">
            <span className="material-symbols-outlined text-base" aria-hidden="true">menu</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-md border-b border-white/10 px-gutter-md pb-gutter-md">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-gutter-sm">
            <a href="#hero" onClick={() => { setActiveSection('hero'); setMobileMenuOpen(false); }} className="block font-sans text-base font-medium text-white py-gutter-sm">Beranda</a>
            <a href="#katalog" onClick={() => { setActiveSection('katalog'); setMobileMenuOpen(false); }} className="block font-sans text-base font-medium text-white/80 py-gutter-sm">Katalog</a>
            <a href="#tuning" onClick={() => { setActiveSection('tuning'); setMobileMenuOpen(false); }} className="block font-sans text-base font-medium text-white/80 py-gutter-sm">Tuning Lab</a>
            <button onClick={() => { setMobileMenuOpen(false); onCartToggle(); }} className="block font-sans text-base font-medium text-white py-gutter-sm text-left">Keranjang ({cartCount})</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export { materialSymbol };
