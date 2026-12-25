import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, ChevronLeft } from 'lucide-react';
import { MadeForYouLogo } from './components/MadeForYouLogo';
import { WelcomeScene } from './scenes/WelcomeScene';
import { BalloonGameScene } from './scenes/BalloonGameScene';
import { PhotoDumpScene } from './scenes/PhotoDumpScene';
import { LetterScene } from './scenes/LetterScene';
import { soundEngine } from './audio/soundEngine';

const CHAPTERS = [
  { id: 0, label: 'Gift' },
  { id: 1, label: 'Balloons' },
  { id: 2, label: 'Memories' },
  { id: 3, label: 'Message' },
];

export default function App() {
  const [scene, setScene] = useState(0);
  const [muted, setMuted] = useState(false);

  const isDark = scene === 3;

  const goTo = (nextScene) => {
    soundEngine.unlockAndStart();
    if (nextScene === 3) soundEngine.setMusicMode('lullaby');
    else soundEngine.setMusicMode('waltz');
    setScene(nextScene);
  };

  const toggleMute = () => {
    soundEngine.unlockAndStart();
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const handleReplayAll = () => {
    goTo(0);
  };

  return (
    <div className="app-shell">
      {/* Persistent Top Luxury HUD */}
      <header className="top-hud">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {scene > 0 && (
            <button
              type="button"
              className={`icon-btn ${isDark ? 'dark' : ''}`}
              onClick={() => {
                soundEngine.playFairyChime();
                goTo(scene - 1);
              }}
              aria-label="Previous magical scene"
              title="Back"
            >
              <ChevronLeft size={21} />
            </button>
          )}

          <button
            type="button"
            className={`hud-brand ${isDark ? 'dark' : ''}`}
            onClick={() => goTo(0)}
            style={{ borderStyle: 'solid', cursor: 'pointer' }}
            title="MadeForYou — Home"
          >
            <MadeForYouLogo size={24} dark={isDark} showText />
          </button>
        </div>

        <div className="hud-controls">
          {/* Fairytale Chapter Dots */}
          <nav
            className={`chapter-dots ${isDark ? 'dark' : ''}`}
            aria-label="Birthday chapters"
          >
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`chapter-dot ${
                  scene === ch.id ? 'active' : scene > ch.id ? 'done' : ''
                }`}
                onClick={() => {
                  soundEngine.playFairyChime();
                  goTo(ch.id);
                }}
                title={ch.label}
                aria-label={`Jump to ${ch.label}`}
              />
            ))}
          </nav>

          {/* Sound Mute / Unmute */}
          <button
            type="button"
            className={`icon-btn ${isDark ? 'dark' : ''}`}
            onClick={toggleMute}
            aria-label={muted ? 'Unmute music and sounds' : 'Mute music and sounds'}
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>
        </div>
      </header>

      {/* Smooth Crossfading Fairytale Scenes */}
      <AnimatePresence mode="wait">
        <motion.main
          key={scene}
          className="scene-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          {scene === 0 && <WelcomeScene onNext={() => goTo(1)} />}
          {scene === 1 && <BalloonGameScene onNext={() => goTo(2)} />}
          {scene === 2 && <PhotoDumpScene onNext={() => goTo(3)} />}
          {scene === 3 && <LetterScene onReplay={handleReplayAll} />}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
