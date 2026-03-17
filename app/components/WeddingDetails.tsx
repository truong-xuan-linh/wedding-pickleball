'use client';

import { motion } from 'framer-motion';
import { weddingData } from '../lib/weddingData';

export default function WeddingDetails() {
  const events = [
    {
      ...weddingData.wedding.ceremony,
      type: 'LỄ CƯỚI',
      color: '#BEFF00',
      bgColor: 'rgba(190,255,0,0.08)',
      borderColor: 'rgba(190,255,0,0.4)',
    },
    {
      ...weddingData.wedding.reception,
      type: 'TIỆC CƯỚI',
      color: '#FFE600',
      bgColor: 'rgba(255,230,0,0.08)',
      borderColor: 'rgba(255,230,0,0.4)',
      hall: weddingData.wedding.reception.hall,
    },
    {
      ...weddingData.wedding.afterparty,
      type: 'AFTER PARTY',
      color: '#FF2D78',
      bgColor: 'rgba(255,45,120,0.08)',
      borderColor: 'rgba(255,45,120,0.4)',
    },
  ];

  return (
    <section id="details" className="py-20 bg-gradient-to-b from-[#1A2E7A] to-[#0D1B4B] relative overflow-hidden">
      <div className="absolute inset-0 halftone-bg opacity-15" />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">TOURNAMENT SCHEDULE</div>
          <h2 className="text-white font-black text-3xl md:text-5xl">LỊCH TRÌNH ĐÁM CƯỚI</h2>
          <div className="mt-3 h-1 w-24 mx-auto bg-[#BEFF00] rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#BEFF00]/20 -translate-x-1/2" />

          <div className="flex flex-col gap-8">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row ${i % 2 === 1 ? 'md:flex-row-reverse' : ''} items-center gap-6`}
              >
                {/* Card */}
                <div className="flex-1 w-full">
                  <div
                    className="rounded-2xl p-6 border relative overflow-hidden"
                    style={{ backgroundColor: event.bgColor, borderColor: event.borderColor }}
                  >
                    {/* Type badge */}
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[#0D1B4B] font-black text-xs tracking-widest mb-4"
                      style={{ backgroundColor: event.color }}
                    >
                      <span>{event.icon}</span>
                      <span>{event.type}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="text-white font-black text-xl md:text-2xl mb-1">{event.venue}</div>
                        <div className="text-white/60 text-sm">{event.address}</div>
                        {'hall' in event && event.hall && (
                          <div className="mt-1 text-sm font-bold" style={{ color: event.color }}>{event.hall}</div>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="score-font text-2xl font-black" style={{ color: event.color }}>
                          {event.time}
                        </div>
                        <div className="text-white/40 text-xs mt-1">
                          {weddingData.wedding.dateDisplay}
                        </div>
                      </div>
                    </div>

                    {/* Decorative corner */}
                    <div
                      className="absolute bottom-0 right-0 w-12 h-12 opacity-30"
                      style={{
                        background: event.color,
                        clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
                      }}
                    />
                  </div>
                </div>

                {/* Center dot (timeline) */}
                <div className="hidden md:flex w-12 h-12 shrink-0 rounded-full items-center justify-center border-2 z-10"
                  style={{ backgroundColor: '#0D1B4B', borderColor: event.color, boxShadow: `0 0 15px ${event.color}40` }}>
                  <span className="text-xl">{event.icon}</span>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Map CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-[#1A2E7A]/60 border border-[#BEFF00]/20 rounded-full px-6 py-3 text-white/60 text-sm">
            <span>📍</span>
            <span>TP. Hồ Chí Minh — Vietnam</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
