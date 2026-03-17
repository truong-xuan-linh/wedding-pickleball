'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type GameState = 'idle' | 'playing' | 'gameover';

export default function DinkGame() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleGameOver = useCallback((finalScore: number) => {
    setGameState('gameover');
    setScore(finalScore);
    setHighScore(prev => Math.max(prev, finalScore));
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setGameState('playing');
  }, []);

  return (
    <section id="game" className="py-20 bg-[#1A2E7A] relative overflow-hidden">
      <div className="absolute inset-0 halftone-bg opacity-20" />
      <div className="zigzag absolute top-0 left-0 right-0 rotate-180" />

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="score-font text-[#BEFF00] text-xs tracking-[0.5em] mb-2 opacity-80">MINI GAME</div>
          <h2 className="text-white font-black text-3xl md:text-4xl">DINK CHALLENGE 🏓</h2>
          <p className="mt-3 text-white/60 text-sm max-w-md mx-auto">
            Giữ quả bóng không rơi khỏi vợt! Di chuyển chuột/ngón tay để điều khiển.
          </p>
          {highScore > 0 && (
            <div className="mt-2 score-font text-[#FFE600] text-sm tracking-widest">
              🏆 BEST: {highScore}
            </div>
          )}
        </motion.div>

        <div className="flex justify-center">
          <GameCanvas
            gameState={gameState}
            onScoreChange={setScore}
            onGameOver={handleGameOver}
          />
        </div>

        {gameState === 'idle' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-6">
            <button
              onClick={startGame}
              className="bg-[#BEFF00] text-[#0D1B4B] font-black text-lg px-10 py-4 rounded-full uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(190,255,0,0.4)]"
            >
              🏓 BẮT ĐẦU CHƠI
            </button>
          </motion.div>
        )}

        {gameState === 'gameover' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-6 space-y-4"
          >
            <div className="text-white font-black text-2xl">
              {score >= 30 ? '🏆 CHAMPION!' : score >= 15 ? '💪 PRO PLAYER!' : '🏓 KEEP DINKING!'}
            </div>
            <div className="score-font text-[#BEFF00] text-4xl">{score} pts</div>
            <button
              onClick={startGame}
              className="bg-[#BEFF00] text-[#0D1B4B] font-black text-base px-8 py-3 rounded-full uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform"
            >
              🔄 CHƠI LẠI
            </button>
          </motion.div>
        )}
      </div>

      <div className="zigzag absolute bottom-0 left-0 right-0" />
    </section>
  );
}

interface GameCanvasProps {
  gameState: GameState;
  onScoreChange: (s: number) => void;
  onGameOver: (finalScore: number) => void;
}

