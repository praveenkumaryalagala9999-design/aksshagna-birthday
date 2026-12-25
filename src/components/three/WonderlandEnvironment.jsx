import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Dreamy gradient sky dome
export function PastelSky({ night = false }) {
  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTop: { value: new THREE.Color(night ? '#26184c' : '#b8dfff') },
        uMid: { value: new THREE.Color(night ? '#5a327b' : '#ecd4ff') },
        uBot: { value: new THREE.Color(night ? '#a45d9b' : '#ffd8ea') },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBot;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(uBot, uMid, smoothstep(-0.22, 0.28, h));
          col = mix(col, uTop, smoothstep(0.22, 0.82, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
  }, [night]);

  return (
    <mesh scale={[52, 52, 52]} material={mat}>
      <sphereGeometry args={[1, 24, 24]} />
    </mesh>
  );
}

// Soft glowing cloud cluster
function FluffyCloud({ position, scale = 1, speed = 0.22, tint = '#fff8fc' }) {
  const ref = useRef();
  const baseX = position[0];

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.x = baseX + Math.sin(t * speed + baseX) * 0.48;
    ref.current.position.y = position[1] + Math.sin(t * speed * 1.4 + baseX) * 0.1;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.92, 18, 18]} />
        <meshStandardMaterial color={tint} roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[-0.78, -0.15, 0.08]}>
        <sphereGeometry args={[0.68, 16, 16]} />
        <meshStandardMaterial color={tint} roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0.78, -0.12, -0.05]}>
        <sphereGeometry args={[0.72, 16, 16]} />
        <meshStandardMaterial color={tint} roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0.32, 0.34, -0.14]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color={tint} roughness={0.92} metalness={0} />
      </mesh>
    </group>
  );
}

