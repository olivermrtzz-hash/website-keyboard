import { useEffect, useRef, useState } from 'react';

export const Footer = () => {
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
    <footer
      ref={sectionRef}
      className={`bg-surface border-t border-outline-variant/50 py-gutter-xl reveal ${isVisible ? 'visible' : ''} reveal-delay-3`}
    >
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-display text-display-lg-mobile md:text-display-lg font-extrabold tracking-tight text-on-surface">KEEBVIBE</span>
          <span className="font-sans text-base font-medium text-on-surface-variant">Studio keyboard mekanikal custom · Hand-lubed dan direkam tanpa manipulasi EQ</span>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-lg font-sans text-xs font-medium text-on-surface-variant">
          <span>IG: @keebvibe.id</span>
          <span>WA: +62 812-3456-7890</span>
          <span>© 2026 KEEBVIBE</span>
        </div>
      </div>
    </footer>
  );
};