function GameCanvas({ gameState, onScoreChange, onGameOver }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dùng refs cho callbacks để tránh recreate gameLoop khi score thay đổi
  const onScoreChangeRef = useRef(onScoreChange);
  onScoreChangeRef.current = onScoreChange;
  const onGameOverRef = useRef(onGameOver);
  onGameOverRef.current = onGameOver;

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  // Tất cả game state trong một ref duy nhất
  const g = useRef({
    ballX: 200, ballY: 100,
    ballVX: 2.5, ballVY: 3,
    paddleX: 140, paddleW: 120, paddleH: 12,
    score: 0,
    running: false,
    animId: 0,
    lastTime: 0,
    gravity: 0.25,
    baseBouce: -9,
  });

  const W = 400;
  const H = 320;
  const BR = 13; // ball radius

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const s = g.current;

    // Clear
    ctx.fillStyle = '#0D1B4B';
    ctx.fillRect(0, 0, W, H);

    // Court grid (batched for perf)
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(190,255,0,0.07)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.moveTo(x, 0); ctx.lineTo(x, H);
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    ctx.stroke();

    // Kitchen line
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(190,255,0,0.18)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 8]);
    ctx.moveTo(0, H * 0.62); ctx.lineTo(W, H * 0.62);
    ctx.stroke();
    ctx.setLineDash([]);

    // Score
    ctx.fillStyle = '#BEFF00';
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`SCORE: ${s.score}`, 10, 22);

    // ---------- PADDLE ----------
    const px = s.paddleX;
    const py = H - 38;
    const pw = s.paddleW;
    const ph = s.paddleH;

    ctx.fillStyle = '#BEFF00';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 5);
    ctx.fill();

    // Paddle holes
    ctx.fillStyle = 'rgba(13,27,75,0.7)';
    for (let i = 0; i < 5; i++) {
      const hx = px + (pw / 6) * (i + 1);
      ctx.beginPath();
      ctx.arc(hx, py + ph / 2, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Paddle handle
    ctx.fillStyle = '#1A2E7A';
    ctx.beginPath();
    ctx.roundRect(px + pw / 2 - 7, py + ph, 14, 12, 3);
    ctx.fill();

    // ---------- BALL ----------
    const bx = s.ballX;
    const by = s.ballY;

    // Glow (drawn first, under ball)
    const grd = ctx.createRadialGradient(bx, by, 0, bx, by, BR * 2.5);
    grd.addColorStop(0, 'rgba(190,255,0,0.25)');
    grd.addColorStop(1, 'rgba(190,255,0,0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(bx, by, BR * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Ball body
    ctx.fillStyle = '#BEFF00';
    ctx.beginPath();
    ctx.arc(bx, by, BR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(13,27,75,0.9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Ball holes
    ctx.fillStyle = 'rgba(13,27,75,0.8)';
    const holes = [
      [-5, -5], [5, -5],
      [-6, 2], [6, 2],
      [0, 6],
    ];
    for (const [dx, dy] of holes) {
      ctx.beginPath();
      ctx.arc(bx + dx, by + dy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [W, H]);

  // Stable game loop — không phụ thuộc vào state React
  const gameLoop = useCallback((timestamp: number) => {
    const s = g.current;
    if (!s.running) return;

    // Delta time cap để tránh lag spike (e.g. tab switch)
    const dt = Math.min(timestamp - s.lastTime, 32);
    s.lastTime = timestamp;
    const step = dt / 16.67; // normalized to 60fps

    s.ballY += s.ballVY * step;
    s.ballX += s.ballVX * step;
    s.ballVY += s.gravity * step;

    // Wall bounces
    if (s.ballX - BR <= 0)  { s.ballX = BR;     s.ballVX =  Math.abs(s.ballVX); }
    if (s.ballX + BR >= W)  { s.ballX = W - BR;  s.ballVX = -Math.abs(s.ballVX); }
    if (s.ballY - BR <= 0)  { s.ballY = BR;      s.ballVY =  Math.abs(s.ballVY) * 0.8; }

    // Paddle collision
    const py = H - 38;
    if (
      s.ballVY > 0 &&
      s.ballY + BR >= py &&
      s.ballY - BR <= py + s.paddleH + 6 &&
      s.ballX >= s.paddleX &&
      s.ballX <= s.paddleX + s.paddleW
    ) {
      s.ballY = py - BR; // snap above paddle
      const bounceV = s.baseBouce - s.score * 0.04;
      s.ballVY = Math.max(bounceV, -15); // cap max speed
      const hitPos = (s.ballX - s.paddleX) / s.paddleW; // 0..1
      s.ballVX = (hitPos - 0.5) * 7;
      s.score += 1;
      onScoreChangeRef.current(s.score);
    }

    // Ball fell off
    if (s.ballY - BR > H) {
      s.running = false;
      render();
      onGameOverRef.current(s.score);
      return;
    }

    render();
    s.animId = requestAnimationFrame(gameLoop);
  }, [H, W, BR, render]);

  // Input
  const handleInput = useCallback((clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = W / rect.width;
    const x = (clientX - rect.left) * scale;
    g.current.paddleX = Math.max(0, Math.min(W - g.current.paddleW, x - g.current.paddleW / 2));
  }, [W]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onMM = (e: MouseEvent) => handleInput(e.clientX);
    const onT = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches[0]) handleInput(e.touches[0].clientX);
    };
    canvas.addEventListener('mousemove', onMM);
    canvas.addEventListener('touchmove', onT, { passive: false });
    canvas.addEventListener('touchstart', onT, { passive: false });
    return () => {
      canvas.removeEventListener('mousemove', onMM);
      canvas.removeEventListener('touchmove', onT);
      canvas.removeEventListener('touchstart', onT);
    };
  }, [handleInput]);

  useEffect(() => {
    const s = g.current;
    if (gameState === 'playing') {
      s.ballX = W / 2;
      s.ballY = H / 3;
      s.ballVX = 2.5;
      s.ballVY = 3;
      s.paddleX = W / 2 - s.paddleW / 2;
      s.score = 0;
      s.running = true;
      s.lastTime = performance.now();
      cancelAnimationFrame(s.animId);
      s.animId = requestAnimationFrame(gameLoop);
    } else {
      s.running = false;
      cancelAnimationFrame(s.animId);
      render();
    }
    return () => {
      s.running = false;
      cancelAnimationFrame(s.animId);
    };
  }, [gameState, gameLoop, render, W, H]);

  useEffect(() => { render(); }, [render]);

  return (
    <div className="relative w-full max-w-[400px]">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="rounded-2xl border-2 border-[#BEFF00]/40 shadow-[0_0_30px_rgba(190,255,0,0.15)] block w-full"
        style={{ touchAction: 'none' }}
      />
      {gameState === 'idle' && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#0D1B4B]/70 backdrop-blur-sm">
          <div className="text-center px-4">
            <div className="text-5xl mb-3">🏓</div>
            <div className="text-white font-black text-xl">DINK CHALLENGE</div>
            <div className="text-white/50 text-sm mt-1">Di chuyển chuột/ngón tay để điều khiển vợt</div>
          </div>
        </div>
      )}
    </div>
  );
}
