import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Sparkles, X } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

const PHOTOS = [
  {
    src: '/photos/memory1.jpeg',
    alt: 'Aksshagna memory 1',
    caption: 'Pure sunshine & giggles ☀️',
    captionColor: '#b00020',
    frameBg: '#fff5fa',
    borderColor: '#ffc4df',
    tapeColor: 'rgba(255, 174, 214, 0.72)',
    sticker: '🎀',
    stickerPos: { top: -14, right: -10 },
    rotate: -2.8,
    size: 'normal',
  },
  {
    src: '/photos/memory2.jpeg',
    alt: 'Aksshagna memory 2',
    caption: 'Sweetest little smile 💖',
    captionColor: '#b00020',
    frameBg: '#f6f2ff',
    borderColor: '#d9c8ff',
    tapeColor: 'rgba(202, 180, 255, 0.72)',
    sticker: '🦋',
    stickerPos: { top: -16, left: -10 },
    rotate: 2.4,
    size: 'featured',
  },
  {
    src: '/photos/memory3.jpeg',
    alt: 'Aksshagna memory 3',
    caption: 'Tiny explorer, big dreams ✨',
    captionColor: '#b00020',
    frameBg: '#f1f9ff',
    borderColor: '#bee3ff',
    tapeColor: 'rgba(166, 216, 255, 0.72)',
    sticker: '⭐',
    stickerPos: { bottom: 38, right: -12 },
    rotate: -1.9,
    size: 'normal',
  },
  {
    src: '/photos/memory4.jpeg',
    alt: 'Aksshagna memory 4',
    caption: 'Sparkles everywhere you go 🌸',
    captionColor: '#b00020',
    frameBg: '#fffaf0',
    borderColor: '#ffe0a3',
    tapeColor: 'rgba(255, 224, 138, 0.74)',
    sticker: '🌸',
    stickerPos: { top: -14, right: 12 },
    rotate: 3.1,
    size: 'compact',
  },
  {
    src: '/photos/memory5.jpeg',
    alt: 'Aksshagna memory 5',
    caption: 'Cutest princess moment 👑',
    captionColor: '#b00020',
    frameBg: '#fff3f8',
    borderColor: '#ffb8da',
    tapeColor: 'rgba(255, 192, 222, 0.74)',
    sticker: '💖',
    stickerPos: { bottom: 42, left: -12 },
    rotate: -2.4,
    size: 'featured',
  },
  {
    src: '/photos/memory6.jpeg',
    alt: 'Aksshagna memory 6',
    caption: 'Full of wonder & joy 🌈',
    captionColor: '#b00020',
    frameBg: '#f4fff8',
    borderColor: '#b9edd0',
    tapeColor: 'rgba(182, 236, 206, 0.72)',
    sticker: '🌈',
    stickerPos: { top: -15, left: 10 },
    rotate: 1.8,
    size: 'normal',
  },
  {
    src: '/photos/memory7.jpeg',
    alt: 'Aksshagna memory 7',
    caption: 'A frame full of happiness 🎈',
    captionColor: '#b00020',
    frameBg: '#fff7f2',
    borderColor: '#ffc9b0',
    tapeColor: 'rgba(255, 196, 168, 0.74)',
    sticker: '🎈',
    stickerPos: { top: -18, right: -10 },
    rotate: -1.4,
    size: 'wide',
  },
  {
    src: '/photos/memory8.jpeg',
    alt: 'Aksshagna memory 8',
    caption: 'Too adorable for words 🧸',
    captionColor: '#b00020',
    frameBg: '#f8f2ff',
    borderColor: '#decbff',
    tapeColor: 'rgba(218, 196, 255, 0.74)',
    sticker: '🧸',
    stickerPos: { bottom: 36, right: -12 },
    rotate: 2.6,
    size: 'normal',
  },
  {
    src: '/photos/memory9.jpeg',
    alt: 'Aksshagna memory 9',
    caption: 'Magic in every laugh 🍭',
    captionColor: '#b00020',
    frameBg: '#fff4f9',
    borderColor: '#ffc0df',
    tapeColor: 'rgba(255, 182, 218, 0.74)',
    sticker: '🍭',
    stickerPos: { top: -14, left: -10 },
    rotate: -2.2,
    size: 'featured',
  },
  {
    src: '/photos/memory10.jpeg',
    alt: 'Aksshagna memory 10',
    caption: 'Always shining bright 🌟',
    captionColor: '#b00020',
    frameBg: '#f2f9ff',
    borderColor: '#c2e4ff',
    tapeColor: 'rgba(176, 222, 255, 0.76)',
    sticker: '✨',
    stickerPos: { top: -14, right: -10 },
    rotate: 2.1,
    size: 'normal',
  },
];

