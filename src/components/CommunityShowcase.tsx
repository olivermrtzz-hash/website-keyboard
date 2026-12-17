

const showcaseImages = [
  { id: 1, src: '/images/kb_github1.jpg', alt: 'Desk setup mechanical keyboard' },
  { id: 2, src: '/images/kb_github2.jpg', alt: 'Custom keyboard desktop' },
  { id: 3, src: '/images/kb_github3.jpg', alt: 'Keyboard desk setup' },
  { id: 4, src: '/images/kb_github4.jpg', alt: 'Mechanical keyboard workspace' },
  { id: 5, src: '/images/keycap1.jpg', alt: 'Keycap set desk' },
  { id: 6, src: '/images/accessory1.jpg', alt: 'Keyboard accessory desk' },
  { id: 7, src: '/images/hero.jpg', alt: 'Keebvibe studio desk' },
];

export const CommunityShowcase = () => {
  return (
    <section id="showcase" className="relative w-full bg-surface border-t border-outline-variant/50 py-gutter-xl">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
        {/* Header */}
        <div className="text-center mb-gutter-xl">
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-on-surface uppercase">
            Your Desk. Your Rules.
          </h2>
          <p className="font-sans text-base md:text-lg font-medium text-on-surface-variant max-w-3xl mx-auto mt-3">
            Lihat bagaimana komunitas Keebvibe memadukan keyboard custom ke dalam meja kerja harian mereka. Dari sudut kerja minimalis hingga setup gaming profesional.
          </p>
        </div>

        {/* Infinite Marquee Carousel */}
        <div className="relative w-full overflow-hidden bg-surface dark:bg-[#0A0A0B]">
          {/* Fade overlays */}
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-surface/80 to-transparent dark:from-[#0A0A0B]/80 pointer-events-none z-10" />
          <div className="absolute inset-0 w-full h-full bg-gradient-to-l from-surface/80 to-transparent dark:from-[#0A0A0B]/80 pointer-events-none z-10 right-0" />

          <div className="relative flex gap-gutter-lg animate-[marquee_30s_linear_infinite] pt-gutter-md pb-gutter-md">
            {/* Duplicate items for seamless loop */}
            {showcaseImages.map((img) => (
              <div
                key={`card-${img.id}`}
                className="flex-shrink-0 w-[280px] md:w-72 h-[280px] md:h-72 rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 shadow-sm hover:shadow-md transition-colors duration-200"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 dark:bg-white/10 group-hover:bg-black/0 dark:group-hover:bg-white/0 transition-colors duration-200 flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent dark:text-accent text-2xl">keyboard</span>
                </div>
              </div>
            ))}
            {showcaseImages.map((img) => (
              <div
                key={`card-${img.id}-2`}
                className="flex-shrink-0 w-[280px] md:w-72 h-[280px] md:h-72 rounded-2xl overflow-hidden bg-surface-container border border-outline-variant/40 shadow-sm hover:shadow-md transition-colors duration-200"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 dark:bg-white/10 group-hover:bg-black/0 dark:group-hover:bg-white/0 transition-colors duration-200 flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent dark:text-accent text-2xl">keyboard</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pause on hover */}
          <div className="absolute inset-0 w-full h-full cursor-pointer" />
        </div>

        {/* Promo Card Section */}
        <div className="mt-gutter-xl flex flex-col sm:flex-row gap-gutter-lg items-center justify-center text-center px-6">
          <div className="max-w-md">
            <div className="rounded-2xl overflow-hidden bg-[#1E1E20] border border-outline-variant/40 shadow-lg p-gutter-lg flex flex-col items-center justify-center">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-on-surface mb-gutter-sm">
                KEEBVIBE IN ACTION
              </h3>
              <p className="font-sans text-sm font-medium text-on-surface-variant mb-gutter-md">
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
