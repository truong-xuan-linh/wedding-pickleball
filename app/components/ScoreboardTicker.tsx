'use client';

export default function ScoreboardTicker() {
  const items = [
    '🏓 THE PERFECT DINK',
    '✦ ĐỨC ANH × MINH CHÂU ✦',
    '📅 20.06.2026',
    '🏆 SAIGON DINKS FC',
    '💚 MATCH POINT — FOREVER',
    '🏓 #DucAnhMinhChau2026',
    '✦ BEST DOUBLES TEAM ✦',
    '🎾 KITCHEN LINE FOREVER',
    '🏓 THE PERFECT DINK',
    '✦ ĐỨC ANH × MINH CHÂU ✦',
  ];

  return (
    <div className="bg-[#BEFF00] text-[#0D1B4B] overflow-hidden py-2 relative">
      <div
        className="flex whitespace-nowrap animate-ticker"
        style={{ animationDuration: '25s', animationIterationCount: 'infinite', animationTimingFunction: 'linear' }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-block mx-6 font-black text-sm tracking-widest uppercase">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
