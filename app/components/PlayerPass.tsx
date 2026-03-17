'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { weddingData } from '../lib/weddingData';

export default function PlayerPass() {
  return (
    <section id="players" className="py-20 bg-[#0D1B4B] relative overflow-hidden">
      <div className="absolute inset-0 court-lines opacity-30" />
      <div className="absolute inset-0 halftone-bg opacity-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">PLAYER PROFILES</div>
          <h2 className="text-white font-black text-3xl md:text-5xl">HỒ SƠ VẬN ĐỘNG VIÊN</h2>
          <div className="mt-3 h-1 w-24 mx-auto bg-[#BEFF00] rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { player: weddingData.groom, image: '/3.webp', accent: '#BEFF00' },
            { player: weddingData.bride, image: '/5.webp', accent: '#FFE600' },
          ].map(({ player, image, accent }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              data-hoverable="true"
            >
              <PassCard player={player} image={image} accent={accent} />
            </motion.div>
          ))}
        </div>

        {/* Joint message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <div className="rounded-2xl border border-[#BEFF00]/30 bg-[#1A2E7A]/30 p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 halftone-bg opacity-20" />
            <div className="relative z-10">
              <div className="text-4xl mb-4">💌</div>
              <h3 className="text-[#BEFF00] font-black text-xl mb-4">Thông Điệp Từ Chúng Tôi</h3>
              <blockquote className="text-white/80 text-base sm:text-lg leading-relaxed italic max-w-2xl mx-auto">
                &ldquo;Chúng tôi đã tìm thấy nhau tại kitchen line — nơi mà mỗi cú dink đều phải thật kiên nhẫn và tinh tế. Tình yêu cũng vậy. Chúng tôi không muốn gì hơn là được chia sẻ khoảnh khắc quan trọng nhất cuộc đời với những người thân yêu nhất.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-4">
                <span className="text-white font-black text-lg">{weddingData.groom.name}</span>
                <div className="w-8 h-8 rounded-full bg-[#BEFF00] flex items-center justify-center shrink-0">
                  <span className="text-[#0D1B4B] font-black">♥</span>
                </div>
                <span className="text-white font-black text-lg">{weddingData.bride.name}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface PassCardProps {
  player: typeof weddingData.groom;
  image: string;
  accent: string;
}

function PassCard({ player, image, accent }: PassCardProps) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl w-full"
      style={{
        background: 'linear-gradient(135deg, #1A2E7A 0%, #0D1B4B 100%)',
        border: `2px solid ${accent}40`,
        boxShadow: `0 0 30px ${accent}20`,
      }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ backgroundColor: `${accent}15`, borderBottom: `1px solid ${accent}30` }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: accent }} />
          <span className="text-xs font-black tracking-widest opacity-80 truncate" style={{ color: accent }}>
            SAIGON DINKS FC
          </span>
        </div>
        {/* Position + year */}
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="text-[#0D1B4B] font-black text-xs px-2 py-0.5 rounded-sm"
            style={{ backgroundColor: accent }}
          >
            {player.position.toUpperCase()}
          </span>
          <span className="score-font text-xs" style={{ color: accent }}>2026</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col sm:flex-row gap-4 p-4 sm:p-5">
        {/* Photo — responsive size */}
        <div className="relative shrink-0 self-center sm:self-start">
          <div
            className="w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden relative"
            style={{ border: `2px solid ${accent}40` }}
          >
            <Image
              src={image}
              alt={player.name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 96px, 112px"
            />
          </div>
          {/* Number badge */}
          <div
            className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center font-black text-sm shadow-md"
            style={{ backgroundColor: accent, color: '#0D1B4B' }}
          >
            {player.number}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="mb-1">
            <span
              className="inline-block text-[10px] font-black tracking-widest px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${accent}20`, color: accent, border: `1px solid ${accent}40` }}
            >
              {player.playerTag}
            </span>
          </div>
          <div className="text-white font-black text-xl leading-tight mt-1">{player.name}</div>
          <div className="text-white/40 text-[11px] font-bold tracking-wider mt-0.5 break-words">{player.fullName}</div>
          <div className="text-white/60 text-xs italic mt-1 break-words">&ldquo;{player.nickname}&rdquo;</div>

          {/* Stats */}
          <div className="mt-3 space-y-1">
            {Object.entries(player.stats).map(([key, val]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                <span className="text-white/40 text-[10px] uppercase tracking-wider w-16 sm:w-20 shrink-0">{key}:</span>
                <span className="text-white/80 text-[10px] font-bold min-w-0 break-words">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="px-4 sm:px-5 pb-5">
        <div className="h-px mb-3" style={{ backgroundColor: `${accent}20` }} />
        <div className="text-white/50 text-xs leading-relaxed">{player.bio}</div>
      </div>
    </div>
  );
}
