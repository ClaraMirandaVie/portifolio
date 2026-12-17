
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

import HolographicMaterial from './HolographicMaterial';

export default function CyberKnot() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y += delta * 0.2;

    meshRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.25}
      floatIntensity={0.4}
    >
      <mesh ref={meshRef}>
        <torusKnotGeometry
          args={[0.95, 0.3, 160, 32, 2, 3]}
        />

        <HolographicMaterial />
      </mesh>
    </Float>
  );
}
