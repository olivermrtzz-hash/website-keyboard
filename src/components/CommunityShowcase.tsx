import { useEffect, useRef, useState } from 'react';

const showcaseImages = [
  { id: 1, src: '/images/forImg/bridge75.avif', alt: 'Shortcut Studio Bridge75 keyboard' },
  { id: 2, src: '/images/forImg/dragonwelltea.jpg', alt: 'Dragon Well Tea keycaps' },
  { id: 3, src: '/images/forImg/evo75.avif', alt: 'Evo75 mechanical keyboard' },
  { id: 4, src: '/images/forImg/fbbafterrain.jpg', alt: 'FBB After Rain keycaps' },
  { id: 5, src: '/images/forImg/neo75cu.avif', alt: 'Neo75 Cu keyboard kit' },
  { id: 6, src: '/images/forImg/qk65mk3.avif', alt: 'QK65 MK3 keyboard' },
  { id: 7, src: '/images/landingpagehd.jpg', alt: 'Keebvibe studio desk' },
  { id: 8, src: '/images/landingpage.png', alt: 'Keebvibe desk setup' },
];

export const CommunityShowcase = () => {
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

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className={`relative w-full bg-[#0A0A0B] border-t border-white/10 py-gutter-xl reveal ${isVisible ? 'visible' : ''} reveal-delay-2`}
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        {/* Header */}
        <div className="text-center mb-gutter-xl">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            Your Desk. Your Rules.
          </h2>
          <p className="font-sans text-base md:text-lg font-medium text-neutral-400 max-w-3xl mx-auto mt-3">
            Lihat bagaimana komunitas Keebvibe memadukan keyboard custom ke dalam meja kerja harian mereka. Dari sudut kerja minimalis hingga setup gaming profesional.
          </p>
        </div>

        {/* Infinite Marquee Carousel */}
        <div className="relative w-full overflow-hidden">
          <div className="relative flex gap-gutter-lg animate-[marquee_30s_linear_infinite] pt-gutter-md pb-gutter-md">
            {/* Duplicate items for seamless loop */}
            {showcaseImages.map((img) => (
              <div
                key={`card-${img.id}`}
                className="flex-shrink-0 w-[280px] md:w-72 h-[280px] md:h-72 rounded-2xl overflow-hidden bg-[#1E1E20] border border-white/10 shadow-sm hover:shadow-md transition-colors duration-200"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            ))}
            {showcaseImages.map((img) => (
              <div
                key={`card-${img.id}-2`}
                className="flex-shrink-0 w-[280px] md:w-72 h-[280px] md:h-72 rounded-2xl overflow-hidden bg-[#1E1E20] border border-white/10 shadow-sm hover:shadow-md transition-colors duration-200"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Pause on hover */}
          <div className="absolute inset-0 w-full h-full cursor-pointer" />
        </div>

        {/* Promo Card Section */}
        <div className="mt-gutter-xl flex flex-col sm:flex-row gap-gutter-lg items-center justify-center text-center px-6">
          <div className="max-w-md">
            <div className="rounded-2xl overflow-hidden bg-[#1E1E20] border border-white/10 shadow-lg p-gutter-lg flex flex-col items-center justify-center">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-white mb-gutter-sm">
                KEEBVIBE IN ACTION
              </h3>
              <p className="font-sans text-sm font-medium text-neutral-400 mb-gutter-md">
                Jangan ragu untuk berbagi setup keyboard custom Anda dengan komunitas kami.
              </p>
              <button
                className="inline-flex items-center gap-gutter-xs rounded-full px-4 py-2 font-sans text-sm font-semibold bg-accent text-white hover:bg-[#991B1B] transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">tag</span>
                <span>TAG US @KEEBVIBE.ID TO GET FEATURED</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
