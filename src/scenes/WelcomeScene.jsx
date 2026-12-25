import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Sparkles, Gift } from 'lucide-react';
import { WonderlandEnvironment } from '../components/three/WonderlandEnvironment';
import { TeddyBear3D } from '../components/three/TeddyBear3D';
import { GiftBox3D } from '../components/three/GiftBox3D';
import { FloatingBalloons3D } from '../components/three/PartyDecor3D';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { soundEngine } from '../audio/soundEngine';

function WelcomeStageContent({ opened, onOpen }) {
  const { camera, size } = useThree();
  const isMobile = size.width < 640;
  const isNarrow = size.width < 430;

  useEffect(() => {
    camera.position.set(0, isMobile ? 0.95 : 1.1, isNarrow ? 8.6 : isMobile ? 7.8 : 6.4);
    camera.lookAt(0, isMobile ? 0.15 : 0.25, 0);
  }, [camera, isMobile, isNarrow]);

  useEffect(() => {
    if (!opened) return;
    // Cinematic smooth zoom right into the magical wonderland
    gsap.to(camera.position, {
      x: 0,
      y: 0.72,
      z: 1.65,
      delay: 1.25,
      duration: 1.45,
      ease: 'power2.inOut',
    });
  }, [opened, camera]);

  return (
    <>
      <WonderlandEnvironment showCastle showMeadow />
      <FloatingBalloons3D rising={opened} />

      {/* Adorable Teddy Bear holding a birthday gift beside the main box */}
      <TeddyBear3D
        position={isMobile ? [-0.95, -1.7, -0.85] : [-1.95, -1.65, -0.4]}
        rotation={[0, isMobile ? 0.35 : 0.42, 0]}
        scale={isNarrow ? 0.78 : isMobile ? 0.86 : 1.08}
        furColor="#e8ba93"
        accentColor="#ff85c0"
        mode={opened ? 'cheer' : 'gift'}
        partyHat
        onClick={onOpen}
      />

      {/* Giant Interactive Center Gift Box */}
      <GiftBox3D
        opened={opened}
        onOpen={onOpen}
        position={isMobile ? [0.35, -0.82, 0.25] : [0.15, -0.85, 0.25]}
        scale={isNarrow ? 0.82 : isMobile ? 0.88 : 1.0}
      />
    </>
  );
}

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
    }, 2650);
  };

  return (
    <div className="scene-layer">
      <div className="canvas-wrapper">
        <ErrorBoundary>
          <Canvas shadows dpr={[1, 2]} camera={{ fov: 42, near: 0.1, far: 80, position: [0, 1.1, 6.6] }}>
            <WelcomeStageContent opened={opened} onOpen={handleOpen} />
          </Canvas>
        </ErrorBoundary>
      </div>

      {/* Dreamy Fade Flash during Camera Zoom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: opened ? [0, 0, 0.92] : 0 }}
        transition={{ duration: 2.55, times: [0, 0.65, 1], ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 15,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle, #fffdf0 0%, #ffe6f4 45%, #e6d8ff 100%)',
        }}
      />

      {/* Overlay Copy & Interactive Hint */}
      <div
        className="ui-overlay"
        style={{
          paddingTop: 'max(72px, calc(env(safe-area-inset-top) + 60px))',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: opened ? 0 : 1, y: opened ? -24 : 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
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

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: opened ? 0 : 1, y: opened ? 22 : 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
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
