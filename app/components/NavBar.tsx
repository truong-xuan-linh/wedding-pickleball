'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingData } from '../lib/weddingData';

const navLinks = [
  { href: '#countdown', label: 'Đếm Ngược' },
  { href: '#story', label: 'Chuyện Tình' },
  { href: '#details', label: 'Lịch Trình' },
  { href: '#album', label: 'Album' },
  { href: '#players', label: 'Cặp Đôi' },
  { href: '#game', label: '🏓 Game' },
  { href: '#guestbook', label: 'Lưu Bút' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D1B4B]/95 backdrop-blur-md border-b border-[#BEFF00]/20 shadow-[0_2px_20px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-full bg-[#BEFF00] flex items-center justify-center">
              <span className="text-[#0D1B4B] font-black text-xs">🏓</span>
            </div>
            <span className="text-white font-black text-sm tracking-wider hidden sm:block">
              {weddingData.groom.name} × {weddingData.bride.name}
            </span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-white/60 hover:text-[#BEFF00] text-xs font-bold tracking-wider px-3 py-1.5 rounded-full hover:bg-[#BEFF00]/10 transition-all"
                data-hoverable="true"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Date badge */}
          <div className="hidden sm:flex items-center gap-2 bg-[#BEFF00]/10 border border-[#BEFF00]/20 rounded-full px-3 py-1">
            <span className="score-font text-[#BEFF00] text-xs">{weddingData.wedding.dateDisplay}</span>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden w-9 h-9 rounded-full bg-[#BEFF00]/10 border border-[#BEFF00]/20 flex items-center justify-center text-white"
            data-hoverable="true"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-14 left-0 right-0 z-[499] bg-[#0D1B4B]/98 backdrop-blur-md border-b border-[#BEFF00]/20 py-4"
          >
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left px-6 py-3 text-white/70 hover:text-[#BEFF00] hover:bg-[#BEFF00]/5 font-bold tracking-wider text-sm transition-colors"
                data-hoverable="true"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
