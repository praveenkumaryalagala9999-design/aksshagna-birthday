import React from 'react';
import { motion } from 'framer-motion';

const BURST_ITEMS = [
  { emoji: '🦋', x: -82, y: -118, delay: 0.22, size: '1.75rem', rot: -18 },
  { emoji: '🦋', x: 84, y: -112, delay: 0.28, size: '1.75rem', rot: 22 },
  { emoji: '🎈', x: -64, y: -158, delay: 0.26, size: '2rem', rot: -10 },
  { emoji: '🎈', x: 66, y: -164, delay: 0.34, size: '2rem', rot: 12 },
  { emoji: '🎈', x: 0, y: -182, delay: 0.38, size: '2.15rem', rot: 4 },
  { emoji: '✨', x: -104, y: -76, delay: 0.18, size: '1.45rem', rot: 16 },
  { emoji: '✨', x: 104, y: -80, delay: 0.24, size: '1.45rem', rot: -16 },
  { emoji: '⭐', x: -46, y: -132, delay: 0.3, size: '1.5rem', rot: -24 },
  { emoji: '⭐', x: 48, y: -128, delay: 0.32, size: '1.5rem', rot: 24 },
  { emoji: '💖', x: -20, y: -152, delay: 0.26, size: '1.55rem', rot: -12 },
  { emoji: '💖', x: 24, y: -146, delay: 0.3, size: '1.4rem', rot: 14 },
  { emoji: '🌟', x: 0, y: -114, delay: 0.2, size: '1.65rem', rot: 0 },
];

const ORBIT_SPARKLES = [
  { top: '6%', left: '8%', size: '1.15rem', delay: 0 },
  { top: '12%', right: '6%', size: '1.25rem', delay: 0.6 },
  { bottom: '20%', left: '-4%', size: '1.05rem', delay: 1.1 },
  { bottom: '26%', right: '-4%', size: '1.1rem', delay: 1.5 },
];

// Keep burst offsets proportional on narrow 360px/390px screens so nothing ever clips!
function getSafeBurstOffsets() {
  if (typeof window === 'undefined') return 1;
  const w = window.innerWidth;
  if (w < 380) return 0.78;
  if (w < 430) return 0.88;
  return 1.08;
}

export function InteractiveGiftFallback({ opened, onOpen }) {
  const spread = getSafeBurstOffsets();

  return (
    <div
      className="gift-hero-slot"
      role="button"
      tabIndex={0}
      aria-label="Tap to open magical birthday gift box"
      onClick={() => {
        if (!opened && onOpen) onOpen();
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !opened && onOpen) {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      {/* Soft shimmering halo behind the gift box */}
      <motion.div
        className="gift-hero-aura"
        animate={
          opened
            ? { scale: 1.45, opacity: 0.95 }
            : { scale: [0.95, 1.08, 0.95], opacity: [0.55, 0.82, 0.55] }
        }
        transition={
          opened
            ? { duration: 0.7, ease: 'easeOut' }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Twinkling stars orbiting the closed gift */}
      {!opened &&
        ORBIT_SPARKLES.map((sp, i) => (
          <motion.span
            key={i}
            className="gift-orbit-sparkle"
            style={{ top: sp.top, left: sp.left, right: sp.right, bottom: sp.bottom, fontSize: sp.size }}
            animate={{ scale: [0.7, 1.25, 0.7], opacity: [0.5, 1, 0.5], rotate: [0, 15, 0] }}
            transition={{ duration: 2.2, delay: sp.delay, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            ✨
          </motion.span>
        ))}

      {/* Main Interactive Gift Box (200–260px responsive!) */}
      <motion.div
        className="gift-box-3d-css"
        animate={
          opened
            ? { scale: [1, 1.09, 0.96, 1.04], y: [0, 10, -4, 0] }
            : { y: [0, -10, 0], rotate: [0, -1.6, 1.6, 0] }
        }
        whileTap={!opened ? { scale: 0.94 } : undefined}
        transition={
          opened
            ? { duration: 0.65, times: [0, 0.28, 0.58, 1], ease: 'easeOut' }
            : { duration: 3.0, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Emerging Butterflies, Balloons, Hearts & Sparkles */}
        {opened &&
          BURST_ITEMS.map((item, idx) => (
            <motion.span
              key={idx}
              className="gift-burst-emoji"
              style={{ fontSize: item.size }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.25, rotate: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: item.x * spread,
                y: item.y * (spread < 0.85 ? 0.82 : 0.96),
                scale: [0.25, 1.25, 1.05, 0.82],
                rotate: item.rot,
              }}
              transition={{ duration: 1.9, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              {item.emoji}
            </motion.span>
          ))}

        {/* Golden Inner Light Bloom */}
        <motion.div
          className="gift-inner-glow"
          animate={opened ? { opacity: 1, scale: 1.38 } : { opacity: 0, scale: 0.35 }}
          transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
          aria-hidden="true"
        />

        {/* Hinged Lavender Lid + Plump Satin Golden Bow */}
        <motion.div
          className="gift-lid-3d"
          animate={
            opened
              ? { rotate: -48, y: -62, x: -42 }
              : { rotate: 0, y: 0, x: 0 }
          }
          transition={{ duration: 0.72, delay: 0.18, ease: [0.34, 1.48, 0.64, 1] }}
        >
          {/* Satin Golden Bow */}
          <motion.div
            className="gift-bow-3d"
            animate={
              opened
                ? { y: -74, x: 18, scale: 0.15, rotate: 38, opacity: 0 }
                : { y: 0, x: 0, scale: 1, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.58, ease: 'easeInOut' }}
          >
            <motion.span
              className="gift-bow-loop gift-bow-loop--l"
              animate={opened ? { rotate: -58, x: -14 } : { rotate: -22, x: 0 }}
              transition={{ duration: 0.35 }}
            />
            <motion.span
              className="gift-bow-loop gift-bow-loop--r"
              animate={opened ? { rotate: 58, x: 14 } : { rotate: 22, x: 0 }}
              transition={{ duration: 0.35 }}
            />
            <span className="gift-bow-tail gift-bow-tail--l" />
            <span className="gift-bow-tail gift-bow-tail--r" />
            <span className="gift-bow-knot" />
          </motion.div>

          <div className="gift-lid-top-sheen" />
          <div className="gift-lid-ribbon-v" />
        </motion.div>

        {/* Velvet Pastel Pink Box Base */}
        <div className="gift-base-3d">
          <div className="gift-base-rim-shadow" />
          <div className="gift-base-ribbon-v" />
          <div className="gift-base-ribbon-h" />
          <div className="gift-base-sheen" />
          {/* Cute tiny golden tag / heart clasp */}
          <span className="gift-front-heart" aria-hidden="true">💖</span>
        </div>

        {/* Soft Ground Shadow */}
        <motion.div
          className="gift-floor-shadow"
          animate={opened ? { scale: 1.12, opacity: 0.7 } : { scale: [1, 0.88, 1], opacity: [0.9, 0.65, 0.9] }}
          transition={
            opened
              ? { duration: 0.6 }
              : { duration: 3.0, repeat: Infinity, ease: 'easeInOut' }
          }
          aria-hidden="true"
        />
      </motion.div>
    </div>
  );
}
