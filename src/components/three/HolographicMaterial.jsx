
export default function HolographicMaterial() {
  return (
    <meshPhysicalMaterial
      color="#D8D0E8"
      metalness={0.95}
      roughness={0.17}
      iridescence={1}
      iridescenceIOR={1.6}
      iridescenceThicknessRange={[120, 420]}
      clearcoat={1}
      clearcoatRoughness={0.08}
      envMapIntensity={1.35}
    />
  );
}
