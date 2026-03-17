'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const trailPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only show on desktop (pointer: fine)
    const mq = window.matchMedia('(pointer: fine)');
    if (!mq.matches) return;

    setIsVisible(true);

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      }
    };

    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a') || target.closest('[data-hoverable]')) {
        setIsHovering(true);
      }
    };

    const onLeave = () => setIsHovering(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    let rafId: number;
    const animateTrail = () => {
      trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.12;
      trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.12;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trailPos.current.x - 6}px, ${trailPos.current.y - 6}px)`;
      }
      rafId = requestAnimationFrame(animateTrail);
    };
    rafId = requestAnimationFrame(animateTrail);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Paddle cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform"
        style={{ willChange: 'transform' }}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          style={{
            transform: isHovering ? 'scale(1.3) rotate(-20deg)' : 'rotate(-30deg)',
            transition: 'transform 0.2s ease',
            filter: 'drop-shadow(0 0 6px #BEFF00)',
          }}
        >
          {/* Paddle head */}
          <ellipse cx="20" cy="15" rx="14" ry="14" fill="#BEFF00" stroke="#0D1B4B" strokeWidth="2" />
          {/* Holes pattern */}
          {[
            [14, 10], [20, 10], [26, 10],
            [11, 15], [17, 15], [23, 15], [29, 15],
            [14, 20], [20, 20], [26, 20],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.5" fill="#0D1B4B" opacity="0.6" />
          ))}
          {/* Handle */}
          <rect x="17" y="28" width="6" height="11" rx="3" fill="#1A2E7A" stroke="#BEFF00" strokeWidth="1.5" />
          <rect x="17" y="26" width="6" height="4" rx="1" fill="#0D1B4B" />
        </svg>
      </div>

      {/* Ball trail */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{ willChange: 'transform' }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: '#BEFF00',
            opacity: 0.6,
            boxShadow: '0 0 8px #BEFF00',
          }}
        />
      </div>
    </>
  );
}
