
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import HolographicMaterial from './HolographicMaterial';

export default function LiquidChrome() {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1.3, 96, 96);
    const position = geo.attributes.position;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < position.count; i++) {
      vertex.fromBufferAttribute(position, i);

      const distortion =
        1 +
        0.18 * Math.sin(vertex.x * 3 + vertex.y * 2) +
        0.12 * Math.cos(vertex.z * 4 + vertex.x) +
        0.08 * Math.sin(vertex.y * 5);

      vertex.multiplyScalar(distortion);

      position.setXYZ(
        i,
        vertex.x,
        vertex.y,
        vertex.z
      );
    }

    position.needsUpdate = true;
    geo.computeVertexNormals();

    return geo;
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.y += delta * 0.15;

    meshRef.current.rotation.x =
      THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.04
      );

    meshRef.current.rotation.z =
      THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        state.pointer.x * 0.2,
        0.04
      );
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.6}
    >
      <mesh ref={meshRef} geometry={geometry}>
        <HolographicMaterial />
      </mesh>
    </Float>
  );
}

