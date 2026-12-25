import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Sparkles, Gift } from 'lucide-react';
import { WonderlandEnvironment } from '../components/three/WonderlandEnvironment';
import { TeddyBear3D } from '../components/three/TeddyBear3D';
import { GiftBox3D } from '../components/three/GiftBox3D';
import { FloatingBalloons3D } from '../components/three/PartyDecor3D';
import { InteractiveGiftFallback } from '../components/InteractiveGiftFallback';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { soundEngine } from '../audio/soundEngine';

function WelcomeStageContent({ opened, onOpen }) {
  const { camera, size, viewport } = useThree();
  const isMobile = size.width < 640;
  const isNarrow = size.width < 430;

  // Responsive camera framing so the gift box is dead-center & never clipped
  const baseZ = isNarrow ? 7.8 : isMobile ? 7.4 : 6.4;
  const lookY = isMobile ? 0.12 : 0.08;

  useEffect(() => {
    if (opened) return;
    camera.position.set(0, isMobile ? 0.72 : 0.95, baseZ);
    camera.lookAt(0, lookY, 0);
  }, [camera, isMobile, baseZ, lookY, opened]);

  useEffect(() => {
    if (!opened) return;
    // Gentle zoom on mobile so the full gift-opening animation stays inside viewport
    const targetZ = isMobile ? baseZ * 0.68 : 2.8;
    const tween = gsap.to(camera.position, {
      x: 0,
      y: isMobile ? 0.62 : 0.78,
      z: targetZ,
      delay: 1.15,
      duration: 1.4,
      ease: 'power2.inOut',
    });
    return () => tween.kill();
  }, [opened, camera, isMobile, baseZ]);

  // Scale box & particle/butterfly spread to fit comfortably within current viewport width & height
  const boxScale = isMobile
    ? Math.max(0.68, Math.min(viewport.width / 3.45, viewport.height / 5.4, 0.92))
    : 1.0;

  const spreadScale = isMobile
    ? Math.max(0.42, Math.min(viewport.width / 5.8, 0.7))
    : 1.0;

  const boxPos = isMobile ? [0, -0.18, 0.2] : [0.22, -0.45, 0.25];
  const bearPos = isMobile ? [-0.92 * Math.max(0.75, boxScale), -1.32, -1.25] : [-1.95, -1.45, -0.4];
  const bearScale = isMobile ? boxScale * 0.72 : 1.04;

  return (
    <>
      <WonderlandEnvironment showCastle showMeadow />
      <FloatingBalloons3D rising={opened} />

      {/* Adorable Teddy Bear holding a birthday gift */}
      <TeddyBear3D
        position={bearPos}
        rotation={[0, isMobile ? 0.34 : 0.42, 0]}
        scale={bearScale}
        furColor="#e8ba93"
        accentColor="#ff85c0"
        mode={opened ? 'cheer' : 'gift'}
        partyHat
        onClick={onOpen}
      />

      {/* Giant Interactive Centered Gift Box */}
      <GiftBox3D
        opened={opened}
        onOpen={onOpen}
        position={boxPos}
        scale={boxScale}
        spreadScale={spreadScale}
      />
    </>
  );
}

function canUseWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function WelcomeScene({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [webglFailed, setWebglFailed] = useState(() => !canUseWebGL());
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
    <div className="scene-layer welcome-scene">
      <div className="canvas-wrapper">
        {webglFailed ? (
          <InteractiveGiftFallback opened={opened} onOpen={handleOpen} />
        ) : (
          <ErrorBoundary fallback={<InteractiveGiftFallback opened={opened} onOpen={handleOpen} />}>
            <Canvas
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'default',
                failIfMajorPerformanceCaveat: false,
              }}
              camera={{ fov: 42, near: 0.1, far: 80, position: [0, 0.85, 7.2] }}
              onCreated={({ gl }) => {
                const el = gl.domElement;
                const onLost = (e) => {
                  e.preventDefault();
                  setWebglFailed(true);
                };
                el.addEventListener('webglcontextlost', onLost, false);
              }}
            >
              <WelcomeStageContent opened={opened} onOpen={handleOpen} />
            </Canvas>
          </ErrorBoundary>
        )}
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
          paddingTop: 'max(72px, calc(env(safe-area-inset-top) + 58px))',
          paddingBottom: 'max(20px, calc(env(safe-area-inset-bottom) + 14px))',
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
