
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

import HolographicMaterial from './HolographicMaterial';

const petals = Array.from(
  { length: 6 },
  (_, index) => (index / 6) * Math.PI * 2
);

export default function CyberBloom() {
  const flowerRef = useRef();

  useFrame((state, delta) => {
    if (!flowerRef.current) return;

    flowerRef.current.rotation.y += delta * 0.18;

    flowerRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.25;

    flowerRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.25}
      floatIntensity={0.5}
    >
      <group ref={flowerRef}>

        {/* Flower petals */}

        {petals.map((angle, index) => (
          <group
            key={index}
            rotation={[0, 0, angle]}
          >
            <mesh
              position={[0, 0.88, 0]}
              scale={[0.43, 0.8, 0.32]}
              rotation={[0.15, 0, 0]}
            >
              <sphereGeometry args={[1, 48, 32]} />
              <HolographicMaterial />
            </mesh>
          </group>
        ))}

        {/* Flower center */}

        <mesh scale={[0.48, 0.48, 0.38]}>
          <sphereGeometry args={[1, 48, 32]} />
          <HolographicMaterial />
        </mesh>

      </group>
    </Float>
  );
}
