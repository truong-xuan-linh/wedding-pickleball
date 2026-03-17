'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface BackgroundMusicProps {
  autoPlay?: boolean;
}

export default function BackgroundMusic({ autoPlay = true }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;
    audio.loop = true;

    if (autoPlay) {
      const tryPlay = () => {
        audio.play().then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        }).catch(() => {
          // Autoplay blocked, wait for user interaction
        });
      };

      const onFirstInteraction = () => {
        if (!hasInteracted) {
          tryPlay();
          document.removeEventListener('click', onFirstInteraction);
          document.removeEventListener('touchstart', onFirstInteraction);
        }
      };

      tryPlay();
      document.addEventListener('click', onFirstInteraction);
      document.addEventListener('touchstart', onFirstInteraction);

      return () => {
        document.removeEventListener('click', onFirstInteraction);
        document.removeEventListener('touchstart', onFirstInteraction);
      };
    }
  }, [autoPlay, hasInteracted]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/background-music.mp3" preload="auto" />
      <button
        onClick={toggle}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#BEFF00] text-[#0D1B4B] flex items-center justify-center shadow-lg hover:scale-110 transition-transform active:scale-95"
        title={isPlaying ? 'Tắt nhạc' : 'Bật nhạc'}
      >
        {isPlaying ? (
          <Volume2 size={20} strokeWidth={2.5} />
        ) : (
          <VolumeX size={20} strokeWidth={2.5} />
        )}
        {/* Pulse ring when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-[#BEFF00] animate-ping opacity-40" />
        )}
      </button>
    </>
  );
}
