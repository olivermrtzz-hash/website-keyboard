import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const easeCinematic: [number, number, number, number] = [0.76, 0, 0.24, 1];

type ExperimentalTransitionProps = {
  isOpen: boolean;
  onClose: () => void;
  reducedMotion: boolean;
};

export const ExperimentalTransition = ({ isOpen, onClose, reducedMotion }: ExperimentalTransitionProps) => {
  const [phase, setPhase] = useState<'idle' | 'hero-zoom' | 'blueprint' | 'rendered' | 'returning' | 'closed'>('idle');
  const controls = useAnimation();

  useEffect(() => {
    if (reducedMotion) {
      if (isOpen) {
        setPhase('rendered');
      } else {
        setPhase('closed');
        onClose();
      }
      return;
    }

    if (isOpen) {
      setPhase('hero-zoom');
      controls.start('open').then(() => {
        setPhase('rendered');
      });
    } else {
      setPhase('returning');
      controls.start('close').then(() => {
        setPhase('closed');
        onClose();
      });
    }
  }, [isOpen, controls, reducedMotion, onClose]);

  if (!isOpen && phase === 'closed') return null;

  return (
    <div
      className={`fixed inset-0 z-60 bg-black/90 text-white flex flex-col font-sans ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      } transition-opacity duration-300`}
      aria-modal="true"
      aria-label={phase === 'rendered' ? 'Tampilkan kasus studi mobile Keebvibe' : 'Transisi ke tampilan kasus studi'}
    >
      {/* Fase 1: Dark Hero Zoom */}
      <motion.div
        className="absolute inset-0 bg-[#131411] flex items-center justify-center overflow-hidden"
        initial={{ scale: 1, opacity: 1 }}
        animate={controls}
        variants={{
          open: { scale: 2.5, opacity: 0, transition: { duration: 0.77, ease: easeCinematic } },
          close: { scale: 1, opacity: 1, transition: { duration: 0.77, ease: easeCinematic } }
        }}
      >
        <div className="text-center px-gutter-lg">
          <span className="font-sans text-xs font-semibold uppercase tracking-wider text-accent/70 mb-gutter-sm block">Arsitektur Suara &amp; Presisi Taktil.</span>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-tight text-white mb-gutter-lg">Kala65 Terracotta</h2>
          <p className="font-sans text-sm font-medium text-gray-300 max-w-[45ch] mx-auto">Karakter suara rendah dan bulat tanpa ping logam.</p>
        </div>
      </motion.div>

      {/* Fase 2: Wireframe Blueprint Reveal */}
      <motion.div
        className="absolute inset-0 bg-[#131411]/95 flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={controls}
        variants={{
          open: { opacity: 1, scale: 1, transition: { duration: 0.99, delay: 0.66, ease: easeCinematic } },
          close: { opacity: 0, scale: 0.8, transition: { duration: 0.99, ease: easeCinematic } }
        }}
      >
        {/* Blueprint grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#2a2a27 1px, transparent 1px), linear-gradient(90deg, #2a2a27 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.6,
          }}
        />

        {/* Mobile app wireframe outline */}
        <div className="relative w-[390px] h-[844px] bg-white/5 border border-cyan-400/30 rounded-3xl shadow-[0_0_40px_rgba(0,255,255,0.1)] overflow-hidden flex flex-col">
          {/* Status bar wireframe */}
          <div className="h-10 flex items-center justify-between px-4 border-b border-cyan-400/20 bg-white/2">
            <div className="w-10 h-3 border border-cyan-400/40 rounded" />
            <div className="w-6 h-3 border border-cyan-400/40 rounded" />
            <div className="w-16 h-3 border border-cyan-400/40 rounded" />
          </div>

          {/* Header wireframe */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-cyan-400/20 bg-white/2">
            <div className="w-14 h-8 border border-cyan-400/40 rounded-lg" />
            <div className="w-40 h-1 border-t border-cyan-400/40 mx-4" />
            <div className="flex gap-2">
              <div className="w-6 h-6 border border-cyan-400/40 rounded-full" />
              <div className="w-6 h-6 border border-cyan-400/40 rounded-full" />
            </div>
          </div>

          {/* Content wireframe */}
          <div className="flex-1 p-4 space-y-4">
            <div className="h-4 w-3/4 border border-cyan-400/30 rounded" />
            <div className="h-1 w-full border border-cyan-400/20 rounded-full" />
            <div className="h-28 w-full border border-cyan-400/30 rounded-lg mb-4" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-24 border border-cyan-400/30 rounded-lg" />
              <div className="h-24 border border-cyan-400/30 rounded-lg" />
            </div>
            <div className="h-14 w-full border border-cyan-400/30 rounded-lg" />
          </div>

          {/* Bottom nav wireframe */}
          <div className="h-20 border-t border-cyan-400/20 bg-white/2 flex items-center justify-around px-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 border border-cyan-400/40 rounded-full flex items-center justify-center">
                <div className="w-3 h-3 border border-cyan-400/40 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Blueprint dimension labels */}
        <div className="absolute bottom-gutter-lg left-gutter-lg text-xs font-mono text-cyan-300/70">
          <div className="mb-gutter-xs">VIEWPORT_01</div>
          <div className="mb-gutter-xs">390 × 844 px</div>
          <div>Grid: 40 px baseline</div>
          <div>Corner radius: 24 px</div>
        </div>
        <div className="absolute top-gutter-lg right-gutter-lg text-xs font-mono text-cyan-300/70 text-right">
          <div className="mb-gutter-xs">KEEBVIBE MOBILE</div>
          <div className="mb-gutter-xs">Blueprint v1.0</div>
          <div>Wireframe layer</div>
        </div>
      </motion.div>

      {/* Fase 3: Rendered Case Study Mockup */}
      <motion.div
        className="absolute inset-0 bg-[#FCF9F4] text-[#1C1C19] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={controls}
        variants={{
          open: { opacity: 1, scale: 1, transition: { duration: 0.66, delay: 1.54, ease: easeCinematic } },
          close: { opacity: 0, scale: 0.9, transition: { duration: 0.66, ease: easeCinematic } }
        }}
      >
        {/* Rendered mobile mockup */}
        <div className="relative w-[390px] h-[844px] bg-white rounded-[32px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col border border-gray-200/60">
          {/* Status bar */}
          <div className="h-12 flex items-center justify-between px-4 text-[11px] font-medium text-gray-600 border-b border-gray-100 bg-white">
            <div className="flex gap-2">
              <div className="w-4 h-1 bg-gray-400/50 rounded" />
              <div className="w-1 h-3 bg-gray-400/50 rounded-full" />
              <div className="w-4 h-1 bg-gray-400/50 rounded" />
            </div>
            <div className="text-gray-500">10:42</div>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-1 h-2 bg-gray-400/50 rounded-full" />
              ))}
            </div>
          </div>

          {/* Header */}
          <div className="px-4 py-6 border-b border-gray-100 bg-white">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-[20px] flex items-center justify-center text-accent font-bold text-[12px]">K</div>
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-900 leading-tight">Keebvibe Mobile</div>
                <div className="text-[10px] font-medium text-gray-500">Custom Keyboard Studio</div>
              </div>
              <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                <span className="material-symbols-outlined text-[16px]">more_vert</span>
              </button>
            </div>
          </div>

          {/* Catalog content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 bg-[#FCF9F4]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-500">Katalog Produk</span>
              <div className="flex gap-2">
                <button className="px-2.5 py-1 bg-white rounded-lg border border-gray-200 text-[10px] font-medium text-gray-700 hover:bg-gray-50 transition-colors">Semua</button>
                <button className="px-2.5 py-1 bg-white rounded-lg border border-accent/20 text-[10px] font-medium text-accent hover:bg-accent/5 transition-colors">Keyboard</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {['Kala65', 'Sora75'].map((name, i) => (
                <div key={i} className="bg-white rounded-[20px] border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200 group">
                  <div className="h-20 bg-gray-200 rounded-[16px] mb-3 overflow-hidden relative group-hover:scale-105 transition-transform duration-200">
                    <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-accent text-[18px]">keyboard</span>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-gray-900 leading-tight">{name}</div>
                  <div className="text-[10px] font-medium text-gray-500">65% · CNC Aluminium</div>
                  <div className="mt-2 text-sm font-bold text-gray-900 tabular-nums">Rp 4.850.000</div>
                  <button className="mt-2 w-full py-2.5 bg-accent text-white rounded-lg text-xs font-semibold hover:bg-light-primary-container transition-colors active:scale-[0.98]">Pilih</button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white rounded-[20px] border border-gray-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-accent text-[16px]">info</span>
                <span className="text-xs font-bold text-gray-900 uppercase tracking-tighter">Studi Kasus</span>
              </div>
              <p className="text-[11px] font-medium text-gray-600 leading-relaxed">
                Keebvibe Mobile adalah aplikasi katalog keyboard mekanikal custom dengan presisi akustik dan visual. Setiap build direkam tanpa manipulasi EQ, dengan karakter suara thocky, creamy, clacky, atau silent.
              </p>
            </div>
          </div>

          {/* Bottom nav */}
          <div className="h-24 border-t border-gray-100 bg-white flex items-center justify-around px-4 text-[10px]">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} className="w-8 h-8 flex flex-col items-center justify-center text-gray-400 hover:text-accent transition-colors active:scale-[0.95]">
                <span className="material-symbols-outlined text-[18px]">{i === 0 ? 'home' : i === 1 ? 'search' : i === 2 ? 'shopping_bag' : 'person'}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Back to Hero button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Kembali ke Hero Section"
          className="absolute bottom-gutter-lg left-1/2 -translate-x-1/2 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-accent text-on-primary font-sans text-base font-semibold hover:bg-light-primary-container transition-colors active:scale-[0.98] shadow-lg hover:shadow-[0_0_30px_rgba(184,67,43,0.4)] cursor-pointer z-10"
        >
          <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
          <span>Kembali ke Hero</span>
        </button>
      </motion.div>

      {/* Close overlay button (top right) */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup tampilan kasus studi"
        className="absolute top-gutter-lg right-gutter-lg w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer z-20"
      >
        <span className="material-symbols-outlined text-lg">close</span>
      </button>
    </div>
  );
};
