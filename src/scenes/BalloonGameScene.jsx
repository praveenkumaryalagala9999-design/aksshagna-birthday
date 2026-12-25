import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

const GOAL = 10;

const BALLOON_THEMES = [
  { name: 'pink', main: '#ff7eb9', light: '#ffd4e9', dark: '#d6478a', rim: '#ffbedf' },
  { name: 'purple', main: '#b894ff', light: '#ede3ff', dark: '#7c53cf', rim: '#d9c6ff' },
  { name: 'yellow', main: '#ffd959', light: '#fff6c7', dark: '#d6a11c', rim: '#ffec9e' },
  { name: 'blue', main: '#7bcaff', light: '#dcf2ff', dark: '#3d8ed1', rim: '#b8e3ff' },
  { name: 'peach', main: '#ffad85', light: '#ffe6d8', dark: '#d97248', rim: '#ffd1b8' },
];

const SPECIAL_MESSAGES = [
  'You are magical!',
  'Keep smiling!',
  'You are super special!',
  'Happy Birthday, Aksshagna!',
  'Shine bright, Princess!',
  'You are so loved! 💖',
];

export function BalloonGameScene({ onNext }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    playing: false,
    popped: 0,
    balloons: [],
    particles: [],
    popups: [],
    clouds: [],
    lastSpawn: 0,
    msgIdx: 0,
    width: 0,
    height: 0,
  });

  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'done'
  const [poppedCount, setPoppedCount] = useState(0);
  const [lastMessage, setLastMessage] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stateRef.current.width = w;
      stateRef.current.height = h;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    // Background soft clouds
    stateRef.current.clouds = Array.from({ length: 6 }, (_, i) => ({
      x: (i / 6) * window.innerWidth + Math.random() * 120,
      y: 80 + Math.random() * (window.innerHeight * 0.55),
      scale: 0.7 + Math.random() * 0.65,
      speed: 8 + Math.random() * 12,
    }));

    const spawnBalloon = (initialY) => {
      const st = stateRef.current;
      const r = st.width < 520 ? 34 + Math.random() * 13 : 40 + Math.random() * 16;
      const theme = BALLOON_THEMES[Math.floor(Math.random() * BALLOON_THEMES.length)];
      const hasMessage = Math.random() < 0.62;
      st.balloons.push({
        id: Math.random(),
        x: r + 24 + Math.random() * Math.max(40, st.width - (r + 24) * 2),
        y: initialY ?? st.height + r + 30,
        r,
        speed: 58 + Math.random() * 58,
        driftAmp: 14 + Math.random() * 18,
        driftFreq: 1.1 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        theme,
        hasMessage,
        wobble: 0,
      });
    };

    const drawCloud = (x, y, s) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = 'rgba(255, 250, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.arc(-28, 10, 26, 0, Math.PI * 2);
      ctx.arc(28, 10, 27, 0, Math.PI * 2);
      ctx.arc(12, -16, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawBalloon = (b, t) => {
      const x = b.x + Math.sin(t * b.driftFreq + b.phase) * b.driftAmp;
      const y = b.y;
      const rx = b.r * 0.92;
      const ry = b.r * 1.14;
      const tilt = Math.cos(t * b.driftFreq + b.phase) * 0.08;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);

      // Curved swaying string
      ctx.beginPath();
      ctx.moveTo(0, ry + 5);
      const sway = Math.sin(t * 2.4 + b.phase) * 12;
      ctx.quadraticCurveTo(sway, ry + 34, -sway * 0.5, ry + 68);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Knot
      ctx.fillStyle = b.theme.dark;
      ctx.beginPath();
      ctx.moveTo(-6, ry + 6);
      ctx.lineTo(6, ry + 6);
      ctx.lineTo(0, ry - 2);
      ctx.closePath();
      ctx.fill();

      // Soft drop shadow
      ctx.save();
      ctx.shadowColor = 'rgba(130, 62, 136, 0.22)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;

      // Glossy radial balloon gradient
      const grad = ctx.createRadialGradient(-rx * 0.34, -ry * 0.34, b.r * 0.1, 0, 0, ry * 1.05);
      grad.addColorStop(0, b.theme.light);
      grad.addColorStop(0.32, b.theme.main);
      grad.addColorStop(0.86, b.theme.dark);
      grad.addColorStop(1, b.theme.rim);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Specular glossy highlight
      ctx.save();
      ctx.translate(-rx * 0.36, -ry * 0.36);
      ctx.rotate(-0.55);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.2, ry * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.beginPath();
      ctx.arc(rx * 0.18, ry * 0.42, rx * 0.085, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Subtle star badge on special message balloons
      if (b.hasMessage) {
        ctx.fillStyle = '#b00020';
        ctx.font = `700 ${Math.round(b.r * 0.45)}px Fredoka, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', 0, ry * 0.12);
      }

      ctx.restore();
      return { x, y, rx, ry };
    };

    let lastTime = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;
      const st = stateRef.current;

      // Pastel sky background gradient
      const bg = ctx.createLinearGradient(0, 0, 0, st.height);
      bg.addColorStop(0, '#c8e7ff');
      bg.addColorStop(0.5, '#f0d8ff');
      bg.addColorStop(1, '#ffd9ec');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, st.width, st.height);

      // Soft twinkling background dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 173.3) % st.width);
        const sy = ((i * 97.7) % (st.height * 0.85));
        const sr = 2 + Math.sin(t * 2.5 + i) * 1.4;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, sr), 0, Math.PI * 2);
        ctx.fill();
      }

      // Clouds
      st.clouds.forEach((c) => {
        c.x += c.speed * dt;
        if (c.x > st.width + 90) c.x = -90;
        drawCloud(c.x, c.y, c.scale);
      });

      // Spawn balloons
      const maxActive = st.width < 520 ? 7 : 10;
      if (st.balloons.length < maxActive && now - st.lastSpawn > 680) {
        spawnBalloon();
        st.lastSpawn = now;
      }

      // Seed ambient balloons on ready screen too!
      if (!st.playing && st.balloons.length < 5) {
        spawnBalloon(st.height * (0.35 + Math.random() * 0.6));
      }

      // Update & draw balloons
      for (let i = st.balloons.length - 1; i >= 0; i--) {
        const b = st.balloons[i];
        b.y -= b.speed * dt;
        const pos = drawBalloon(b, t);
        b.renderX = pos.x;
        b.renderY = pos.y;
        b.renderRx = pos.rx;
        b.renderRy = pos.ry;
        if (b.y < -b.r * 2.4) {
          st.balloons.splice(i, 1);
        }
      }

      // Pop particles & confetti
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.rot += p.vrot * dt;
        p.life -= dt;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.confetti) {
          ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Floating pop message ribbons
      for (let i = st.popups.length - 1; i >= 0; i--) {
        const pop = st.popups[i];
        pop.y -= 42 * dt;
        pop.life -= dt;
        if (pop.life <= 0) {
          st.popups.splice(i, 1);
          continue;
        }
        const alpha = Math.min(1, pop.life / 0.45);
        const popFont = st.width < 420 ? 14 : 17;
        const padX = st.width < 420 ? 11 : 14;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `700 ${popFont}px Fredoka, sans-serif`;
        const tw = ctx.measureText(pop.text).width;
        const maxHalf = Math.min(tw / 2 + padX, st.width / 2 - 12);
        const px = Math.max(maxHalf + 8, Math.min(st.width - maxHalf - 8, pop.x));
        ctx.fillStyle = 'rgba(255, 253, 255, 0.96)';
        ctx.strokeStyle = '#df4f98';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(px - tw / 2 - padX, pop.y - 17, tw + padX * 2, 34, 999);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#b00020';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pop.text, px, pop.y);
        ctx.restore();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, []);

  const spawnBurst = (x, y, theme) => {
    const st = stateRef.current;
    const extras = ['#ffffff', '#ffe57a', '#ff99cc', '#c4a8ff', '#8ad8ff'];
    for (let i = 0; i < 20; i++) {
      const ang = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.35;
      const spd = 90 + Math.random() * 210;
      const life = 0.55 + Math.random() * 0.45;
      st.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 90,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 10,
        size: 4 + Math.random() * 5,
        color: i % 2 === 0 ? theme.main : extras[i % extras.length],
        confetti: i % 3 === 0,
        life,
        maxLife: life,
      });
    }
  };

  const handleCanvasPointer = (e) => {
    soundEngine.unlockAndStart();
    const st = stateRef.current;
    if (!st.playing) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    // Check top-most balloon first with generous touch hit area (extra generous on phones)
    const hitScale = st.width < 520 ? 1.38 : 1.24;
    for (let i = st.balloons.length - 1; i >= 0; i--) {
      const b = st.balloons[i];
      const dx = (px - (b.renderX ?? b.x)) / ((b.renderRx ?? b.r) * hitScale);
      const dy = (py - (b.renderY ?? b.y)) / ((b.renderRy ?? b.r) * (hitScale - 0.04));
      if (dx * dx + dy * dy <= 1) {
        soundEngine.playBalloonPop();
        spawnBurst(b.renderX ?? b.x, b.renderY ?? b.y, b.theme);
        st.balloons.splice(i, 1);

        if (b.hasMessage) {
          const msg = SPECIAL_MESSAGES[st.msgIdx % SPECIAL_MESSAGES.length];
          st.msgIdx += 1;
          setLastMessage(msg);
          st.popups.push({
            x: b.renderX ?? b.x,
            y: b.renderY ?? b.y,
            text: msg,
            life: 1.55,
          });
        } else {
          st.popups.push({
            x: b.renderX ?? b.x,
            y: b.renderY ?? b.y,
            text: 'POP! ✨',
            life: 0.75,
          });
        }

        st.popped += 1;
        setPoppedCount(st.popped);

        if (st.popped >= GOAL) {
          st.playing = false;
          setPhase('done');
          soundEngine.playChestOpen();
        }
        return;
      }
    }
  };

  const startGame = () => {
    soundEngine.unlockAndStart();
    soundEngine.playFairyChime();
    const st = stateRef.current;
    st.popped = 0;
    st.playing = true;
    st.popups = [];
    st.particles = [];
    st.msgIdx = 0;
    setPoppedCount(0);
    setLastMessage('');
    setPhase('playing');
  };

  return (
    <div className="scene-layer">
      <canvas
        ref={canvasRef}
        className="balloon-canvas"
        onPointerDown={handleCanvasPointer}
      />

      <div
        className="ui-overlay"
        style={{
          paddingTop: 'max(70px, calc(env(safe-area-inset-top) + 58px))',
          alignItems: 'center',
        }}
      >
        {/* Counter Pill */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="magic-pill"
          style={{ gap: 10 }}
        >
          <span style={{ fontSize: '1.2rem' }}>🎈</span>
          <span style={{ color: '#b00020' }}>Popped:</span>
          <span style={{ fontSize: '1.12rem', color: '#b00020' }}>
            {Math.min(poppedCount, GOAL)}/{GOAL}
          </span>
        </motion.div>

        {/* Floating Start Card */}
        <AnimatePresence>
          {phase === 'ready' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.86 }}
              transition={{ type: 'spring', stiffness: 170 }}
              className="magic-card interactive"
              style={{
                textAlign: 'center',
                maxWidth: 380,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                marginBottom: 'auto',
                marginTop: 'auto',
              }}
            >
              <div style={{ fontSize: '2.6rem', lineHeight: 1 }}>🎈✨🎈</div>
              <h2 className="title-magical" style={{ fontSize: 'clamp(1.5rem, 5.2vw, 2rem)' }}>
                Magical Balloon Pop!
              </h2>
              <p className="subtitle-dreamy" style={{ fontSize: '1rem', color: '#b00020' }}>
                Pop <strong>{GOAL}</strong> glossy balloons to reveal{' '}
                <strong>sweet birthday wishes!</strong>
              </p>
              <button type="button" className="magic-btn" onClick={startGame}>
                <Play size={18} fill="currentColor" />
                Start Popping!
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion Card */}
        <AnimatePresence>
          {phase === 'done' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.86, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ type: 'spring', stiffness: 170 }}
              className="magic-card interactive"
              style={{
                textAlign: 'center',
                maxWidth: 410,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                marginBottom: 'auto',
                marginTop: 'auto',
              }}
            >
              <div style={{ display: 'flex', gap: 6, color: '#b00020' }}>
                <Sparkles size={20} />
                <span style={{ fontFamily: 'Fredoka, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>
                  10/10 BALLOONS POPPED!
                </span>
                <Sparkles size={20} />
              </div>
              <h2 className="title-magical" style={{ fontSize: 'clamp(1.45rem, 5vw, 1.95rem)' }}>
                Woohoo, Princess Aksshagna! 🎉
              </h2>
              <p className="subtitle-dreamy" style={{ fontSize: '0.98rem', color: '#b00020' }}>
                Now let&apos;s explore your <strong>sweet memory scrapbook!</strong>
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <button type="button" className="magic-btn secondary sm" onClick={startGame}>
                  <RotateCcw size={16} />
                  Replay
                </button>
                <button
                  type="button"
                  className="magic-btn gold sm"
                  onClick={() => {
                    soundEngine.playFairyChime();
                    onNext();
                  }}
                >
                  See Photo Memories
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom hint while playing */}
        {phase === 'playing' && (
          <div style={{ textAlign: 'center' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '6px 16px',
                borderRadius: 999,
                background: 'rgba(255,253,255,0.94)',
                border: '2px solid #fff',
                fontFamily: 'Fredoka, sans-serif',
                fontWeight: 600,
                fontSize: '0.92rem',
                color: '#b00020',
                boxShadow: '0 6px 18px rgba(100, 44, 112, 0.16)',
              }}
            >
              {lastMessage ? `💖 ${lastMessage}` : 'Tap the floating balloons!'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