// Dreamy pastel fairytale castle
export function FairytaleCastle({ position = [0, -0.9, -11], scale = 1, night = false }) {
  const flag1 = useRef();
  const flag2 = useRef();
  const flag3 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    [flag1, flag2, flag3].forEach((ref, i) => {
      if (ref.current) ref.current.rotation.y = Math.sin(t * 3.1 + i * 1.1) * 0.28;
    });
  });

  const wallCol = night ? '#e5cde8' : '#fff5fa';
  const trimCol = night ? '#cfa9e0' : '#f7d6eb';
  const roofPink = night ? '#c675b6' : '#ff99cb';
  const roofLav = night ? '#9474d6' : '#bfa6ff';
  const goldCol = '#f7c954';
  const winCol = night ? '#ffe48f' : '#fff0b3';
  const winEmissive = night ? '#ffbf47' : '#ffd878';
  const winIntensity = night ? 1.55 : 0.45;

  return (
    <group position={position} scale={scale}>
      {/* Base terrace */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <cylinderGeometry args={[3.9, 4.4, 0.85, 24]} />
        <meshStandardMaterial color={trimCol} roughness={0.78} />
      </mesh>

      {/* Main Keep */}
      <mesh position={[0, 1.35, -0.1]} castShadow>
        <boxGeometry args={[3.1, 2.9, 2.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.72} />
      </mesh>

      {/* Center Grand Tower */}
      <mesh position={[0, 3.4, -0.1]} castShadow>
        <cylinderGeometry args={[0.92, 1.0, 2.6, 20]} />
        <meshStandardMaterial color={wallCol} roughness={0.68} />
      </mesh>
      <mesh position={[0, 5.45, -0.1]} castShadow>
        <coneGeometry args={[1.15, 2.0, 20]} />
        <meshStandardMaterial color={roofPink} roughness={0.48} metalness={0.08} />
      </mesh>
      {/* Center Finial & Flag */}
      <mesh position={[0, 6.75, -0.1]}>
        <cylinderGeometry args={[0.035, 0.035, 0.9, 8]} />
        <meshStandardMaterial color={goldCol} metalness={0.75} roughness={0.22} />
      </mesh>
      <group ref={flag1} position={[0, 7.05, -0.1]}>
        <mesh position={[0.32, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.18, 0.65, 4]} />
          <meshStandardMaterial color="#ffda75" emissive="#ffb938" emissiveIntensity={0.25} />
        </mesh>
      </group>

      {/* Side Towers Left & Right */}
      {[
        { x: -1.9, h: 3.1, r: 0.62, roof: roofLav, flagRef: flag2 },
        { x: 1.9, h: 3.1, r: 0.62, roof: roofLav, flagRef: flag3 },
        { x: -2.85, h: 2.2, r: 0.48, roof: roofPink },
        { x: 2.85, h: 2.2, r: 0.48, roof: roofPink },
      ].map((tw, idx) => (
        <group key={idx} position={[tw.x, 0, 0.35]}>
          <mesh position={[0, tw.h / 2, 0]}>
            <cylinderGeometry args={[tw.r, tw.r * 1.06, tw.h, 16]} />
            <meshStandardMaterial color={wallCol} roughness={0.7} />
          </mesh>
          <mesh position={[0, tw.h + 0.08, 0]}>
            <cylinderGeometry args={[tw.r * 1.16, tw.r * 1.12, 0.22, 16]} />
            <meshStandardMaterial color={trimCol} roughness={0.62} />
          </mesh>
          <mesh position={[0, tw.h + 0.92, 0]}>
            <coneGeometry args={[tw.r * 1.28, 1.55, 16]} />
            <meshStandardMaterial color={tw.roof} roughness={0.48} />
          </mesh>
          <mesh position={[0, tw.h + 1.85, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color={goldCol} metalness={0.8} roughness={0.2} />
          </mesh>
          {tw.flagRef && (
            <group ref={tw.flagRef} position={[0, tw.h + 2.02, 0]}>
              <mesh position={[0.24, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
                <coneGeometry args={[0.13, 0.48, 4]} />
                <meshStandardMaterial color="#ff85c0" />
              </mesh>
            </group>
          )}
          {/* Turret glowing window */}
          <mesh position={[0, tw.h * 0.68, tw.r * 0.95]}>
            <capsuleGeometry args={[0.12, 0.22, 6, 8]} />
            <meshStandardMaterial
              color={winCol}
              emissive={winEmissive}
              emissiveIntensity={winIntensity}
            />
          </mesh>
        </group>
      ))}

      {/* Grand Arched Door */}
      <mesh position={[0, 0.62, 1.02]}>
        <capsuleGeometry args={[0.42, 0.56, 8, 14]} />
        <meshStandardMaterial color="#d295e8" roughness={0.45} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.65, 1.06]}>
        <torusGeometry args={[0.46, 0.055, 8, 24, Math.PI]} />
        <meshStandardMaterial color={goldCol} metalness={0.75} roughness={0.24} />
      </mesh>

      {/* Main Keep Glowing Windows */}
      {[-0.85, 0, 0.85].map((wx, i) => (
        <mesh key={i} position={[wx, 2.05, 1.02]}>
          <capsuleGeometry args={[0.14, 0.26, 6, 8]} />
          <meshStandardMaterial
            color={winCol}
            emissive={winEmissive}
            emissiveIntensity={winIntensity}
          />
        </mesh>
      ))}
      <mesh position={[0, 3.65, 0.9]}>
        <capsuleGeometry args={[0.16, 0.34, 6, 8]} />
        <meshStandardMaterial
          color={winCol}
          emissive={winEmissive}
          emissiveIntensity={winIntensity}
        />
      </mesh>
    </group>
  );
}

// Floating twinkling ambient sparkles
export function AmbientSparkles({ count = 48, night = false, spread = [14, 8, 10] }) {
  const groupRef = useRef();

  const items = useMemo(() => {
    const palette = night
      ? ['#fff5ba', '#ffd1eb', '#d5c7ff', '#ffffff']
      : ['#fff4a8', '#ffbee0', '#ffffff', '#c8eaff'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * spread[0],
      y: (Math.random() - 0.28) * spread[1],
      z: (Math.random() - 0.5) * spread[2] - 1,
      size: 0.032 + Math.random() * 0.055,
      speed: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
    }));
  }, [count, night, spread[0], spread[1], spread[2]]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, i) => {
      const it = items[i];
      if (!it) return;
      child.position.y = it.y + Math.sin(t * it.speed + it.phase) * 0.28;
      const pulse = 0.55 + Math.sin(t * it.speed * 2.1 + it.phase) * 0.45;
      child.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={groupRef}>
      {items.map((it) => (
        <mesh key={it.id} position={[it.x, it.y, it.z]}>
          <octahedronGeometry args={[it.size, 0]} />
          <meshBasicMaterial color={it.color} transparent opacity={night ? 0.92 : 0.85} />
        </mesh>
      ))}
    </group>
  );
}

// Pastel flower meadow hill
function PastelFlower({ position, petalColor }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.02, 0.025, 0.28, 6]} />
        <meshStandardMaterial color="#8fd49c" roughness={0.8} />
      </mesh>
      {[0, 1, 2, 3, 4].map((p) => {
        const ang = (p / 5) * Math.PI * 2;
        return (
          <mesh
            key={p}
            position={[Math.cos(ang) * 0.085, 0.29, Math.sin(ang) * 0.085]}
            rotation={[0.25, 0, 0]}
          >
            <sphereGeometry args={[0.068, 8, 8]} />
            <meshStandardMaterial color={petalColor} roughness={0.6} />
          </mesh>
        );
      })}
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#ffe27a" roughness={0.5} />
      </mesh>
    </group>
  );
}

