
import { Canvas } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import { useReducedMotion, useInView } from 'motion/react';

import LiquidChrome from './LiquidChrome';
import CyberStar from './CyberStar';
import InfiniteRibbon from './InfiniteRibbon';
import CyberKnot from './CyberKnot';
import CyberBloom from './CyberBloom';

import StudioLighting from './StudioLighting';

const sculptures = {
  liquid: LiquidChrome,
  star: CyberStar,
  ribbon: InfiniteRibbon,
  knot: CyberKnot,
  bloom: CyberBloom,
};

export default function CyberSculpture({
  variant = 'liquid',
  className = '',
  cameraDistance = 5.5,
}) {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const isInView = useInView(containerRef, {
    amount: 0.1,
  });

  const Sculpture = sculptures[variant] || LiquidChrome;
  // return null;

  return (
    <div
      ref={containerRef}
      className={`cyber-sculpture ${className}`}
      aria-hidden="true"
    >
      <Canvas
        camera={{
          position: [0, 0, cameraDistance],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
        frameloop={
          isInView && !reduceMotion
            ? 'always'
            : 'demand'
        }
        fallback={
          <div className="sculpture-placeholder" />
        }
      >
        <Suspense fallback={null}>
          <StudioLighting />
          <Sculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
