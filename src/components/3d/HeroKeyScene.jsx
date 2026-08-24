import { Canvas } from "@react-three/fiber";
import { Float, PresentationControls } from "@react-three/drei";
import { Suspense } from "react";

function StylizedKey() {
  return (
    <group rotation={[0.4, 0.6, 0.2]}>
      {/* Key Bow / Ring */}
      <mesh position={[0, 1.2, 0]}>
        <torusGeometry args={[0.6, 0.12, 16, 32]} />
        <meshStandardMaterial
          color="#D9A441"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Decorative Emerald Gem in Ring */}
      <mesh position={[0, 1.2, 0]}>
        <octahedronGeometry args={[0.25]} />
        <meshStandardMaterial
          color="#0D5C46"
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {/* Key Shaft */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 1.6, 16]} />
        <meshStandardMaterial
          color="#D9A441"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Key Collar */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
        <meshStandardMaterial
          color="#E5BD6B"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Key Bit (Teeth) */}
      <mesh position={[0.22, -0.55, 0]}>
        <boxGeometry args={[0.35, 0.12, 0.08]} />
        <meshStandardMaterial
          color="#D9A441"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0.18, -0.72, 0]}>
        <boxGeometry args={[0.26, 0.1, 0.08]} />
        <meshStandardMaterial
          color="#D9A441"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

export default function HeroKeyScene() {
  return (
    <div className="w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 mx-auto cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 4]} intensity={2.5} color="#FFF8E7" />
        <pointLight position={[-4, -2, -2]} intensity={1.0} color="#0D5C46" />
        <Suspense fallback={null}>
          <PresentationControls
            global={false}
            cursor={true}
            speed={1.5}
            zoom={1}
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 4, Math.PI / 4]}
            azimuth={[-Math.PI / 4, Math.PI / 4]}
          >
            <Float
              speed={2.2}
              rotationIntensity={1.2}
              floatIntensity={1.5}
              floatingRange={[-0.1, 0.1]}
            >
              <StylizedKey />
            </Float>
          </PresentationControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
