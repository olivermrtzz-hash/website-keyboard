import { PRODUCTS } from '../data/products';
import { motion } from 'framer-motion';

type HeroProps = {
  onProductSelect: (id: string) => void;
  onExplore: () => void;
};

export const Hero = ({ onProductSelect, onExplore }: HeroProps) => {
  const activeProduct = PRODUCTS[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col items-center justify-center text-center px-6"
    >
      {/* Background image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img
          src="/images/landingpagehd.jpg"
          alt="Keebvibe Studio"
          className="w-full h-full object-cover object-center"
          loading="eager"
          decoding="async"
          width="1200"
          height="800"
          onError={(e) => {
            e.currentTarget.src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%23F5F5F7'/%3E%3Crect x='50' y='50' width='1100' height='700' rx='24' fill='%23FFFFFF'/%3E%3Ctext x='600' y='400' font-family='Plus Jakarta Sans' font-size='24' fill='%2358413D' text-anchor='middle'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-3xl px-6"
      >
        <motion.h1
          variants={itemVariants}
          className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white drop-shadow-sm"
        >
          Keebvibe Studio
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="font-sans text-lg md:text-xl font-medium text-neutral-200 mt-4 max-w-2xl mx-auto"
        >
          Presisi CNC aluminium merah crimson dengan karakter suara taktil yang solid.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-gutter-sm"
        >
          <button
            type="button"
            onClick={() => onProductSelect(activeProduct.id)}
            className="inline-flex items-center justify-center rounded-full px-7 py-3 font-sans text-base font-semibold bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors duration-state-change ease-state-change shadow-lg hover:shadow-[0_0_30px_rgba(184,67,43,0.4)] cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              play_circle
            </span>
            <span>Lihat Detail</span>
          </button>
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center justify-center rounded-full px-7 py-3 font-sans text-base font-semibold bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/40 text-white transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              shopping_cart
            </span>
            <span>Belanja Katalog</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
