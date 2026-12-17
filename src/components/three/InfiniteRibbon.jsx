
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

import HolographicMaterial from './HolographicMaterial';

export default function InfiniteRibbon() {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    class InfinityCurve extends THREE.Curve {
      getPoint(t) {
        const angle = t * Math.PI * 2;

        return new THREE.Vector3(
          1.4 * Math.sin(angle),
          0.85 * Math.sin(angle * 2),
          0.4 * Math.cos(angle)
        );
      }
    }

    const curve = new InfinityCurve();

    return new THREE.TubeGeometry(
      curve,
      160,
      0.19,
      24,
      true
    );
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y += delta * 0.18;

    meshRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.25;
  });

  return (
    <Float
      speed={1.4}
      rotationIntensity={0.2}
      floatIntensity={0.4}
    >
      <mesh
        ref={meshRef}
        geometry={geometry}
        rotation={[0.2, 0, -0.3]}
      >
        <HolographicMaterial />
      </mesh>
    </Float>
  );
}
