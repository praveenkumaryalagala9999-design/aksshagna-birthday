import React from 'react';
import { motion } from 'framer-motion';

const CONFETTI_BURST = [
  { x: -84, y: -112, delay: 0.16, color: '#ff4d94', w: 12, h: 7, rot: 140 },
  { x: 86, y: -108, delay: 0.2, color: '#ffd43b', w: 11, h: 7, rot: -155 },
  { x: -62, y: -146, delay: 0.24, color: '#8b5cf6', w: 10, h: 10, rot: 210, round: true },
  { x: 64, y: -150, delay: 0.26, color: '#38bdf8', w: 12, h: 6, rot: -120 },
  { x: -34, y: -162, delay: 0.28, color: '#fb7185', w: 10, h: 7, rot: 95 },
  { x: 36, y: -166, delay: 0.3, color: '#facc15', w: 11, h: 11, rot: -190, round: true },
  { x: -96, y: -76, delay: 0.22, color: '#4ade80', w: 12, h: 6, rot: 170 },
  { x: 98, y: -82, delay: 0.24, color: '#c084fc', w: 10, h: 7, rot: -145 },
  { x: -18, y: -138, delay: 0.18, color: '#f472b6', w: 9, h: 9, rot: 110, round: true },
  { x: 20, y: -134, delay: 0.21, color: '#fb923c', w: 12, h: 6, rot: -85 },
];

const EMOJI_BURST = [
  { emoji: '🦋', x: -78, y: -122, delay: 0.22, size: '1.65rem', rot: -18 },
  { emoji: '🦋', x: 80, y: -116, delay: 0.28, size: '1.65rem', rot: 22 },
  { emoji: '🎈', x: -58, y: -160, delay: 0.26, size: '1.9rem', rot: -10 },
  { emoji: '🎈', x: 60, y: -164, delay: 0.32, size: '1.9rem', rot: 10 },
  { emoji: '⭐', x: -42, y: -112, delay: 0.2, size: '1.45rem', rot: -20 },
  { emoji: '⭐', x: 44, y: -108, delay: 0.24, size: '1.45rem', rot: 20 },
  { emoji: '✨', x: 0, y: -154, delay: 0.18, size: '1.75rem', rot: 0 },
];

const ORBIT_SPARKLES = [
  { top: '4%', left: '10%', size: '1.25rem', delay: 0 },
  { top: '10%', right: '8%', size: '1.3rem', delay: 0.55 },
  { bottom: '22%', left: '-2%', size: '1.1rem', delay: 1.05 },
  { bottom: '26%', right: '-2%', size: '1.15rem', delay: 1.45 },
];

function getBurstScale() {
  if (typeof window === 'undefined') return 1;
  const w = window.innerWidth;
  if (w < 380) return 0.78;
  if (w < 430) return 0.9;
  return 1.08;
}

