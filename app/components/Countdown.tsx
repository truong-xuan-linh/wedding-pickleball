'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../lib/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isOver, setIsOver] = useState(false);

  useEffect(() => {
    const target = weddingData.wedding.dateTimestamp;
    const update = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setIsOver(true);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="py-20 relative overflow-hidden bg-[#0D1B4B]">
      <div className="absolute inset-0 court-lines opacity-50" />

      {/* Zigzag top */}
      <div className="zigzag absolute top-0 left-0 right-0" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">
            MATCH STARTS IN
          </div>
          <h2 className="text-white font-black text-3xl md:text-5xl mb-12">
            ĐẾM NGƯỢC ĐẾN NGÀY CƯỚI
          </h2>
        </motion.div>

        {isOver ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-[#BEFF00] font-black text-4xl md:text-6xl neon-text"
          >
            🏆 GAME, SET, MATCH! 🏆
          </motion.div>
        ) : (
          <div className="grid grid-cols-4 gap-3 md:gap-6">
            {[
              { value: timeLeft.days, label: 'NGÀY', sublabel: 'DAYS' },
              { value: timeLeft.hours, label: 'GIỜ', sublabel: 'HRS' },
              { value: timeLeft.minutes, label: 'PHÚT', sublabel: 'MIN' },
              { value: timeLeft.seconds, label: 'GIÂY', sublabel: 'SEC' },
            ].map(({ value, label, sublabel }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <ScoreUnit value={value} label={label} sublabel={sublabel} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Date display */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 inline-flex items-center gap-4 bg-[#1A2E7A]/60 border border-[#BEFF00]/30 rounded-full px-8 py-3"
        >
          <span className="text-[#BEFF00] text-xl">📅</span>
          <span className="text-white font-bold tracking-widest text-lg">
            {weddingData.wedding.dayOfWeek}, {weddingData.wedding.dateDisplay}
          </span>
        </motion.div>
      </div>

      {/* Zigzag bottom */}
      <div className="zigzag absolute bottom-0 left-0 right-0 rotate-180" />
    </section>
  );
}

function ScoreUnit({ value, label, sublabel }: { value: number; label: string; sublabel: string }) {
  const display = String(value).padStart(2, '0');

  return (
    <div className="relative">
      {/* Main box — scoreboard style */}
      <div className="bg-[#0D1B4B] border-2 border-[#BEFF00] rounded-xl overflow-hidden shadow-[0_0_20px_rgba(190,255,0,0.2)]">
        {/* Top half */}
        <div className="relative bg-[#1A2E7A] py-3 md:py-5 border-b border-[#BEFF00]/30">
          <span className="score-font text-[#BEFF00] text-4xl md:text-6xl neon-text block text-center">
            {display}
          </span>
        </div>

        {/* Bottom half */}
        <div className="py-2 md:py-3 bg-[#0D1B4B] text-center">
          <div className="text-white font-bold text-xs md:text-sm tracking-widest">{label}</div>
          <div className="text-white/30 text-[10px] tracking-widest">{sublabel}</div>
        </div>
      </div>

      {/* Corner screws decoration */}
      {['top-1 left-1', 'top-1 right-1', 'bottom-1 left-1', 'bottom-1 right-1'].map((pos) => (
        <div key={pos} className={`absolute ${pos} w-2 h-2 rounded-full bg-[#BEFF00]/30`} />
      ))}
    </div>
  );
}
