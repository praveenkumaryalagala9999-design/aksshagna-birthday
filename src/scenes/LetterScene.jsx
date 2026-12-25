import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { WonderlandEnvironment } from '../components/three/WonderlandEnvironment';
import { TeddyBear3D } from '../components/three/TeddyBear3D';
import { MadeForYouLogo } from '../components/MadeForYouLogo';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { soundEngine } from '../audio/soundEngine';

// Soft pastel Canvas 2D fireworks in the starry sky
function FireworksCanvas({ active }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const palettes = [
      ['#ff99cc', '#ffe3a3', '#ffffff'],
      ['#cbb2ff', '#ffbee0', '#fff7cc'],
      ['#98dcff', '#ffe280', '#ffffff'],
      ['#ffc29c', '#ff99d6', '#fff2b8'],
    ];

    const sparks = [];
    let lastLaunch = 0;

    const launchFirework = () => {
      const cx = window.innerWidth * (0.16 + Math.random() * 0.68);
      const cy = window.innerHeight * (0.14 + Math.random() * 0.34);
      const pal = palettes[Math.floor(Math.random() * palettes.length)];
      const count = 28;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const spd = 48 + Math.random() * 98;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1.4 + Math.random() * 0.7,
          maxLife: 2.0,
          size: 2.2 + Math.random() * 2.4,
          color: pal[i % pal.length],
        });
      }
      if (active) {
        soundEngine.playFirework();
      }
    };

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (active && now - lastLaunch > 1700) {
        launchFirework();
        lastLaunch = now;
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.97;
        s.vy = s.vy * 0.97 + 28 * dt;
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const a = Math.max(0, s.life / s.maxLife);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * a + 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={ref}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 3,
        pointerEvents: 'none',
      }}
    />
  );
}

