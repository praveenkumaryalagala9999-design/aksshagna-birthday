import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';

function Butterfly3D({ color, delay, angle, radius, active, spreadScale = 1 }) {
  const groupRef = useRef();
  const lwRef = useRef();
  const rwRef = useRef();
  const startTimeRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!active) {
      if (groupRef.current) groupRef.current.visible = false;
      startTimeRef.current = null;
      return;
    }
    if (startTimeRef.current === null) startTimeRef.current = t;
    const elapsed = Math.max(0, t - startTimeRef.current - delay);
    if (elapsed <= 0) {
      if (groupRef.current) groupRef.current.visible = false;
      return;
    }
    if (groupRef.current) {
      groupRef.current.visible = true;
      const spread = Math.min(elapsed * 1.3 * spreadScale, radius * spreadScale);
      const swirl = angle + elapsed * 0.9;
      groupRef.current.position.set(
        Math.cos(swirl) * spread,
        0.55 + elapsed * (1.25 + 0.3 * spreadScale) + Math.sin(elapsed * 4.5) * 0.2,
        Math.sin(swirl) * spread * 0.55
      );
      groupRef.current.rotation.y = -swirl + Math.PI / 2;
      groupRef.current.rotation.z = Math.sin(elapsed * 3.5) * 0.22;
      const s = Math.min(elapsed * 3, 1);
      groupRef.current.scale.setScalar(s * (0.76 + 0.14 * spreadScale));
    }
    const flap = Math.sin(t * 22 + angle) * 0.85;
    if (lwRef.current) lwRef.current.rotation.y = flap;
    if (rwRef.current) rwRef.current.rotation.y = -flap;
  });

  return (
    <group ref={groupRef} visible={false}>
      <mesh>
        <capsuleGeometry args={[0.025, 0.14, 4, 6]} />
        <meshStandardMaterial color="#5e3263" roughness={0.5} />
      </mesh>
      <group ref={lwRef}>
        <mesh position={[-0.12, 0.04, 0]} scale={[1.15, 0.85, 0.12]}>
          <sphereGeometry args={[0.11, 10, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.25} />
        </mesh>
        <mesh position={[-0.08, -0.06, 0]} scale={[0.9, 0.72, 0.12]}>
          <sphereGeometry args={[0.085, 10, 8]} />
          <meshStandardMaterial color="#fff0b8" emissive="#ffd970" emissiveIntensity={0.2} roughness={0.3} />
        </mesh>
      </group>
      <group ref={rwRef}>
        <mesh position={[0.12, 0.04, 0]} scale={[1.15, 0.85, 0.12]}>
          <sphereGeometry args={[0.11, 10, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.25} />
        </mesh>
        <mesh position={[0.08, -0.06, 0]} scale={[0.9, 0.72, 0.12]}>
          <sphereGeometry args={[0.085, 10, 8]} />
          <meshStandardMaterial color="#fff0b8" emissive="#ffd970" emissiveIntensity={0.2} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function EmergingBalloon({ color, offsetX, offsetZ, delay, active, spreadScale = 1 }) {
  const ref = useRef();
  const startRef = useRef(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!active) {
      if (ref.current) ref.current.visible = false;
      startRef.current = null;
      return;
    }
    if (startRef.current === null) startRef.current = t;
    const elapsed = Math.max(0, t - startRef.current - delay);
    if (elapsed <= 0) {
      if (ref.current) ref.current.visible = false;
      return;
    }
    if (ref.current) {
      ref.current.visible = true;
      const sway = Math.sin(elapsed * 2.2 + offsetX * 3) * 0.14 * spreadScale;
      ref.current.position.set(
        offsetX * spreadScale * Math.min(elapsed * 1.05, 1.15) + sway,
        0.5 + elapsed * (1.28 + 0.35 * spreadScale),
        offsetZ * spreadScale * Math.min(elapsed * 0.9, 0.95)
      );
      ref.current.scale.setScalar(Math.min(elapsed * 2.6, 1) * (0.72 + 0.2 * spreadScale));
    }
  });

  return (
    <group ref={ref} visible={false}>
      <mesh scale={[0.95, 1.15, 0.95]}>
        <sphereGeometry args={[0.3, 16, 14]} />
        <meshStandardMaterial
          color={color}
          roughness={0.18}
          metalness={0.14}
        />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <coneGeometry args={[0.05, 0.08, 8]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.68, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.65, 6]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.75} />
      </mesh>
    </group>
  );
}