export function InteractiveGiftFallback({ opened, onOpen }) {
  const spread = getBurstScale();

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
      {/* Soft glowing aura behind the gift box */}
      <motion.div
        className="gift-hero-aura"
        animate={
          opened
            ? { scale: 1.42, opacity: 1 }
            : { scale: [0.94, 1.08, 0.94], opacity: [0.65, 0.92, 0.65] }
        }
        transition={
          opened
            ? { duration: 0.65, ease: 'easeOut' }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-hidden="true"
      />

      {/* Cute floating magical sparkles around the gift box */}
      {!opened &&
        ORBIT_SPARKLES.map((sp, i) => (
          <motion.span
            key={i}
            className="gift-orbit-sparkle"
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              bottom: sp.bottom,
              fontSize: sp.size,
            }}
            animate={{ scale: [0.75, 1.28, 0.75], opacity: [0.55, 1, 0.55], rotate: [0, 18, 0] }}
            transition={{ duration: 2.2, delay: sp.delay, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            ✨
          </motion.span>
        ))}

      {/* Emerging Confetti Pieces */}
      {opened &&
        CONFETTI_BURST.map((c, idx) => (
          <motion.span
            key={`c-${idx}`}
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '38%',
              left: '50%',
              width: c.w,
              height: c.h,
              borderRadius: c.round ? '50%' : 3,
              background: c.color,
              zIndex: 8,
              pointerEvents: 'none',
              boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
            }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: c.x * spread,
              y: c.y * (spread < 0.85 ? 0.84 : 0.96),
              scale: [0.3, 1.15, 1.0, 0.75],
              rotate: c.rot,
            }}
            transition={{ duration: 1.75, delay: c.delay, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}

      {/* Emerging Butterflies, Balloons & Stars */}
      {opened &&
        EMOJI_BURST.map((item, idx) => (
          <motion.span
            key={`e-${idx}`}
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
            transition={{ duration: 1.85, delay: item.delay, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
          >
            {item.emoji}
          </motion.span>
        ))}

      {/* Vibrant 3D-Styled Interactive Birthday Gift Box (Inline SVG — 100% Guaranteed Visible!) */}
      <motion.div
        style={{
          position: 'relative',
          width: 'clamp(200px, 56vw, 250px)',
          height: 'clamp(200px, 56vw, 250px)',
          zIndex: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        animate={
          opened
            ? { scale: [1, 1.08, 0.96, 1.03], y: [0, 8, -4, 0] }
            : { y: [0, -10, 0], rotate: [0, -1.5, 1.5, 0] }
        }
        whileTap={!opened ? { scale: 0.93 } : undefined}
        transition={
          opened
            ? { duration: 0.62, times: [0, 0.28, 0.58, 1], ease: 'easeOut' }
            : { duration: 2.9, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <svg
          viewBox="0 0 260 260"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible', filter: 'drop-shadow(0 16px 26px rgba(102, 24, 118, 0.32))' }}
          aria-hidden="true"
        >
          <defs>
            {/* Rich Pink Gift Box Body Gradient */}
            <linearGradient id="boxFrontGrad" x1="42" y1="114" x2="218" y2="232" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ff6bb5" />
              <stop offset="52%" stopColor="#ec368b" />
              <stop offset="100%" stopColor="#c4196c" />
            </linearGradient>
            {/* Subtle Side Depth Shade */}
            <linearGradient id="boxShadeLeft" x1="44" y1="116" x2="90" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="boxShadeRight" x1="170" y1="116" x2="216" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4a0740" stopOpacity="0" />
              <stop offset="100%" stopColor="#4a0740" stopOpacity="0.26" />
            </linearGradient>
            {/* Royal Purple Lid Gradient */}
            <linearGradient id="lidGrad" x1="28" y1="84" x2="232" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#9333ea" />
              <stop offset="100%" stopColor="#6b21a8" />
            </linearGradient>
            {/* Shiny Contrasting Golden Ribbon Gradient */}
            <linearGradient id="ribbonVGrad" x1="112" y1="0" x2="148" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="32%" stopColor="#fef08a" />
              <stop offset="65%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="ribbonHGrad" x1="0" y1="158" x2="0" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
            {/* Bow Satin Loops */}
            <linearGradient id="bowLoopGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff7b2" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            {/* Radiant Inner Glow */}
            <radialGradient id="innerGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffef0" />
              <stop offset="48%" stopColor="#fde047" stopOpacity="0.92" />
              <stop offset="80%" stopColor="#f9a8d4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Ground Floor Shadow */}
          <ellipse cx="130" cy="236" rx="92" ry="13" fill="#6b1d6d" opacity="0.24" />

          {/* Glowing Light Pool Bursting Inside Box When Opened */}
          <motion.ellipse
            cx="130"
            cy="118"
            rx="84"
            ry="46"
            fill="url(#innerGlowGrad)"
            initial={false}
            animate={
              opened
                ? { opacity: 1, scaleX: 1.32, scaleY: 1.65, cy: 96 }
                : { opacity: 0, scaleX: 0.5, scaleY: 0.5, cy: 118 }
            }
            transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
            style={{ transformOrigin: '130px 118px' }}
          />

          {/* Pink Gift Box Base */}
          <g>
            {/* Main body */}
            <rect
              x="44"
              y="116"
              width="172"
              height="114"
              rx="16"
              fill="url(#boxFrontGrad)"
              stroke="#ffffff"
              strokeWidth="3.5"
            />
            {/* Soft cute 3D side shading */}
            <rect x="44" y="116" width="46" height="114" rx="16" fill="url(#boxShadeLeft)" />
            <rect x="170" y="116" width="46" height="114" rx="16" fill="url(#boxShadeRight)" />

            {/* Subtle playful polka dots on box front */}
            <circle cx="72" cy="144" r="5" fill="#ffd6ea" opacity="0.55" />
            <circle cx="88" cy="206" r="6" fill="#ffd6ea" opacity="0.48" />
            <circle cx="188" cy="146" r="5.5" fill="#ffd6ea" opacity="0.55" />
            <circle cx="174" cy="208" r="4.5" fill="#ffd6ea" opacity="0.48" />

            {/* Horizontal Golden Satin Ribbon */}
            <rect x="45.5" y="158" width="169" height="28" fill="url(#ribbonHGrad)" />
            <line x1="46" y1="160" x2="214" y2="160" stroke="#fff9c4" strokeWidth="1.8" opacity="0.75" />

            {/* Vertical Golden Satin Ribbon */}
            <rect x="112" y="117" width="36" height="112" fill="url(#ribbonVGrad)" />
            <line x1="117" y1="118" x2="117" y2="228" stroke="#fff9c4" strokeWidth="2" opacity="0.75" />

            {/* Soft drop shadow cast by lid onto top edge of box */}
            <rect x="46" y="117" width="168" height="14" rx="4" fill="#4c0848" opacity="0.24" />
          </g>

          {/* Animated Purple Lid + Large Sculpted Golden Bow */}
          <motion.g
            initial={false}
            animate={
              opened
                ? { rotate: -36, x: -34, y: -58 }
                : { rotate: 0, x: 0, y: 0 }
            }
            transition={{ duration: 0.72, delay: 0.14, ease: [0.34, 1.48, 0.64, 1] }}
            style={{ transformOrigin: '30px 124px' }}
          >
            {/* Large Double-Loop Golden Satin Bow */}
            <motion.g
              initial={false}
              animate={
                opened
                  ? { y: -46, x: 12, scale: 0.2, rotate: 28, opacity: 0 }
                  : { y: 0, x: 0, scale: 1, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.52, ease: 'easeInOut' }}
              style={{ transformOrigin: '130px 72px' }}
            >
              {/* Back Ribbon Tails */}
              <path
                d="M122 80 L84 114 L98 118 L104 104 L128 84 Z"
                fill="#d97706"
              />
              <path
                d="M138 80 L176 114 L162 118 L156 104 L132 84 Z"
                fill="#b45309"
              />
              {/* Back Smaller Loops */}
              <path
                d="M126 78 C96 28, 44 46, 68 78 C80 94, 112 86, 126 78 Z"
                fill="#e6a117"
                stroke="#fff3b0"
                strokeWidth="2"
              />
              <path
                d="M134 78 C164 28, 216 46, 192 78 C180 94, 148 86, 134 78 Z"
                fill="#e6a117"
                stroke="#fff3b0"
                strokeWidth="2"
              />
              {/* Front Plump Satin Loops */}
              <path
                d="M126 80 C98 20, 56 32, 66 64 C72 86, 106 86, 126 80 Z"
                fill="url(#bowLoopGrad)"
                stroke="#fffbe0"
                strokeWidth="2.5"
              />
              <path
                d="M134 80 C162 20, 204 32, 194 64 C188 86, 154 86, 134 80 Z"
                fill="url(#bowLoopGrad)"
                stroke="#fffbe0"
                strokeWidth="2.5"
              />
              {/* Glossy inner loop dimples */}
              <ellipse cx="94" cy="60" rx="14" ry="8" transform="rotate(-18 94 60)" fill="#b45309" opacity="0.32" />
              <ellipse cx="166" cy="60" rx="14" ry="8" transform="rotate(18 166 60)" fill="#b45309" opacity="0.32" />
              {/* Center Plump Knot */}
              <circle cx="130" cy="76" r="15" fill="url(#bowLoopGrad)" stroke="#fffbe0" strokeWidth="2.5" />
              <ellipse cx="125" cy="71" rx="5" ry="3.5" transform="rotate(-25 125 71)" fill="#ffffff" opacity="0.7" />
            </motion.g>

            {/* Overhanging Purple Lid */}
            <rect
              x="28"
              y="84"
              width="204"
              height="44"
              rx="14"
              fill="url(#lidGrad)"
              stroke="#ffffff"
              strokeWidth="3.5"
            />
            {/* Top glossy bevel sheen on lid */}
            <rect x="40" y="90" width="180" height="10" rx="5" fill="#ffffff" opacity="0.32" />
            {/* Lid Vertical Golden Ribbon Band */}
            <rect x="110" y="85.5" width="40" height="41" fill="url(#ribbonVGrad)" />
            <line x1="115" y1="86" x2="115" y2="126" stroke="#fff9c4" strokeWidth="2" opacity="0.78" />
          </motion.g>
        </svg>
      </motion.div>
    </div>
  );
}