// Lightweight decorative background clouds, stars, hearts & confetti dots
const BG_DECORS = [
  { type: 'cloud', top: '4%', left: '-2%', scale: 1.0, opacity: 0.72 },
  { type: 'cloud', top: '18%', right: '-3%', scale: 1.15, opacity: 0.68 },
  { type: 'cloud', top: '46%', left: '-4%', scale: 0.95, opacity: 0.62 },
  { type: 'cloud', top: '74%', right: '-3%', scale: 1.08, opacity: 0.66 },
  { type: 'emoji', text: '⭐', top: '9%', left: '12%', size: '1.35rem', dur: 3.4 },
  { type: 'emoji', text: '💖', top: '14%', right: '14%', size: '1.25rem', dur: 4.1 },
  { type: 'emoji', text: '✨', top: '31%', left: '7%', size: '1.2rem', dur: 3.2 },
  { type: 'emoji', text: '🌟', top: '42%', right: '8%', size: '1.4rem', dur: 3.8 },
  { type: 'emoji', text: '💕', top: '58%', left: '10%', size: '1.25rem', dur: 4.2 },
  { type: 'emoji', text: '⭐', top: '69%', right: '12%', size: '1.3rem', dur: 3.5 },
  { type: 'emoji', text: '🎀', top: '86%', left: '9%', size: '1.3rem', dur: 4.0 },
  { type: 'emoji', text: '✨', top: '90%', right: '10%', size: '1.25rem', dur: 3.6 },
];

const CONFETTI_DOTS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  top: `${(i * 4.1 + 2) % 97}%`,
  left: `${(i * 19.7 + 5) % 94}%`,
  color: ['#ff8cc6', '#c6adff', '#ffe078', '#8ad8ff', '#ffb899'][i % 5],
  size: 7 + (i % 3) * 3,
  rotate: (i * 37) % 180,
}));

