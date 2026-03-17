'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { weddingData } from '../lib/weddingData';

interface HeroSectionProps {
  guestName?: string;
}

export default function HeroSection({ guestName }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20 court-lines">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B4B] via-[#0D1B4B] to-[#1A2E7A]" />
      <div className="absolute inset-0 halftone-bg opacity-20" />

      {/* Decorative circles */}
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full border border-[#BEFF00]/10" />
      <div className="absolute top-16 right-16 w-48 h-48 rounded-full border border-[#BEFF00]/20" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full border border-[#BEFF00]/10" />
      <div className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full border border-[#BEFF00]/5" />

      {/* Floating balls */}
      <motion.div
        className="absolute top-24 left-1/4 opacity-30"
        animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <PickleballSVG size={48} />
      </motion.div>
      <motion.div
        className="absolute bottom-32 right-1/4 opacity-20"
        animate={{ y: [10, -15, 10], rotate: [360, 180, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <PickleballSVG size={36} />
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4">
        {/* Guest personalization */}
        {guestName && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6"
          >
            <div className="inline-flex items-center gap-3 bg-[#BEFF00]/10 border border-[#BEFF00]/30 rounded-full px-6 py-2">
              <span className="text-[#BEFF00] text-sm">🏆 Kính mời</span>
              <span className="text-white font-bold text-lg">{guestName}</span>
              <span className="text-[#BEFF00] text-sm">— Seed #1 ✦</span>
            </div>
          </motion.div>
        )}

        {/* Tournament bracket header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-4"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">
            FINAL MATCH — LIFE CHAMPIONSHIP
          </div>
          <div className="score-font text-[#BEFF00] text-xs tracking-widest opacity-60">
            ▸ {weddingData.wedding.dateDisplay} ◂
          </div>
        </motion.div>

        {/* Main player cards */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-8">
          {/* Groom card */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
            className="flex-1 max-w-xs"
          >
            <PlayerCard
              name={weddingData.groom.name}
              fullName={weddingData.groom.fullName}
              nickname={weddingData.groom.nickname}
              number={weddingData.groom.number}
              tag={weddingData.groom.playerTag}
              position={weddingData.groom.position}
              imageSrc="/1.webp"
              side="left"
            />
          </motion.div>

          {/* VS Center */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: 'spring' }}
            className="flex flex-col items-center gap-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <PickleballSVG size={64} />
            </motion.div>
            <div className="text-center">
              <div className="text-[#BEFF00] font-black text-4xl neon-text">×</div>
              <div className="score-font text-white/40 text-xs tracking-widest mt-1">MIXED DOUBLES</div>
            </div>
          </motion.div>

          {/* Bride card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
            className="flex-1 max-w-xs"
          >
            <PlayerCard
              name={weddingData.bride.name}
              fullName={weddingData.bride.fullName}
              nickname={weddingData.bride.nickname}
              number={weddingData.bride.number}
              tag={weddingData.bride.playerTag}
              position={weddingData.bride.position}
              imageSrc="/2.webp"
              side="right"
            />
          </motion.div>
        </div>

        {/* Wedding title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center"
        >
          <h1 className="font-black leading-none text-white mb-1" style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}>
            THE PERFECT
          </h1>
          <h1 className="font-black leading-none neon-text text-[#BEFF00]" style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}>
            DINK
          </h1>
          <div className="mt-4 flex items-center justify-center gap-4 text-white/50 text-sm tracking-widest">
            <span className="h-px w-12 bg-[#BEFF00]/40" />
            <span>{weddingData.wedding.dayOfWeek}, {weddingData.wedding.dateDisplay}</span>
            <span className="h-px w-12 bg-[#BEFF00]/40" />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center mt-12 gap-2 text-white/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <span>↓</span>
        </motion.div>
      </div>
    </section>
  );
}

interface PlayerCardProps {
  name: string;
  fullName: string;
  nickname: string;
  number: string;
  tag: string;
  position: string;
  imageSrc: string;
  side: 'left' | 'right';
}

function PlayerCard({ name, fullName, nickname, number, tag, position, imageSrc, side }: PlayerCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-[#BEFF00]/40 bg-gradient-to-b from-[#1A2E7A]/80 to-[#0D1B4B]/90 backdrop-blur-sm`}
      data-hoverable="true"
    >
      {/* Number badge */}
      <div className="absolute top-3 left-3 z-10">
        <div className="w-10 h-10 rounded-full bg-[#BEFF00] flex items-center justify-center">
          <span className="font-black text-[#0D1B4B] text-lg leading-none">{number}</span>
        </div>
      </div>

      {/* Tag */}
      <div className="absolute top-3 right-3 z-10">
        <span className="bg-[#BEFF00]/20 border border-[#BEFF00]/40 text-[#BEFF00] text-[10px] font-bold tracking-widest px-2 py-1 rounded-full">
          {tag}
        </span>
      </div>

      {/* Photo */}
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, 320px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B4B] via-transparent to-transparent" />
      </div>

      {/* Info */}
      <div className="p-4 text-center">
        <div className="text-[#BEFF00] text-xs font-bold tracking-widest uppercase mb-1">{position}</div>
        <div className="text-white font-black text-xl leading-tight mb-1">{name}</div>
        <div className="text-white/50 text-xs italic mb-2">&quot;{nickname}&quot;</div>
        <div className="h-px bg-[#BEFF00]/20 mb-2" />
        <div className="text-white/40 text-[10px] font-bold tracking-wider uppercase">{fullName}</div>
      </div>

      {/* Pop-art corner accent */}
      <div className={`absolute bottom-0 ${side === 'left' ? 'right-0' : 'left-0'} w-6 h-6 bg-[#BEFF00]/20`}
        style={{ clipPath: side === 'left' ? 'polygon(100% 0, 100% 100%, 0 100%)' : 'polygon(0 0, 100% 100%, 0 100%)' }}
      />
    </div>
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