function BurstParticles({ active, spreadScale = 1 }) {
  const ref = useRef();
  const startRef = useRef(null);

  const particles = useMemo(() => {
    const palette = ['#ffe478', '#ff8ac8', '#c8a6ff', '#98dcff', '#ffffff', '#ffc49c'];
    return Array.from({ length: 42 }, (_, i) => {
      const phi = Math.random() * Math.PI * 2;
      const speed = 1.3 + Math.random() * 2.1;
      return {
        vx: Math.cos(phi) * speed * (0.45 + Math.random() * 0.55),
        vy: 1.9 + Math.random() * 2.5,
        vz: Math.sin(phi) * speed * 0.45,
        rotSpeed: (Math.random() - 0.5) * 8,
        size: 0.055 + Math.random() * 0.07,
        color: palette[i % palette.length],
      };
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!ref.current) return;
    if (!active) {
      ref.current.visible = false;
      startRef.current = null;
      return;
    }
    if (startRef.current === null) startRef.current = t;
    const elapsed = t - startRef.current;
    ref.current.visible = elapsed > 0.22 && elapsed < 3.5;
    if (!ref.current.visible) return;
    const dt = elapsed - 0.22;

    ref.current.children.forEach((m, i) => {
      const p = particles[i];
      if (!p) return;
      m.position.set(
        p.vx * dt * spreadScale,
        0.65 + p.vy * dt * (0.78 + 0.22 * spreadScale) - 1.7 * dt * dt,
        p.vz * dt * spreadScale
      );
      m.rotation.set(dt * p.rotSpeed, dt * p.rotSpeed * 0.8, 0);
      const fade = Math.max(0, 1 - dt / 2.6);
      m.scale.setScalar(fade);
    });
  });

  return (
    <group ref={ref} visible={false}>
      {particles.map((p, i) => (
        <mesh key={i}>
          <octahedronGeometry args={[p.size, 0]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}
    </group>
  );
}

export function GiftBox3D({
  opened = false,
  onOpen,
  position = [0, -0.45, 0],
  scale = 1,
  spreadScale = 1,
}) {
  const rootRef = useRef();
  const lidGroupRef = useRef();
  const bowGroupRef = useRef();
  const leftLoopRef = useRef();
  const rightLoopRef = useRef();
  const glowRef = useRef();

  // Gentle inviting pulse before opening & keep X/Z synced on viewport resize
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;
    rootRef.current.position.x = position[0];
    rootRef.current.position.z = position[2];
    if (!opened) {
      rootRef.current.position.y = position[1] + Math.sin(t * 2.3) * 0.08;
      rootRef.current.rotation.y = Math.sin(t * 0.75) * 0.16;
      const wobble = 1 + Math.sin(t * 3.8) * 0.025;
      rootRef.current.scale.set(scale * wobble, scale / Math.sqrt(wobble), scale * wobble);
    }
    if (glowRef.current && opened) {
      glowRef.current.scale.setScalar(1 + Math.sin(t * 6) * 0.12);
    }
  });

  // Cinematic GSAP ribbon loosen -> bow float -> lid spring open
  useEffect(() => {
    if (!opened || !rootRef.current) return;
    const tl = gsap.timeline();

    // Loosen & untie ribbon bow
    tl.to(rootRef.current.scale, {
      x: scale * 1.12,
      y: scale * 0.88,
      z: scale * 1.12,
      duration: 0.18,
      ease: 'power2.out',
    });

    if (leftLoopRef.current && rightLoopRef.current) {
      tl.to(
        leftLoopRef.current.rotation,
        { z: 1.45, y: -0.6, duration: 0.38, ease: 'back.out(1.7)' },
        0.04
      );
      tl.to(
        rightLoopRef.current.rotation,
        { z: -1.45, y: 0.6, duration: 0.38, ease: 'back.out(1.7)' },
        0.04
      );
    }

    // Float bow off gently
    if (bowGroupRef.current) {
      tl.to(
        bowGroupRef.current.position,
        { y: 1.65, z: -0.4, duration: 0.75, ease: 'power3.out' },
        0.16
      );
      tl.to(
        bowGroupRef.current.rotation,
        { y: 2.2, x: -0.8, duration: 0.75, ease: 'power2.out' },
        0.16
      );
      tl.to(
        bowGroupRef.current.scale,
        { x: 0.01, y: 0.01, z: 0.01, duration: 0.45, ease: 'power2.in' },
        0.55
      );
    }

    // Bounce base back
    tl.to(
      rootRef.current.scale,
      { x: scale, y: scale, z: scale, duration: 0.4, ease: 'elastic.out(1, 0.45)' },
      0.22
    );

    // Lid tilts and springs open
    if (lidGroupRef.current) {
      tl.to(
        lidGroupRef.current.rotation,
        { x: -2.05, duration: 0.72, ease: 'back.out(1.45)' },
        0.24
      );
      tl.to(
        lidGroupRef.current.position,
        { y: 0.88, duration: 0.45, ease: 'power2.out' },
        0.24
      );
    }

    // Inner glow blooms
    if (glowRef.current) {
      tl.to(
        glowRef.current.material,
        { opacity: 0.92, duration: 0.45, ease: 'power2.out' },
        0.32
      );
    }

    return () => tl.kill();
  }, [opened, scale]);

  const butterflies = [
    { color: '#ff8cc8', delay: 0.34, angle: 0.2, radius: 1.9 },
    { color: '#bfa6ff', delay: 0.46, angle: 1.4, radius: 2.1 },
    { color: '#8ad8ff', delay: 0.56, angle: 2.6, radius: 1.8 },
    { color: '#ffe07d', delay: 0.64, angle: 3.9, radius: 2.2 },
    { color: '#ffb08e', delay: 0.72, angle: 5.0, radius: 2.0 },
    { color: '#ff94db', delay: 0.82, angle: 0.8, radius: 2.4 },
  ];

  const balloons = [
    { color: '#ff8dc4', offsetX: -1.1, offsetZ: -0.2, delay: 0.38 },
    { color: '#c4a8ff', offsetX: 1.15, offsetZ: -0.35, delay: 0.46 },
    { color: '#ffe278', offsetX: -0.45, offsetZ: 0.35, delay: 0.56 },
    { color: '#8ad4ff', offsetX: 0.55, offsetZ: 0.25, delay: 0.64 },
    { color: '#ffbe9c', offsetX: 0.0, offsetZ: -0.6, delay: 0.74 },
  ];

  return (
    <group
      ref={rootRef}
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        if (!opened && onOpen) onOpen();
      }}
    >
      {/* Generous invisible tap target for mobile touchscreens */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[2.1, 2.0, 2.1]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {/* Box Base */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1.25, 1.5]} />
        <meshStandardMaterial color="#ff9fd0" roughness={0.36} metalness={0.05} />
      </mesh>
      {/* Satin Gold Vertical Ribbons */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.28, 1.27, 1.54]} />
        <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.54, 1.27, 0.28]} />
        <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
      </mesh>

      {/* Radiant Light Pool Inside Box */}
      <mesh ref={glowRef} position={[0, 0.62, 0]}>
        <sphereGeometry args={[0.72, 18, 16]} />
        <meshBasicMaterial color="#fff3b8" transparent opacity={0} />
      </mesh>
      {opened && <pointLight position={[0, 1.15, 0.3]} color="#ffea9c" intensity={4.5} distance={7} />}

      {/* Hinged Lid (pivot at back edge z = -0.78) */}
      <group ref={lidGroupRef} position={[0, 0.64, -0.78]}>
        <group position={[0, 0, 0.78]}>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[1.64, 0.3, 1.64]} />
            <meshStandardMaterial color="#e4ccff" roughness={0.34} metalness={0.05} />
          </mesh>
          {/* Gold lid ribbons */}
          <mesh position={[0, 0.145, 0]}>
            <boxGeometry args={[0.3, 0.32, 1.68]} />
            <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.145, 0]}>
            <boxGeometry args={[1.68, 0.32, 0.3]} />
            <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
          </mesh>

          {/* Plump Golden Satin Bow */}
          <group ref={bowGroupRef} position={[0, 0.38, 0]}>
            <mesh>
              <sphereGeometry args={[0.16, 16, 14]} />
              <meshStandardMaterial color="#ffda75" metalness={0.72} roughness={0.2} />
            </mesh>
            <group ref={leftLoopRef} position={[-0.08, 0.04, 0]}>
              <mesh position={[-0.28, 0.12, 0]} rotation={[0.18, 0, 0.55]} scale={[1.15, 0.75, 0.55]}>
                <torusGeometry args={[0.24, 0.075, 12, 24]} />
                <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
              </mesh>
            </group>
            <group ref={rightLoopRef} position={[0.08, 0.04, 0]}>
              <mesh position={[0.28, 0.12, 0]} rotation={[0.18, 0, -0.55]} scale={[1.15, 0.75, 0.55]}>
                <torusGeometry args={[0.24, 0.075, 12, 24]} />
                <meshStandardMaterial color="#f7ca54" metalness={0.68} roughness={0.22} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Emerging Butterflies, Balloons & Sparkles */}
      {butterflies.map((b, i) => (
        <Butterfly3D key={i} {...b} active={opened} spreadScale={spreadScale} />
      ))}
      {balloons.map((b, i) => (
        <EmergingBalloon key={i} {...b} active={opened} spreadScale={spreadScale} />
      ))}
      <BurstParticles active={opened} spreadScale={spreadScale} />
    </group>
  );
}
