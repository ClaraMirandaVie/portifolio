
import { Environment, Lightformer } from '@react-three/drei';

export default function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.6} />

      <Environment
        resolution={256}
        background={false}
      >
        <color attach="background" args={['#555365']} />

        <Lightformer
          intensity={2.8}
          color="#FFFFFF"
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 10, 1]}
        />

        <Lightformer
          intensity={3}
          color="#F58AC8"
          position={[-4, 1, 2]}
          target={[0, 0, 0]}
          scale={[5, 7, 1]}
        />

        <Lightformer
          intensity={2.8}
          color="#555BFF"
          position={[4, 1, 2]}
          target={[0, 0, 0]}
          scale={[5, 7, 1]}
        />

        <Lightformer
          intensity={2}
          color="#B39DFF"
          position={[0, -3, -4]}
          target={[0, 0, 0]}
          scale={[7, 5, 1]}
        />

        <Lightformer
          intensity={0.6}
          color="#FFFFFF"
          position={[0, 0, 5]}
          target={[0, 0, 0]}
          scale={[6, 6, 1]}
        />

      </Environment>
    </>
  );
}
