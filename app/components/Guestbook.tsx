'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { weddingData } from '../lib/weddingData';

interface GuestMessage {
  id: number;
  name: string;
  message: string;
  time: string;
  avatar: string;
  isNew?: boolean;
}

export default function Guestbook() {
  const [messages, setMessages] = useState<GuestMessage[]>(weddingData.guestbook as GuestMessage[]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSending(true);
    await new Promise(r => setTimeout(r, 800));

    const newMsg: GuestMessage = {
      id: Date.now(),
      name: name.trim(),
      message: message.trim(),
      time: 'Vừa xong',
      avatar: ['🌸', '⭐', '💚', '🏓', '✨', '🌟'][Math.floor(Math.random() * 6)],
      isNew: true,
    };

    setMessages(prev => [newMsg, ...prev]);
    setName('');
    setMessage('');
    setSending(false);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="guestbook" className="py-20 bg-[#0D1B4B] relative overflow-hidden">
      <div className="absolute inset-0 halftone-bg opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">SIDE-OUT VIEW</div>
          <h2 className="text-white font-black text-3xl md:text-5xl">SỔ LƯU BÚT</h2>
          <p className="mt-3 text-white/50 text-sm">Gửi lời chúc đến cặp đôi — tên bạn sẽ xuất hiện trên bảng đấu! 🏆</p>
          <div className="mt-3 h-1 w-24 mx-auto bg-[#BEFF00] rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Form — dùng y animation thay x để tránh lệch trên mobile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[420px] lg:shrink-0"
          >
            <div className="bg-[#1A2E7A]/50 border border-[#BEFF00]/20 rounded-2xl p-5 sm:p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="score-font text-[#BEFF00] text-xs tracking-widest opacity-70">SEND YOUR DINK</div>
                  <div className="text-white font-black text-lg">Gửi Lời Chúc</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#BEFF00]/10 border border-[#BEFF00]/30 flex items-center justify-center text-2xl shrink-0">
                  🏓
                </div>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="block text-[#BEFF00] text-xs font-bold tracking-widest mb-2 uppercase">
                    Tên của bạn
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Nhập tên..."
                    maxLength={50}
                    className="w-full bg-[#0D1B4B] border border-[#BEFF00]/30 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#BEFF00] transition-colors text-sm"
                    required
                    data-hoverable="true"
                  />
                </div>

                <div>
                  <label className="block text-[#BEFF00] text-xs font-bold tracking-widest mb-2 uppercase">
                    Lời chúc
                  </label>
                  <textarea
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Gửi lời chúc tốt đẹp nhất đến Đức Anh & Minh Châu..."
                    maxLength={300}
                    rows={4}
                    className="w-full bg-[#0D1B4B] border border-[#BEFF00]/30 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#BEFF00] transition-colors resize-none text-sm"
                    required
                    data-hoverable="true"
                  />
                  <div className="text-right text-white/30 text-xs mt-1">{message.length}/300</div>
                </div>

                <button
                  type="submit"
                  disabled={sending || !name.trim() || !message.trim()}
                  className="w-full bg-[#BEFF00] text-[#0D1B4B] font-black py-3.5 rounded-xl uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 text-sm"
                  data-hoverable="true"
                >
                  {sending ? (
                    <span className="animate-spin">🏓</span>
                  ) : (
                    <>
                      <Send size={16} strokeWidth={2.5} />
                      <span>Gửi Lời Chúc</span>
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-[#BEFF00]/10 border border-[#BEFF00]/30 rounded-xl p-3 text-center text-[#BEFF00] text-sm font-bold"
                    >
                      🏆 Lời chúc đã được gửi! Cảm ơn bạn!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          {/* Sidebar messages — "Side-out View" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-full flex-1 min-w-0"
          >
            {/* Tournament header */}
            <div className="bg-[#1A2E7A]/40 border border-[#BEFF00]/20 rounded-t-2xl px-4 py-3 flex items-center justify-between gap-2">
              <div className="score-font text-[#BEFF00] text-xs tracking-widest truncate">SEEDS RANKING — LỜI CHÚC</div>
              <div className="bg-[#BEFF00] text-[#0D1B4B] font-black text-xs px-3 py-1 rounded-full shrink-0">
                {messages.length} entries
              </div>
            </div>

            {/* Messages list */}
            <div
              ref={sidebarRef}
              className="bg-[#1A2E7A]/20 border-x border-b border-[#BEFF00]/20 rounded-b-2xl overflow-y-auto guestbook-scroll"
              style={{ maxHeight: '520px' }}
            >
              <AnimatePresence>
                {messages.map((msg, i) => (
                  <motion.div
                    key={msg.id}
                    initial={msg.isNew ? { opacity: 0, y: -10 } : { opacity: 1 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: msg.isNew ? 0 : i * 0.03 }}
                    className="flex items-start gap-3 px-4 py-4 border-b border-[#BEFF00]/10 hover:bg-[#BEFF00]/5 transition-colors"
                  >
                    {/* Rank */}
                    <div className="shrink-0 flex flex-col items-center gap-1">
                      <div className="score-font text-[#BEFF00]/40 text-xs">#{String(i + 1).padStart(2, '0')}</div>
                      <div className="w-9 h-9 rounded-full bg-[#0D1B4B] border border-[#BEFF00]/20 flex items-center justify-center text-lg">
                        {msg.avatar}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-white font-black text-sm">{msg.name}</span>
                        {msg.isNew && (
                          <span className="bg-[#BEFF00] text-[#0D1B4B] text-[10px] font-black px-1.5 py-0.5 rounded-full">NEW</span>
                        )}
                      </div>
                      <p className="text-white/70 text-sm leading-relaxed break-words">{msg.message}</p>
                      <div className="text-white/30 text-xs mt-1">{msg.time}</div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
