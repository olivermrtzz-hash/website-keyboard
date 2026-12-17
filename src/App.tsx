import { useState, useEffect } from 'react';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { CommunityShowcase } from './components/CommunityShowcase';
import { Footer } from './components/Footer';

function App() {
  const [isDark, setIsDark] = useState(false);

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

  return (
    <div className="min-h-svh flex flex-col transition-colors duration-surface-enter ease-surface-enter">
      <Navbar onCartToggle={() => {}} isDark={isDark} toggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero onProductSelect={() => {}} onExplore={() => {}} />
        <ProductCatalog />
        <CommunityShowcase />
      </main>
      <Footer />
    </div>
  );
}

export default App;
