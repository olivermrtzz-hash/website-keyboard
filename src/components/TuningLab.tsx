import { useEffect, useRef, useState } from 'react';
import { formatRupiah } from '../data/products';

const recipes = [
  {
    id: 'deep-thocky',
    title: 'The Deep Thocky Signature',
    subtitle: 'Bass bulat, deep, dan nyaman untuk sesi mengetik panjang',
    items: [
      { label: 'Keyboard Kit', src: '/images/forImg/bridge75.avif', name: 'Shortcut Studio Bridge75', price: 1350000 },
      { label: 'Switches', src: '/images/forImg/vertexv1.avif', name: 'Vertex V1 Linear — Hand-Lubed', price: 400000 },
      { label: 'Keycaps', src: '/images/forImg/fbbafterrain.jpg', name: 'FBB After Rain Thick PBT', price: 800000 },
    ],
    meter: [
      { label: 'Thock Depth', value: 95 },
      { label: 'Creaminess', value: 85 },
      { label: 'Clack', value: 30 },
    ],
    note: 'Kombinasi plate FR4/Polycarbonate Bridge75 dengan full-nylon housing Vertex V1 dan keycaps PBT tebal menghasilkan bass bulat yang dalam.',
    total: 1350000 + 400000 + 800000,
  },
  {
    id: 'creamy-marble',
    title: 'Creamy Marble Build',
    subtitle: 'Suara creamy lembut seperti kelereng, cocok untuk typing ringan',
    items: [
      { label: 'Keyboard Kit', src: '/images/forImg/evo75.avif', name: 'Evo75 Mechanical Keyboard', price: 2700000 },
      { label: 'Switches', src: '/images/forImg/gateronoilking.jpg', name: 'Gateron Oil King (Pre-lubed)', price: 300000 },
      { label: 'Keycaps', src: '/images/forImg/dragonwelltea.jpg', name: 'Dragon Well Tea PBT', price: 800000 },
    ],
    meter: [
      { label: 'Thock Depth', value: 70 },
      { label: 'Creaminess', value: 95 },
      { label: 'Clack', value: 20 },
    ],
    note: 'Casing aluminium Evo75 dengan switch Oil King dan keycaps PBT dye-sub menghasilkan nada tengah yang creamy dan halus.',
    total: 2700000 + 300000 + 800000,
  },
];

const cardStyle = (index: number, visible: boolean) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? 'translateX(0px)' : index === 0 ? 'translateX(-80px)' : 'translateX(80px)',
  transition: 'opacity 800ms cubic-bezier(0.22, 1, 0.36, 1), transform 800ms cubic-bezier(0.22, 1, 0.36, 1)',
});

export const TuningLab = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05 }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="tuning-lab"
      ref={sectionRef}
      className="relative w-full overflow-x-hidden bg-[#0A0A0B] border-t border-white/10 py-gutter-xl"
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        <div className="text-center mb-gutter-xl">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            TUNING LAB · CURATED ACOUSTIC RECIPES
          </h2>
          <p className="font-sans text-base md:text-lg font-medium text-neutral-400 max-w-3xl mx-auto mt-3">
            Kombinasi terbaik dari keyboard kit, switch, dan keycaps untuk karakter suara yang Anda cari. Setiap resep sudah uji coba langsung oleh tim Keebvibe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {recipes.map((recipe, index) => (
            <div
              key={recipe.id}
              className="rounded-3xl overflow-hidden bg-[#131411] border border-white/10 shadow-lg flex flex-col"
              style={cardStyle(index, isVisible)}
            >
              <div className="relative h-64">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] to-transparent" />
                <img src={recipe.items[0].src} alt={recipe.items[0].name} className="w-full h-full object-cover object-center" />
                <div className="absolute bottom-0 left-0 right-0 p-gutter-md">
                  <span className="inline-flex items-center gap-gutter-xs px-2 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-semibold text-white uppercase">
                    {recipe.items[0].label}
                  </span>
                </div>
              </div>

              <div className="p-gutter-md">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-white mb-gutter-sm">{recipe.title}</h3>
                <p className="font-sans text-sm text-neutral-400 mb-gutter-md">{recipe.subtitle}</p>

                <div className="flex flex-col gap-gutter-sm mb-gutter-md">
                  {recipe.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-gutter-sm">
                      <div className="w-8 h-8 rounded bg-[#1E1E20] flex items-center justify-center text-[10px] font-bold text-white">{idx === 0 ? '+' : idx === recipe.items.length - 1 ? '=' : '+'}</div>
                      <div className="flex-1">
                        <span className="font-sans text-xs font-medium text-neutral-300 block">{item.label}</span>
                        <span className="font-sans text-sm font-semibold text-white">{item.name}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-gutter-sm mb-gutter-md">
                  {recipe.meter.map((m) => (
                    <div key={m.label} className="flex items-center justify-between">
                      <span className="font-sans text-xs text-neutral-400">{m.label}</span>
                      <span className="font-sans text-xs font-mono text-white">{m.value}%</span>
                    </div>
                  ))}
                </div>

                <div className="h-1 w-full bg-[#1E1E20] rounded-full overflow-hidden mb-gutter-md">
                  {recipe.meter.map((m) => (
                    <div key={m.label} className={`h-full bg-white rounded-full transition-all duration-500`} style={{ width: `${m.value}%` }} />
                  ))}
                </div>

                <p className="font-sans text-xs text-neutral-400 italic mb-gutter-md">{recipe.note}</p>

                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm font-bold text-accent">{formatRupiah(recipe.total)}</span>
                  <button
                    onClick={() => {
                      const existing = sessionStorage.getItem('keebvibe-cart');
                      const cart = existing ? JSON.parse(existing) : [];
                      recipe.items.forEach((item) => {
                        const idx = cart.findIndex((i: any) => i.id === recipe.id + '-' + item.label);
                        if (idx >= 0) {
                          cart[idx].qty += 1;
                        } else {
                          cart.push({ id: recipe.id + '-' + item.label, name: item.name, price: item.price, qty: 1, image: item.src });
                        }
                      });
                      sessionStorage.setItem('keebvibe-cart', JSON.stringify(cart));
                      sessionStorage.setItem('keebvibe-cart-count', String(cart.reduce((s: number, i: any) => s + i.qty, 0)));
                      alert('Paket lengkap ditambahkan ke keranjang!');
                    }}
                    className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded-full bg-accent text-white text-xs font-semibold hover:bg-[#991B1B] transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-xs" aria-hidden="true">add_shopping_cart</span>
                    <span>Add Full Combo</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