// Gentle floating pastel hearts
function FloatingHearts() {
  const hearts = [
    { left: '8%', delay: 0, dur: 8.5, emoji: '💖' },
    { left: '22%', delay: 2.2, dur: 9.2, emoji: '💗' },
    { left: '78%', delay: 1.1, dur: 8.8, emoji: '✨' },
    { left: '89%', delay: 3.4, dur: 9.6, emoji: '💕' },
    { left: '48%', delay: 4.5, dur: 10.2, emoji: '🌟' },
    { left: '64%', delay: 0.7, dur: 9.0, emoji: '💖' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 4,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {hearts.map((h, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            bottom: -36,
            left: h.left,
            fontSize: '1.35rem',
            animation: `floatUpHeart ${h.dur}s ${h.delay}s infinite ease-in-out`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}

function LetterBackdropContent() {
  const { camera, size } = useThree();
  const isMobile = size.width < 640;

  useEffect(() => {
    camera.position.set(0, isMobile ? 0.85 : 0.9, isMobile ? 7.8 : 6.8);
    camera.lookAt(0, isMobile ? 0.05 : 0.15, 0);
  }, [camera, isMobile]);

  return (
    <>
      <WonderlandEnvironment night showCastle showMeadow />
      <TeddyBear3D
        position={isMobile ? [0.95, -1.92, -0.3] : [2.15, -1.65, 0.25]}
        rotation={[0, -0.45, 0]}
        scale={isMobile ? 0.68 : 0.86}
        furColor="#e8bc96"
        accentColor="#ff94c8"
        mode="wave"
        partyHat
      />
    </>
  );
}

export function LetterScene({ onReplay }) {
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  useEffect(() => {
    soundEngine.setMusicMode('lullaby');
  }, []);

  const handleOpenEnvelope = () => {
    if (flapOpen) return;
    soundEngine.unlockAndStart();
    soundEngine.playEnvelopeOpen();
    setFlapOpen(true);
    setTimeout(() => {
      setLetterOpen(true);
    }, 680);
  };

  return (
    <div className="scene-layer">
      {/* Twilight Starry Castle + Waving Goodbye Teddy Bear */}
      <div className="canvas-wrapper">
        <ErrorBoundary>
          <Canvas shadows dpr={[1, 2]} camera={{ fov: 44, position: [0, 0.9, 6.8] }}>
            <LetterBackdropContent />
          </Canvas>
        </ErrorBoundary>
      </div>

      {/* Fireworks & Floating Hearts */}
      <FireworksCanvas active={letterOpen} />
      <FloatingHearts />

      <div
        className="ui-overlay"
        style={{
          paddingTop: 'max(66px, calc(env(safe-area-inset-top) + 56px))',
          alignItems: 'center',
          justifyContent: letterOpen ? 'center' : 'space-between',
          gap: 12,
        }}
      >
        <AnimatePresence mode="wait">
          {!letterOpen ? (
            <motion.div
              key="envelope-wrap"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, y: -16 }}
              transition={{ duration: 0.55 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 22,
                marginTop: 'auto',
                marginBottom: 'auto',
                width: '100%',
              }}
            >
              <div style={{ textAlign: 'center', padding: '0 12px' }}>
                <h1
                  className="title-gold-light"
                  style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.35rem)', marginBottom: 6 }}
                >
                  ✨ A Letter Just For You ✨
                </h1>
                <p
                  style={{
                    margin: 0,
                    color: '#ff2e3f',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textShadow: '0 2px 10px rgba(18, 4, 24, 0.94), 0 0 8px rgba(255, 255, 255, 0.25)',
                  }}
                >
                  Tap the golden seal to open your birthday letter!
                </p>
              </div>

              <div className="envelope-stage interactive" onClick={handleOpenEnvelope}>
                <motion.div
                  className="envelope-container"
                  animate={flapOpen ? { y: 12, scale: 1.03 } : { y: [0, -8, 0] }}
                  transition={
                    flapOpen
                      ? { duration: 0.5 }
                      : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  <div className="envelope-body" />
                  <div className="envelope-pocket-left" />
                  <div className="envelope-pocket-right" />
                  <div className="envelope-pocket-bottom" />
                  <div className={`envelope-flap ${flapOpen ? 'open' : ''}`}>
                    <div className="envelope-flap-front" />
                    <div className="envelope-flap-back" />
                  </div>
                  <div className={`wax-seal ${flapOpen ? 'broken' : ''}`}>💖</div>
                </motion.div>
              </div>

              <button
                type="button"
                className="magic-btn gold interactive"
                onClick={handleOpenEnvelope}
              >
                <Sparkles size={18} />
                Open Magical Letter
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="letter-open"
              initial={{ opacity: 0, y: 42, scale: 0.86, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="interactive"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
                width: '100%',
              }}
            >
              <div className="letter-paper">
                <h2 className="letter-greeting">Dear Aksshagna,</h2>

                <div className="letter-body">
                  <p>
                    Today is all about you! May every little <strong>dream in your heart</strong>{' '}
                    come true. Keep shining like the <strong>brightest star</strong>, keep laughing,
                    keep exploring, and always remember how <strong>wonderfully special</strong> you
                    are.
                  </p>
                  <p>
                    Wishing you a birthday filled with <strong>magical moments</strong>, sweet
                    surprises, <strong>endless smiles</strong>, and lots of love.
                  </p>
                  <p style={{ fontWeight: 800, fontSize: '1.1rem', color: '#b00020' }}>
                    Happy Birthday, Princess Aksshagna! 💖
                  </p>
                </div>

                <div className="letter-signoff">
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#b00020' }}>
                      With lots of love,
                    </div>
                    <div className="letter-signoff-text">MadeForYou</div>
                  </div>
                  <MadeForYouLogo size={38} showText={false} />
                </div>

                {/* Heartwarming Final Sign-Off from Mama */}
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.75, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    marginTop: 16,
                    padding: '12px 16px',
                    borderRadius: 18,
                    background: 'rgba(255, 240, 245, 0.92)',
                    border: '1.5px solid rgba(176, 0, 32, 0.22)',
                    boxShadow: '0 6px 18px rgba(176, 0, 32, 0.1)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-script)',
                      fontSize: 'clamp(1.38rem, 4.6vw, 1.72rem)',
                      fontWeight: 700,
                      color: '#b00020',
                      lineHeight: 1.25,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span>Best Wishes from Your Mama</span>
                    <motion.span
                      animate={{ scale: [1, 1.22, 1] }}
                      transition={{ delay: 1.6, duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ display: 'inline-block' }}
                      aria-hidden="true"
                    >
                      ❤️
                    </motion.span>
                  </div>
                </motion.div>
              </div>

              {/* MadeForYou crest + Replay */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <MadeForYouLogo size={30} dark stacked />
                <button
                  type="button"
                  className="magic-btn gold sm"
                  onClick={() => {
                    soundEngine.unlockAndStart();
                    soundEngine.setMusicMode('waltz');
                    soundEngine.playGiftOpen();
                    onReplay();
                  }}
                >
                  <RotateCcw size={16} />
                  Replay the Magic!
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
