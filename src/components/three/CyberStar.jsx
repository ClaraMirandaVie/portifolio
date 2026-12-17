
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

import HolographicMaterial from './HolographicMaterial';

export default function CyberStar() {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1, 128, 96);
    const positions = geo.attributes.position;

    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);

      const angle = Math.atan2(y, x);

      const starShape =
        0.65 +
        1.05 * Math.pow(
          Math.abs(Math.cos(angle * 2)),
          4
        );

      positions.setXYZ(
        i,
        x * starShape,
        y * starShape,
        z * 0.48
      );
    }

    geo.computeVertexNormals();

    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y += delta * 0.25;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.25,
      0.04
    );

    meshRef.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
  });

  return (
    <Float
      speed={1.8}
      rotationIntensity={0.25}
      floatIntensity={0.5}
    >
      <mesh ref={meshRef} geometry={geometry}>
        <HolographicMaterial />
      </mesh>
    </Float>
  );
}
