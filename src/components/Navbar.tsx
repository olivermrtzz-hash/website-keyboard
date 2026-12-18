import React from 'react';

function materialSymbol(name: string, className?: string) {
  return <span className={`material-symbols-outlined ${className || ''}`} aria-hidden="true">{name}</span>;
}

type CartItem = { id: string; qty: number };

export const Navbar = ({ onCartToggle, isDark, toggleTheme, cartItems, wishlistIds }: { onCartToggle: () => void; isDark: boolean; toggleTheme: () => void; cartItems: CartItem[]; wishlistIds: string[] }) => {
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('hero');
  const [hoveredMenu, setHoveredMenu] = React.useState<string | null>(null);

  const underlineStyle = (isActive: boolean, isHovered: boolean) => ({
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: '2px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    width: isActive || isHovered ? '100%' : '0%',
    transition: 'width 0.3s ease-out',
    pointerEvents: 'none' as const,
  });

  const linkContainerStyle = {
    position: 'relative' as const,
    paddingBottom: 6,
    display: 'inline-block',
  };

  const menuItems = [
    { id: 'hero', label: 'Beranda', href: '#hero' },
    { id: 'katalog', label: 'Katalog', href: '#katalog' },
    { id: 'tuning', label: 'Tuning Lab', href: '#tuning-lab' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl backdrop-saturate-150 bg-black/65 border-b border-white/10 text-white">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <a href="#" className="flex items-baseline gap-gutter-sm group" onClick={(e) => e.preventDefault()}>
          <span className="font-display text-display-lg-mobile md:text-display-lg font-extrabold tracking-tight text-white">KEEBVIBE</span>
          <span className="font-sans text-sm font-semibold text-white/80 hidden sm:inline">CUSTOM KEYBOARD STUDIO</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredMenu === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => { setActiveSection(item.id); setHoveredMenu(null); }}
                onMouseEnter={() => setHoveredMenu(item.id)}
                onMouseLeave={() => setHoveredMenu(null)}
                className={`flex items-center gap-1 text-${isActive ? 'white' : 'white/80'} font-${isActive ? 'semibold' : 'medium'} hover:text-white transition-colors duration-state-change`}
              >
                <span style={linkContainerStyle}>
                  <span style={underlineStyle(isActive, isHovered)} />
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button id="cart-button" type="button" onClick={onCartToggle} aria-label="Buka keranjang belanja" className="relative inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 font-sans text-sm font-semibold text-white transition-colors duration-state-change ease-state-change tabular-nums">
            <span className="material-symbols-outlined text-base" aria-hidden="true">shopping_bag</span>
            <span>Keranjang (<span id="cart-count">{cartCount}</span>)</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#B91C1C] text-[10px] font-bold text-white flex items-center justify-center border border-white/20">
                {cartCount}
              </span>
            )}
          </button>

          <button id="wishlist-button" type="button" onClick={() => {}} aria-label="Wishlist" className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white transition-colors duration-state-change cursor-pointer group">
            <span className="material-symbols-outlined text-base" aria-hidden="true">favorite</span>
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#B91C1C] text-[10px] font-bold text-white flex items-center justify-center border border-white/20">
                {wishlistIds.length}
              </span>
            )}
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
            <a href="#tuning-lab" onClick={() => { setActiveSection('tuning'); setMobileMenuOpen(false); }} className="block font-sans text-base font-medium text-white/80 py-gutter-sm">Tuning Lab</a>
            <button onClick={() => { setMobileMenuOpen(false); onCartToggle(); }} className="block font-sans text-base font-medium text-white py-gutter-sm text-left">Keranjang ({cartCount})</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export { materialSymbol };
