export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <directionalLight
        position={[10, 20, 10]}
        intensity={2}
        castShadow
      />
    </>
  );
}