export function WonderlandEnvironment({ night = false, showCastle = true, showMeadow = true }) {
  const flowers = useMemo(() => {
    const colors = ['#ff9ecb', '#d4b8ff', '#fff2a6', '#a8dcff', '#ffc4a8'];
    return Array.from({ length: 18 }, (_, i) => {
      const ang = (i / 18) * Math.PI * 2;
      const rad = 3.2 + (i % 3) * 0.95;
      return {
        x: Math.cos(ang) * rad,
        z: Math.sin(ang) * rad * 0.65 - 0.5,
        color: colors[i % colors.length],
      };
    });
  }, []);

  return (
    <>
      <PastelSky night={night} />
      <fog attach="fog" args={[night ? '#5a327b' : '#f7ddf2', 11, 34]} />

      {/* Soft cinematic lighting rig */}
      <hemisphereLight
        args={[night ? '#bfa6ff' : '#fff8fc', night ? '#482868' : '#ffd2eb', night ? 0.85 : 1.15]}
      />
      <directionalLight
        position={[5, 8, 7]}
        intensity={night ? 0.72 : 1.25}
        color={night ? '#ffe5c4' : '#fff5e8'}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
      />
      <pointLight
        position={[-4, 3.5, 4]}
        intensity={night ? 0.9 : 0.65}
        color={night ? '#ff9ee0' : '#d2c2ff'}
      />
      <pointLight
        position={[4, 2.5, 3]}
        intensity={night ? 0.8 : 0.5}
        color={night ? '#ffe59c' : '#ffe2c2'}
      />

      {/* Fluffy Clouds */}
      <FluffyCloud
        position={[-5.2, 3.4, -7.5]}
        scale={1.25}
        speed={0.18}
        tint={night ? '#7a5a9e' : '#fff8fc'}
      />
      <FluffyCloud
        position={[5.4, 3.8, -8.5]}
        scale={1.4}
        speed={0.15}
        tint={night ? '#6f5094' : '#fff4fa'}
      />
      <FluffyCloud
        position={[-2.2, 5.2, -13]}
        scale={1.85}
        speed={0.12}
        tint={night ? '#5e4280' : '#f7f0ff'}
      />
      <FluffyCloud
        position={[2.8, 2.8, -6.8]}
        scale={0.85}
        speed={0.22}
        tint={night ? '#7c5ca0' : '#fffafd'}
      />

      {showCastle && (
        <FairytaleCastle position={[0, night ? -1.4 : -1.05, -10.8]} scale={night ? 0.95 : 0.86} night={night} />
      )}

      {showMeadow && (
        <group>
          <mesh position={[0, -2.55, -0.5]} receiveShadow>
            <sphereGeometry args={[8.5, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color={night ? '#3d2859' : '#c6f0d8'}
              roughness={0.95}
              metalness={0}
            />
          </mesh>
          <mesh position={[0, -1.78, -0.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[5.8, 36]} />
            <meshStandardMaterial
              color={night ? '#533575' : '#e6f7e4'}
              roughness={0.92}
            />
          </mesh>
          {flowers.map((f, i) => (
            <PastelFlower key={i} position={[f.x, -1.82, f.z]} petalColor={f.color} />
          ))}
        </group>
      )}

      <AmbientSparkles count={night ? 64 : 44} night={night} />
    </>
  );
}
