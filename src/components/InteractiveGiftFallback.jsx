import React from 'react';
import { motion } from 'framer-motion';

const BURST_ITEMS = [
  { emoji: '🦋', x: -78, y: -125, delay: 0.25 },
  { emoji: '🦋', x: 76, y: -118, delay: 0.32 },
  { emoji: '🎈', x: -58, y: -158, delay: 0.3 },
  { emoji: '🎈', x: 60, y: -165, delay: 0.38 },
  { emoji: '🎈', x: 0, y: -178, delay: 0.42 },
  { emoji: '✨', x: -92, y: -82, delay: 0.22 },
  { emoji: '✨', x: 92, y: -86, delay: 0.26 },
  { emoji: '⭐', x: -42, y: -112, delay: 0.34 },
  { emoji: '⭐', x: 44, y: -108, delay: 0.36 },
  { emoji: '💖', x: 0, y: -132, delay: 0.28 },
];

export function InteractiveGiftFallback({ opened, onOpen }) {
  return (
    <div className="gift-fallback-stage" aria-hidden="false">
      {/* Soft clouds */}
      <div className="gift-fallback-cloud gift-fallback-cloud--l" />
      <div className="gift-fallback-cloud gift-fallback-cloud--r" />

      {/* Centered Animated Gift Box */}
      <motion.div
        className="gift-fallback-box-wrap"
        onClick={() => {
          if (!opened && onOpen) onOpen();
        }}
        animate={
          opened
            ? { scale: [1, 1.08, 1.0], y: [0, 8, 0] }
            : { y: [0, -10, 0], rotate: [0, -1.5, 1.5, 0] }
        }
        transition={
          opened
            ? { duration: 0.6, ease: 'easeOut' }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Emerging Butterflies, Balloons & Sparkles */}
        {opened &&
          BURST_ITEMS.map((item, idx) => (
            <motion.span
              key={idx}
              className="gift-fallback-burst"
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: item.x,
                y: item.y,
                scale: [0.3, 1.2, 1.05, 0.8],
              }}
              transition={{ duration: 1.8, delay: item.delay, ease: 'easeOut' }}
            >
              {item.emoji}
            </motion.span>
          ))}

        {/* Golden Inner Light */}
        <motion.div
          className="gift-fallback-glow"
          animate={opened ? { opacity: 0.95, scale: 1.25 } : { opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />

        {/* Lid + Bow */}
        <motion.div
          className="gift-fallback-lid"
          animate={
            opened
              ? { rotate: -38, y: -56, x: -32, opacity: 1 }
              : { rotate: 0, y: 0, x: 0, opacity: 1 }
          }
          transition={{ duration: 0.68, delay: 0.16, ease: [0.34, 1.45, 0.64, 1] }}
        >
          <motion.div
            className="gift-fallback-bow"
            animate={
              opened
                ? { y: -64, scale: 0.1, rotate: 45, opacity: 0 }
                : { y: 0, scale: 1, rotate: 0, opacity: 1 }
            }
            transition={{ duration: 0.55, ease: 'easeInOut' }}
          >
            <span className="gift-fallback-loop gift-fallback-loop--l" />
            <span className="gift-fallback-knot" />
            <span className="gift-fallback-loop gift-fallback-loop--r" />
          </motion.div>
          <div className="gift-fallback-lid-ribbon" />
        </motion.div>

        {/* Box Base */}
        <div className="gift-fallback-base">
          <div className="gift-fallback-ribbon-v" />
          <div className="gift-fallback-ribbon-h" />
        </div>

        {/* Soft floor shadow */}
        <div className="gift-fallback-shadow" />
      </motion.div>
    </div>
  );
}
