import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function TeddyBear3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  furColor = '#e6b891',
  innerColor = '#f9e3d0',
  accentColor = '#ff85c0',
  mode = 'idle', // 'idle' | 'gift' | 'cheer' | 'wave'
  partyHat = false,
  onClick,
}) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!rootRef.current) return;

    if (mode === 'cheer') {
      rootRef.current.position.y = position[1] + Math.abs(Math.sin(t * 5.2)) * 0.22;
      rootRef.current.rotation.z = Math.sin(t * 5.2) * 0.08;
      if (headRef.current) headRef.current.rotation.z = Math.sin(t * 3.8) * 0.1;
      if (leftArmRef.current) leftArmRef.current.rotation.z = 2.35 + Math.sin(t * 8) * 0.28;
      if (rightArmRef.current) rightArmRef.current.rotation.z = -2.35 - Math.sin(t * 8) * 0.28;
    } else if (mode === 'wave') {
      rootRef.current.position.y = position[1] + Math.sin(t * 2.1) * 0.05;
      if (headRef.current) headRef.current.rotation.z = Math.sin(t * 1.9) * 0.08;
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -2.15 + Math.sin(t * 6.5) * 0.42;
      }
      if (leftArmRef.current) leftArmRef.current.rotation.z = 0.42;
    } else if (mode === 'gift') {
      rootRef.current.position.y = position[1] + Math.sin(t * 2.2) * 0.04;
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.3) * 0.14;
        headRef.current.rotation.z = Math.sin(t * 1.7) * 0.06;
      }
      if (leftArmRef.current) leftArmRef.current.rotation.x = -0.95;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -0.95;
    } else {
      rootRef.current.position.y = position[1] + Math.sin(t * 2.0 + position[0]) * 0.045;
      if (headRef.current) {
        headRef.current.rotation.z = Math.sin(t * 1.6 + position[0]) * 0.07;
      }
      if (leftArmRef.current) leftArmRef.current.rotation.z = 0.42 + Math.sin(t * 2.2) * 0.06;
      if (rightArmRef.current) rightArmRef.current.rotation.z = -0.42 - Math.sin(t * 2.2) * 0.06;
    }
  });

  return (
    <group
      ref={rootRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={onClick}
    >
      {/* Plump Body */}
      <mesh position={[0, 0.48, 0]} scale={[1.0, 1.08, 0.9]} castShadow>
        <sphereGeometry args={[0.42, 22, 20]} />
        <meshStandardMaterial color={furColor} roughness={0.92} metalness={0} />
      </mesh>
      {/* Belly Patch */}
      <mesh position={[0, 0.46, 0.27]} scale={[0.92, 1.05, 0.52]}>
        <sphereGeometry args={[0.28, 18, 16]} />
        <meshStandardMaterial color={innerColor} roughness={0.9} />
      </mesh>

      {/* Cute Bow Tie */}
      <group position={[0, 0.84, 0.28]}>
        <mesh position={[-0.1, 0, 0]} rotation={[0, 0, 0.2]} scale={[1, 0.72, 0.55]}>
          <sphereGeometry args={[0.095, 12, 12]} />
          <meshStandardMaterial color={accentColor} roughness={0.42} />
        </mesh>
        <mesh position={[0.1, 0, 0]} rotation={[0, 0, -0.2]} scale={[1, 0.72, 0.55]}>
          <sphereGeometry args={[0.095, 12, 12]} />
          <meshStandardMaterial color={accentColor} roughness={0.42} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#ffe085" roughness={0.35} metalness={0.3} />
        </mesh>
      </group>

      {/* Head Group */}
      <group ref={headRef} position={[0, 1.15, 0]}>
        <mesh scale={[1.08, 0.98, 0.96]} castShadow>
          <sphereGeometry args={[0.38, 24, 22]} />
          <meshStandardMaterial color={furColor} roughness={0.92} />
        </mesh>

        {/* Ears */}
        {[-0.29, 0.29].map((ex, i) => (
          <group key={i} position={[ex, 0.3, -0.02]}>
            <mesh castShadow>
              <sphereGeometry args={[0.145, 16, 14]} />
              <meshStandardMaterial color={furColor} roughness={0.92} />
            </mesh>
            <mesh position={[0, -0.01, 0.085]} scale={[0.78, 0.78, 0.45]}>
              <sphereGeometry args={[0.115, 14, 12]} />
              <meshStandardMaterial color="#f9c2d6" roughness={0.85} />
            </mesh>
          </group>
        ))}

        {/* Snout */}
        <mesh position={[0, -0.06, 0.31]} scale={[1.15, 0.88, 0.82]}>
          <sphereGeometry args={[0.145, 16, 14]} />
          <meshStandardMaterial color={innerColor} roughness={0.88} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.01, 0.42]} scale={[1.25, 0.88, 0.85]}>
          <sphereGeometry args={[0.055, 12, 10]} />
          <meshStandardMaterial color="#4e2e2a" roughness={0.32} />
        </mesh>

        {/* Eyes with glossy twinkle */}
        {[-0.14, 0.14].map((ex, i) => (
          <group key={i} position={[ex, 0.075, 0.31]}>
            <mesh>
              <sphereGeometry args={[0.056, 14, 12]} />
              <meshStandardMaterial color="#2b1918" roughness={0.12} metalness={0.2} />
            </mesh>
            <mesh position={[0.018, 0.02, 0.044]}>
              <sphereGeometry args={[0.018, 8, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Rosy Cheeks */}
        {[-0.22, 0.22].map((cx, i) => (
          <mesh key={i} position={[cx, -0.04, 0.27]} scale={[1.2, 0.72, 0.4]}>
            <sphereGeometry args={[0.07, 12, 10]} />
            <meshStandardMaterial color="#ff9ec2" roughness={0.8} transparent opacity={0.7} />
          </mesh>
        ))}

        {/* Optional Party Hat */}
        {partyHat && (
          <group position={[0.08, 0.38, 0]} rotation={[0, 0, -0.22]}>
            <mesh position={[0, 0.18, 0]} castShadow>
              <coneGeometry args={[0.17, 0.4, 18]} />
              <meshStandardMaterial color={accentColor} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <torusGeometry args={[0.16, 0.03, 10, 18]} />
              <meshStandardMaterial color="#ffe085" metalness={0.4} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.4, 0]}>
              <sphereGeometry args={[0.058, 12, 10]} />
              <meshStandardMaterial color="#fff1a6" emissive="#ffc44d" emissiveIntensity={0.25} />
            </mesh>
          </group>
        )}
      </group>

      {/* Arms */}
      <group ref={leftArmRef} position={[-0.38, 0.72, 0.05]}>
        <mesh position={[-0.08, -0.17, 0.04]} rotation={[0, 0, -0.35]} castShadow>
          <capsuleGeometry args={[0.115, 0.2, 8, 12]} />
          <meshStandardMaterial color={furColor} roughness={0.92} />
        </mesh>
      </group>
      <group ref={rightArmRef} position={[0.38, 0.72, 0.05]}>
        <mesh position={[0.08, -0.17, 0.04]} rotation={[0, 0, 0.35]} castShadow>
          <capsuleGeometry args={[0.115, 0.2, 8, 12]} />
          <meshStandardMaterial color={furColor} roughness={0.92} />
        </mesh>
      </group>

      {/* Legs & Paw Pads */}
      {[-0.2, 0.2].map((lx, i) => (
        <group key={i} position={[lx, 0.14, 0.12]}>
          <mesh rotation={[Math.PI / 2.2, 0, 0]} castShadow>
            <capsuleGeometry args={[0.135, 0.14, 8, 12]} />
            <meshStandardMaterial color={furColor} roughness={0.92} />
          </mesh>
          <mesh position={[0, -0.02, 0.17]} scale={[0.85, 0.85, 0.42]}>
            <sphereGeometry args={[0.11, 12, 10]} />
            <meshStandardMaterial color="#f9c2d6" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Optional Mini Gift Box held in paws */}
      {mode === 'gift' && (
        <group position={[0, 0.62, 0.46]} rotation={[0.1, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.36, 0.3, 0.32]} />
            <meshStandardMaterial color="#ffa6d2" roughness={0.42} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <boxGeometry args={[0.4, 0.08, 0.36]} />
            <meshStandardMaterial color="#d8c0ff" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.06, 0.34, 0.37]} />
            <meshStandardMaterial color="#f8cf5c" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.41, 0.34, 0.06]} />
            <meshStandardMaterial color="#f8cf5c" metalness={0.65} roughness={0.28} />
          </mesh>
        </group>
      )}
    </group>
  );
}
