'use client';

import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { weddingData } from '../lib/weddingData';

export default function OurStory() {
  return (
    <section id="story" className="py-20 bg-[#0D1B4B] relative overflow-hidden">
      <div className="absolute inset-0 court-lines opacity-30" />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">MATCH HISTORY</div>
          <h2 className="text-white font-black text-3xl md:text-5xl">CHUYỆN TÌNH CỦA CHÚNG TÔI</h2>
          <div className="mt-3 h-1 w-24 mx-auto bg-[#BEFF00] rounded-full" />
        </motion.div>

        {/* Story timeline */}
        <div className="flex flex-col gap-16">
          {weddingData.story.map((item, i) => (
            <StoryItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryItem({ item, index }: { item: typeof weddingData.story[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12`}
    >
      {/* Photo */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex-1 w-full max-w-sm mx-auto md:max-w-none"
        data-hoverable="true"
      >
        <div className="relative group">
          {/* Pop-art shadow */}
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#BEFF00] rounded-2xl opacity-30" />
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#BEFF00]/40 aspect-[4/3] group-hover:translate-x-[-4px] group-hover:translate-y-[-4px] transition-transform duration-300">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-[#BEFF00]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        className="flex-1"
      >
        <div className="flex items-center gap-3 mb-4">
          {/* Year badge */}
          <div className="bg-[#BEFF00] text-[#0D1B4B] font-black text-lg px-4 py-1 rounded-full score-font">
            {item.year}
          </div>
          {/* Event tag */}
          <div className="border border-[#BEFF00]/40 text-[#BEFF00] text-xs font-bold px-3 py-1 rounded-full tracking-widest">
            {item.event}
          </div>
        </div>

        {/* Label */}
        <div className="text-[#BEFF00]/60 text-sm font-bold tracking-widest uppercase mb-2">
          {item.label}
        </div>

        {/* Title */}
        <h3 className="text-white font-black text-2xl md:text-3xl mb-4 leading-tight">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-white/70 text-base leading-relaxed">
          {item.desc}
        </p>

        {/* Decorative line */}
        <div className="mt-6 flex items-center gap-3">
          <div className="h-0.5 w-12 bg-[#BEFF00]/40" />
          <PickleballSmall />
          <div className="h-0.5 flex-1 bg-[#BEFF00]/20" />
        </div>
      </motion.div>
    </div>
  );
}

function PickleballSmall() {
  return (
    <svg width="16" height="16" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="18" fill="#BEFF00" opacity="0.4" />
      {[[13, 13], [20, 10], [27, 13], [10, 20], [20, 20], [30, 20], [13, 27], [20, 30], [27, 27]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.5" fill="#0D1B4B" />
      ))}
    </svg>
  );
}
