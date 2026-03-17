'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { weddingData } from '../lib/weddingData';

export default function PhotoAlbum() {
  const [selected, setSelected] = useState<number | null>(null);

  const openPhoto = (id: number) => setSelected(id);
  const closePhoto = () => setSelected(null);
  const prev = () => {
    if (selected === null) return;
    const idx = weddingData.photos.findIndex(p => p.id === selected);
    const newIdx = (idx - 1 + weddingData.photos.length) % weddingData.photos.length;
    setSelected(weddingData.photos[newIdx].id);
  };
  const next = () => {
    if (selected === null) return;
    const idx = weddingData.photos.findIndex(p => p.id === selected);
    const newIdx = (idx + 1) % weddingData.photos.length;
    setSelected(weddingData.photos[newIdx].id);
  };

  const selectedPhoto = weddingData.photos.find(p => p.id === selected);

  return (
    <section id="album" className="py-20 bg-gradient-to-b from-[#0D1B4B] to-[#1A2E7A] relative overflow-hidden">
      <div className="absolute inset-0 halftone-bg opacity-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">HIGHLIGHT REEL</div>
          <h2 className="text-white font-black text-3xl md:text-5xl">ALBUM ẢNH</h2>
          <div className="mt-3 h-1 w-24 mx-auto bg-[#BEFF00] rounded-full" />
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
          {weddingData.photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.05 }}
              className="break-inside-avoid"
              data-hoverable="true"
            >
              <button
                onClick={() => openPhoto(photo.id)}
                className="relative block w-full group overflow-hidden rounded-xl border border-[#BEFF00]/20 hover:border-[#BEFF00] transition-all"
              >
                <div className="relative aspect-square">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-400"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B4B]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-white text-xs font-bold truncate">{photo.caption}</p>
                  </div>
                  {/* Hover badge */}
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#BEFF00] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[#0D1B4B] text-xs font-black">+</span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[8000] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closePhoto}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh]"
              onClick={e => e.stopPropagation()}
            >
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#BEFF00]/40 aspect-[4/3] max-h-[75vh]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>

              {/* Caption */}
              <div className="mt-4 text-center">
                <span className="text-[#BEFF00] font-bold tracking-widest text-sm uppercase">
                  #{selectedPhoto.id.toString().padStart(2, '0')} — {selectedPhoto.caption}
                </span>
              </div>

              {/* Controls */}
              <button
                onClick={closePhoto}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-[#BEFF00] text-[#0D1B4B] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <X size={18} strokeWidth={3} />
              </button>
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0D1B4B]/80 border border-[#BEFF00]/40 text-white flex items-center justify-center hover:bg-[#BEFF00] hover:text-[#0D1B4B] transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0D1B4B]/80 border border-[#BEFF00]/40 text-white flex items-center justify-center hover:bg-[#BEFF00] hover:text-[#0D1B4B] transition-all"
              >
                <ChevronRight size={20} />
              </button>

              {/* Photo counter */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 score-font text-white/50 text-xs tracking-widest">
                {weddingData.photos.findIndex(p => p.id === selected) + 1} / {weddingData.photos.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