function SoftCloudSVG({ scale = 1, opacity = 0.7 }) {
  return (
    <svg
      width={150 * scale}
      height={76 * scale}
      viewBox="0 0 150 76"
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <path
        d="M34 66C18.5 66 6 54.6 6 40.5C6 28.2 15.6 17.9 28.3 15.6C33.4 6.9 43.3 1 54.8 1C67.4 1 78.2 8.2 82.6 18.6C86.2 16.5 90.4 15.3 94.9 15.3C107.6 15.3 118.1 24.4 119.8 36.2C132.9 36.8 143.5 46.8 143.5 59.1C143.5 63.1 140.4 66 136.4 66H34Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function ScrapbookImage({ src, alt, eager }) {
  const [status, setStatus] = useState('loading');
  const [retryKey, setRetryKey] = useState(0);

  if (status === 'error') {
    return (
      <div className="scrapbook-fallback" role="img" aria-label={alt}>
        <span style={{ fontSize: '2rem', lineHeight: 1 }}>📸</span>
        <span className="scrapbook-fallback-text">Couldn&apos;t load photo</span>
        <button
          type="button"
          className="scrapbook-retry-btn"
          onClick={(e) => {
            e.stopPropagation();
            setStatus('loading');
            setRetryKey((k) => k + 1);
          }}
        >
          Tap to Retry
        </button>
      </div>
    );
  }

  return (
    <div className="scrapbook-photo-wrap">
      {status === 'loading' && <div className="scrapbook-skeleton" aria-hidden="true" />}
      <img
        key={retryKey}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        style={{ opacity: status === 'loaded' ? 1 : 0, transition: 'opacity 0.35s ease' }}
      />
    </div>
  );
}

export function PhotoDumpScene({ onNext }) {
  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <div className="photo-dump-scroll">
      {/* Decorative Pastel Sky Background Layer */}
      <div className="photo-dump-bg" aria-hidden="true">
        {BG_DECORS.map((d, i) =>
          d.type === 'cloud' ? (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: d.top,
                left: d.left,
                right: d.right,
                pointerEvents: 'none',
              }}
            >
              <SoftCloudSVG scale={d.scale} opacity={d.opacity} />
            </div>
          ) : (
            <motion.span
              key={i}
              animate={{ y: [0, -8, 0], scale: [1, 1.12, 1] }}
              transition={{ duration: d.dur, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: d.top,
                left: d.left,
                right: d.right,
                fontSize: d.size,
                opacity: 0.85,
              }}
            >
              {d.text}
            </motion.span>
          )
        )}

        {CONFETTI_DOTS.map((c) => (
          <span
            key={c.id}
            style={{
              position: 'absolute',
              top: c.top,
              left: c.left,
              width: c.size,
              height: c.size * 0.58,
              borderRadius: 4,
              background: c.color,
              opacity: 0.48,
              transform: `rotate(${c.rotate}deg)`,
            }}
          />
        ))}
      </div>

      {/* Main Scrapbook Content */}
      <div className="photo-dump-inner">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="photo-dump-header"
        >
          <div className="magic-pill" style={{ fontSize: '0.88rem', gap: 7, marginBottom: 10 }}>
            <Sparkles size={15} color="#b00020" />
            Aksshagna&apos;s Memory Scrapbook
            <Heart size={14} fill="#b00020" color="#b00020" />
          </div>

          <h1
            className="title-magical"
            style={{
              fontSize: 'clamp(1.85rem, 6.2vw, 3rem)',
              marginBottom: 8,
            }}
          >
            Little Moments, Big Memories
          </h1>

          <p
            className="subtitle-dreamy"
            style={{
              fontSize: 'clamp(0.95rem, 2.9vw, 1.12rem)',
              color: '#b00020',
              textShadow: '0 1px 6px rgba(255,255,255,0.85)',
            }}
          >
            Scroll down to relive every <strong>magical smile</strong> ✨ (tap any photo to zoom!)
          </p>
        </motion.div>

        {/* Playful Scrapbook Gallery */}
        <div className="scrapbook-grid">
          {PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.src}
              className={`scrapbook-card scrapbook-card--${photo.size}`}
              initial={{ opacity: 0, y: 36, scale: 0.92, rotate: photo.rotate * 1.5 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: photo.rotate }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.58,
                delay: idx % 2 === 0 ? 0.04 : 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.03, rotate: 0, zIndex: 12 }}
              onClick={() => {
                soundEngine.unlockAndStart();
                soundEngine.playFairyChime();
                setActivePhoto(photo);
              }}
              style={{
                background: photo.frameBg,
                borderColor: photo.borderColor,
              }}
            >
              {/* Pastel Washi Tape */}
              <span
                className="washi-tape"
                style={{
                  background: photo.tapeColor,
                  transform: `translateX(-50%) rotate(${idx % 2 === 0 ? -4 : 4}deg)`,
                }}
                aria-hidden="true"
              />

              {/* Cute Corner Sticker */}
              <span
                className="scrapbook-sticker"
                style={photo.stickerPos}
                aria-hidden="true"
              >
                {photo.sticker}
              </span>

              {/* Uncropped Natural Aspect Ratio Photo with loading & fallback */}
              <ScrapbookImage src={photo.src} alt={photo.alt} eager={idx < 2} />

              <figcaption
                className="scrapbook-caption"
                style={{ color: photo.captionColor }}
              >
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Bottom CTA to Final Birthday Message */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="magic-card photo-dump-cta"
        >
          <div style={{ fontSize: '1.9rem', lineHeight: 1 }}>💖✨💌</div>
          <h2 className="title-magical" style={{ fontSize: 'clamp(1.35rem, 4.5vw, 1.85rem)' }}>
            So many sweet memories together!
          </h2>
          <p className="subtitle-dreamy" style={{ fontSize: '0.96rem', color: '#b00020' }}>
            One last <strong>magical surprise</strong> is waiting for you…
          </p>
          <button
            type="button"
            className="magic-btn gold"
            onClick={() => {
              soundEngine.unlockAndStart();
              soundEngine.playFairyChime();
              onNext();
            }}
          >
            <Mail size={19} />
            Open Final Birthday Message
          </button>
        </motion.div>
      </div>

      {/* Gentle Full-View Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              className="photo-lightbox-card"
              initial={{ scale: 0.85, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 14 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              style={{ borderColor: activePhoto.borderColor, background: activePhoto.frameBg }}
            >
              <button
                type="button"
                className="photo-lightbox-close"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo"
              >
                <X size={20} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <div
                className="photo-lightbox-caption"
                style={{ color: activePhoto.captionColor }}
              >
                <span>{activePhoto.sticker}</span> {activePhoto.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
