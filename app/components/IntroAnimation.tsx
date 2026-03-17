'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
  guestName?: string;
}

export default function IntroAnimation({ onComplete, guestName }: IntroAnimationProps) {
  const [phase, setPhase] = useState<'logo' | 'curtain'>('logo');
  const [showTap, setShowTap] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowTap(true), 1800);
    return () => clearTimeout(t1);
  }, []);

  const handleReveal = () => {
    setPhase('curtain');
    setTimeout(onComplete, 1000);
  };

  return (
    <AnimatePresence>
      {phase === 'logo' && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9000] flex items-center justify-center overflow-hidden"
          style={{ background: '#0D1B4B' }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* Halftone bg */}
          <div className="absolute inset-0 halftone-bg opacity-30" />
          <div className="absolute inset-0 court-lines" />

          {/* Border frame */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-[#BEFF00]" />
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-[#BEFF00]" />
          <div className="absolute top-0 bottom-0 left-0 w-2 bg-[#BEFF00]" />
          <div className="absolute top-0 bottom-0 right-0 w-2 bg-[#BEFF00]" />

          {/* Corner accents */}
          {[
            'top-4 left-4',
            'top-4 right-4 rotate-90',
            'bottom-4 left-4 -rotate-90',
            'bottom-4 right-4 rotate-180',
          ].map((pos, i) => (
            <div key={i} className={`absolute ${pos}`}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <path d="M0 0 L40 0 L40 5 L5 5 L5 40 L0 40 Z" fill="#BEFF00" />
              </svg>
            </div>
          ))}

          {/* Floating balls */}
          <div className="absolute top-1/4 right-1/4 animate-float opacity-20">
            <PickleballSVG size={80} />
          </div>
          <div className="absolute bottom-1/3 left-[10%] animate-float opacity-15" style={{ animationDelay: '1s' }}>
            <PickleballSVG size={50} />
          </div>

          {/* Main content */}
          <div className="relative text-center px-6 max-w-md mx-auto w-full">
            {/* L'amour brand */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mb-5"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#BEFF00]/40 rounded-full text-[#BEFF00] text-xs font-bold tracking-widest uppercase">
                <span>✦</span>
                <span>l&apos;amour presents</span>
                <span>✦</span>
              </div>
            </motion.div>

            {/* Pickleball icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200, damping: 15 }}
              className="flex justify-center mb-5"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-[#BEFF00] flex items-center justify-center shadow-[0_0_40px_rgba(190,255,0,0.5)]">
                  <PaddleSVG />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-3 -right-3"
                >
                  <PickleballSVG size={32} />
                </motion.div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              <div className="text-[#BEFF00] text-sm font-bold tracking-[0.4em] uppercase mb-2">
                Wedding Invitation
              </div>
              <h1 className="text-white font-black leading-none mb-1" style={{ fontSize: 'clamp(2rem, 8vw, 4rem)' }}>
                THE PERFECT
              </h1>
              <h1 className="font-black leading-none text-[#BEFF00] neon-text" style={{ fontSize: 'clamp(2rem, 8vw, 4rem)' }}>
                DINK
              </h1>
              <div className="mt-3 text-white/60 text-sm tracking-widest">
                ✦ Đức Anh × Minh Châu ✦
              </div>
            </motion.div>

            {/* Guest name banner */}
            {guestName && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="mt-5"
              >
                <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#BEFF00]/10 border border-[#BEFF00]/40 rounded-2xl px-5 py-3 max-w-full">
                  <span className="text-[#BEFF00] text-xs font-bold tracking-widest whitespace-nowrap">🏆 SEED #1</span>
                  <span className="text-white/40 text-xs">·</span>
                  <span className="text-white font-black text-base sm:text-lg break-all">{guestName}</span>
                  <span className="text-[#BEFF00] text-xs font-bold tracking-widest whitespace-nowrap">· VIP ✦</span>
                </div>
              </motion.div>
            )}

            {/* CTA */}
            {showTap && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <button
                  onClick={handleReveal}
                  className="group relative overflow-hidden bg-[#BEFF00] text-[#0D1B4B] font-black text-lg px-10 py-4 rounded-full uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(190,255,0,0.4)]"
                >
                  <span className="relative z-10">Mở Thiệp ✦</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                </button>
                <motion.p
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mt-3 text-white/40 text-xs tracking-widest"
                >
                  TAP TO OPEN
                </motion.p>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}

      {/* Curtain phase */}
      {phase === 'curtain' && (
        <>
          <motion.div
            key="curtain-left"
            initial={{ x: 0 }}
            animate={{ x: '-100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-y-0 left-0 w-1/2 z-[9001]"
            style={{ background: '#0D1B4B' }}
          />
          <motion.div
            key="curtain-right"
            initial={{ x: 0 }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-y-0 right-0 w-1/2 z-[9001]"
            style={{ background: '#0D1B4B' }}
          />
        </>
      )}
    </AnimatePresence>
  );
}

function PickleballSVG({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="18" fill="#BEFF00" stroke="#0D1B4B" strokeWidth="2" />
      {[
        [12, 12], [20, 10], [28, 12],
        [10, 20], [18, 18], [26, 18], [30, 22],
        [12, 28], [20, 30], [28, 28],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill="#0D1B4B" />
      ))}
    </svg>
  );
}

function PaddleSVG() {
  return (
    <svg width="56" height="66" viewBox="0 0 60 70" fill="none">
      <ellipse cx="30" cy="25" rx="22" ry="22" fill="#0D1B4B" />
      {[
        [18, 15], [26, 12], [34, 12], [42, 15],
        [14, 22], [22, 19], [30, 19], [38, 19], [46, 22],
        [18, 29], [26, 27], [34, 27], [42, 29],
        [22, 35], [30, 33], [38, 35],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#BEFF00" opacity="0.8" />
      ))}
      <rect x="26" y="46" width="8" height="22" rx="4" fill="#0D1B4B" stroke="#1A2E7A" strokeWidth="1" />
      <rect x="25" y="44" width="10" height="6" rx="2" fill="#1A2E7A" />
    </svg>
  );
}
