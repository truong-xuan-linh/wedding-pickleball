'use client';

import { motion } from 'framer-motion';
import { weddingData } from '../lib/weddingData';

export default function Footer() {
  const { sponsor } = weddingData;

  return (
    <footer className="relative bg-[#0D1B4B] border-t border-[#BEFF00]/10 overflow-hidden">
      <div className="absolute inset-0 halftone-bg opacity-10" />
      <div className="zigzag absolute top-0 left-0 right-0 rotate-180 opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
        {/* Pickleball icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-6"
        >
          <svg width="48" height="48" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="#BEFF00" opacity="0.3" />
            {[[12, 12], [20, 10], [28, 12], [10, 20], [18, 18], [26, 18], [30, 22], [12, 28], [20, 30], [28, 28]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="2" fill="#BEFF00" opacity="0.5" />
            ))}
          </svg>
        </motion.div>

        {/* Names */}
        <div className="text-white/40 text-xs tracking-widest uppercase mb-2">Game, Set & Match</div>
        <h2 className="text-white font-black text-3xl md:text-4xl mb-1">
          {weddingData.groom.name} <span className="text-[#BEFF00]">×</span> {weddingData.bride.name}
        </h2>
        <div className="score-font text-[#BEFF00]/60 text-sm tracking-widest mb-8">
          {weddingData.wedding.dateDisplay} ✦ {weddingData.wedding.hashtag}
        </div>

        {/* Divider */}
        <div className="h-px bg-[#BEFF00]/10 mb-8" />

        {/* L'amour brand */}
        <div className="mb-4">
          <div className="text-white/30 text-xs tracking-widest uppercase mb-2">Thiệp cưới online được tạo bởi</div>
          <a
            href={sponsor.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
            data-hoverable="true"
          >
            <div className="inline-flex items-center gap-3 bg-[#BEFF00]/5 border border-[#BEFF00]/20 rounded-full px-6 py-3 hover:bg-[#BEFF00]/10 transition-colors">
              <span className="text-[#BEFF00] font-black text-xl italic">l&apos;amour</span>
              <span className="text-white/40 text-xs">✦ Thiệp Cưới Online</span>
            </div>
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {[
            { href: sponsor.website, label: '🌐 Website', color: '#BEFF00' },
            { href: sponsor.tiktok, label: '🎵 TikTok', color: '#FFE600' },
            { href: sponsor.instagram, label: '📸 Instagram', color: '#FF2D78' },
            { href: sponsor.facebook, label: '👥 Facebook', color: '#4299E1' },
          ].map(({ href, label, color }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-1"
              style={{ '--hover-color': color } as React.CSSProperties}
              data-hoverable="true"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-8 text-white/20 text-xs">
          Made with 💚 & 🏓 in Sài Gòn
        </div>
      </div>
    </footer>
  );
}
