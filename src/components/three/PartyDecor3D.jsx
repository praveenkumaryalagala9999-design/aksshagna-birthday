import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Glossy floating background balloons
export function FloatingBalloons3D({ rising = false, boost = false }) {
  const groupRef = useRef();

  const balloons = useMemo(
    () => [
      { x: -3.5, y: 0.6, z: -2.2, color: '#ff8dc4', speed: 0.9, scale: 0.92 },
      { x: -2.8, y: 1.9, z: -3.1, color: '#c4a8ff', speed: 1.1, scale: 0.85 },
      { x: 3.3, y: 0.8, z: -2.4, color: '#ffe178', speed: 0.85, scale: 0.9 },
      { x: 2.7, y: 2.1, z: -3.2, color: '#94d8ff', speed: 1.05, scale: 0.88 },
      { x: -1.8, y: 2.5, z: -4.2, color: '#ffbe9c', speed: 0.95, scale: 0.78 },
      { x: 1.7, y: 2.6, z: -4.0, color: '#ffa3d4', speed: 1.15, scale: 0.82 },
      { x: -4.1, y: -0.2, z: -3.4, color: '#a0e0ff', speed: 0.78, scale: 0.75 },
      { x: 4.0, y: -0.3, z: -3.0, color: '#d4b8ff', speed: 0.92, scale: 0.8 },
    ],
    []
  );

  const riseRef = useRef(0);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (!groupRef.current) return;
    if (rising || boost) {
      riseRef.current += delta * (boost ? 1.8 : 0.7);
    } else {
      riseRef.current = 0;
    }

    groupRef.current.children.forEach((child, i) => {
      const b = balloons[i];
      if (!b) return;
      const sway = Math.sin(t * b.speed + i * 1.3) * 0.22;
      const extraY = rising || boost ? (riseRef.current * (0.9 + b.speed * 0.4)) % 11 : 0;
      child.position.set(
        b.x + sway,
        b.y + Math.sin(t * b.speed * 1.2 + i) * 0.16 + extraY,
        b.z
      );
      child.rotation.z = sway * 0.25;
    });
  });

  return (
    <group ref={groupRef}>
      {balloons.map((b, i) => (
        <group key={i} position={[b.x, b.y, b.z]} scale={b.scale}>
          <mesh scale={[0.95, 1.16, 0.95]} castShadow>
            <sphereGeometry args={[0.38, 18, 16]} />
            <meshPhysicalMaterial
              color={b.color}
              roughness={0.14}
              clearcoat={0.95}
              clearcoatRoughness={0.12}
            />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <coneGeometry args={[0.06, 0.1, 8]} />
            <meshStandardMaterial color={b.color} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.98, 6]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.68} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Hanging pastel birthday bunting banner & warm fairy lights
export function BirthdayBunting3D({ y = 2.95, z = -3.0 }) {
  const lightsRef = useRef();
  const colors = ['#ff8cc6', '#c9b0ff', '#ffe27d', '#98dcff', '#ffc1a0'];
  const count = 11;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!lightsRef.current) return;
    lightsRef.current.children.forEach((child, i) => {
      const s = 0.85 + Math.sin(t * 3.8 + i * 0.9) * 0.25;
      child.scale.setScalar(s);
    });
  });

  const points = Array.from({ length: count }, (_, i) => {
    const u = i / (count - 1);
    const x = (u - 0.5) * 8.2;
    const sag = Math.sin(u * Math.PI) * -0.82;
    return { x, y: y + sag, color: colors[i % colors.length] };
  });

  return (
    <group position={[0, 0, z]}>
      {/* Ribbon Flags */}
      {points.map((p, i) => (
        <mesh key={i} position={[p.x, p.y - 0.28, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.3, 0.55, 3]} />
          <meshStandardMaterial color={p.color} roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Warm Glowing Fairy String Lights */}
      <group ref={lightsRef}>
        {points.map((p, i) => (
          <mesh key={i} position={[p.x, p.y + 0.05, 0.08]}>
            <sphereGeometry args={[0.085, 10, 8]} />
            <meshBasicMaterial color="#fff3b5" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// 3D Confetti Explosion & Rain
export function ConfettiBlast3D({ active = false, count = 90 }) {
  const ref = useRef();
  const startRef = useRef(null);

  const pieces = useMemo(() => {
    const palette = ['#ff85c0', '#c4a8ff', '#ffe278', '#8ad8ff', '#ffb899', '#ffffff'];
    return Array.from({ length: count }, (_, i) => {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.6 + Math.random() * 4.2;
      return {
        vx: Math.cos(ang) * spd * 0.8,
        vy: 2.8 + Math.random() * 3.8,
        vz: Math.sin(ang) * spd * 0.45,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        spin: 3 + Math.random() * 6,
        color: palette[i % palette.length],
        w: 0.08 + Math.random() * 0.09,
        h: 0.05 + Math.random() * 0.06,
      };
    });
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!ref.current) return;
    if (!active) {
      ref.current.visible = false;
      startRef.current = null;
      return;
    }
    if (startRef.current === null) startRef.current = t;
    const dt = t - startRef.current;
    ref.current.visible = true;

    ref.current.children.forEach((m, i) => {
      const p = pieces[i];
      const loopDt = dt % 4.5;
      const x = p.vx * loopDt * 0.72 + Math.sin(loopDt * 3 + i) * 0.16;
      const y = 0.6 + p.vy * loopDt - 1.15 * loopDt * loopDt;
      const z = p.vz * loopDt * 0.6;
      m.position.set(x, y, z);
      m.rotation.set(p.rx + loopDt * p.spin, p.ry + loopDt * p.spin * 0.7, 0);
      const fade = y < -2.6 ? 0 : Math.min(1, (4.5 - loopDt) * 0.8);
      m.scale.setScalar(fade);
    });
  });

  return (
    <group ref={ref} visible={false}>
      {pieces.map((p, i) => (
        <mesh key={i}>
          <planeGeometry args={[p.w, p.h]} />
          <meshBasicMaterial color={p.color} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}
