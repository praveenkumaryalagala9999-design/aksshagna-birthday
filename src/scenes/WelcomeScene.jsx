import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift } from 'lucide-react';
import { InteractiveGiftFallback } from '../components/InteractiveGiftFallback';
import { soundEngine } from '../audio/soundEngine';

const BG_BALLOONS = [
  { left: '6%', top: '26%', emoji: '🎈', dur: 4.8, delay: 0 },
  { left: '84%', top: '22%', emoji: '🎈', dur: 5.4, delay: 0.7 },
  { left: '12%', top: '62%', emoji: '🎈', dur: 5.1, delay: 1.2 },
  { left: '86%', top: '58%', emoji: '🎈', dur: 4.6, delay: 0.4 },
];

const BG_STARS = [
  { left: '18%', top: '18%', size: '1.1rem', delay: 0 },
  { left: '78%', top: '16%', size: '1.25rem', delay: 0.5 },
  { left: '22%', top: '48%', size: '0.95rem', delay: 1.0 },
  { left: '76%', top: '44%', size: '1.05rem', delay: 0.8 },
  { left: '34%', top: '76%', size: '0.95rem', delay: 1.4 },
  { left: '66%', top: '74%', size: '1.1rem', delay: 0.3 },
];

export function WelcomeScene({ onNext }) {
  const [opened, setOpened] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpen = () => {
    if (opened) return;
    soundEngine.unlockAndStart();
    soundEngine.setMusicMode('waltz');
    soundEngine.playGiftOpen();
    setOpened(true);

    timerRef.current = setTimeout(() => {
      onNext();
    }, 2200);
  };

  return (
    <div className="scene-layer welcome-scene">
      {/* Dreamy Pastel Fairytale Sky Backdrop */}
      <div className="welcome-backdrop" aria-hidden="true">
        <div className="welcome-cloud welcome-cloud--1" />
        <div className="welcome-cloud welcome-cloud--2" />
        <div className="welcome-cloud welcome-cloud--3" />
        <div className="welcome-hill welcome-hill--back" />
        <div className="welcome-hill welcome-hill--front" />

        {BG_STARS.map((s, i) => (
          <motion.span
            key={i}
            className="welcome-bg-star"
            style={{ left: s.left, top: s.top, fontSize: s.size }}
            animate={{ opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2.6, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✨
          </motion.span>
        ))}

        {BG_BALLOONS.map((b, i) => (
          <motion.span
            key={i}
            className="welcome-bg-balloon"
            style={{ left: b.left, top: b.top }}
            animate={
              opened
                ? { y: -260, opacity: [1, 1, 0] }
                : { y: [0, -14, 0], rotate: [-4, 4, -4] }
            }
            transition={
              opened
                ? { duration: 1.8, ease: 'easeIn' }
                : { duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {b.emoji}
          </motion.span>
        ))}
      </div>

      {/* Dreamy Golden Glow Flash transitioning to Balloons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? [0, 0, 0.92] : 0 }}
        transition={{ duration: 2.15, times: [0, 0.65, 1], ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 25,
          pointerEvents: 'none',
          background: 'radial-gradient(circle, #fffdf0 0%, #ffe6f4 48%, #e6d8ff 100%)',
        }}
      />

      {/* Full-Height Centered Flex Column: Heading → Gift Box → Button */}
      <div
        className="ui-overlay welcome-overlay"
        style={{
          paddingTop: 'max(68px, calc(env(safe-area-inset-top) + 56px))',
          paddingBottom: 'max(18px, calc(env(safe-area-inset-bottom) + 12px))',
          alignItems: 'center',
        }}
      >
        {/* Top Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: opened ? 0 : 1, y: opened ? -20 : 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          style={{ textAlign: 'center', width: '100%', maxWidth: 520, padding: '0 8px' }}
        >
          <h1
            className="title-magical"
            style={{
              fontSize: 'clamp(1.42rem, 5.8vw, 2.75rem)',
              marginBottom: 8,
            }}
          >
            ✨ A Magical Surprise Awaits ✨
          </h1>
          <p
            className="subtitle-dreamy"
            style={{
              fontSize: 'clamp(0.9rem, 3.2vw, 1.18rem)',
              color: '#b00020',
              background: 'rgba(255,253,255,0.94)',
              backdropFilter: 'blur(12px)',
              display: 'inline-block',
              maxWidth: '94%',
              padding: '8px 16px',
              borderRadius: 22,
              border: '2px solid rgba(255,255,255,0.98)',
              boxShadow: '0 8px 22px rgba(100, 44, 112, 0.16)',
            }}
          >
            Hey Aksshagna! Are you ready for a magical adventure?
          </p>
        </motion.div>

        {/* Center Interactive Animated Gift Box (Always Visible in Middle Space!) */}
        <div className="welcome-gift-center interactive">
          <InteractiveGiftFallback opened={opened} onOpen={handleOpen} />
        </div>

        {/* Bottom Instruction & Open Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: opened ? 0 : 1, y: opened ? 20 : 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
        >
          <div className="tap-hint">
            <Sparkles size={17} />
            Tap the Gift Box to Open!
          </div>
          <button
            type="button"
            className="magic-btn interactive"
            onClick={handleOpen}
            aria-label="Open Magical Gift Box"
          >
            <Gift size={19} />
            Open Your Surprise
          </button>
        </motion.div>
      </div>
    </div>
  );
}
