import { Canvas } from "@react-three/fiber";
import { Float, PresentationControls, ContactShadows } from "@react-three/drei";
import { Suspense, useMemo } from "react";

/**
 * Procedural low-poly Palm Tree
 */
function PalmTree({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.4, 0]} rotation={[0.08, 0, 0.05]}>
        <cylinderGeometry args={[0.04, 0.07, 0.8, 6]} />
        <meshStandardMaterial color="#6B4423" roughness={0.9} />
      </mesh>
      {/* Palm Leaves */}
      <group position={[0.03, 0.8, 0.02]}>
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <mesh
              key={i}
              rotation={[0.35, rad, 0.4]}
              position={[Math.cos(rad) * 0.12, 0, Math.sin(rad) * 0.12]}
            >
              <coneGeometry args={[0.18, 0.45, 4]} />
              <meshStandardMaterial color="#1B6B40" roughness={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/**
 * Stylized Modern Hotel Building
 */
function HotelBuildingMesh() {
  const windowMaterial = useMemo(
    () => ({
      color: "#FFF0C2",
      emissive: "#FFD56B",
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.8,
    }),
    []
  );

  return (
    <group rotation={[0.25, -0.65, 0]} position={[0, -0.4, 0]}>
      {/* ===== Ground / Base Plinth ===== */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[4.2, 0.1, 3.6]} />
        <meshStandardMaterial color="#D8D2C4" roughness={0.8} />
      </mesh>

      {/* Grass Lawn Area */}
      <mesh position={[-0.8, 0.01, 0.9]}>
        <boxGeometry args={[2.2, 0.03, 1.4]} />
        <meshStandardMaterial color="#2E6F40" roughness={0.9} />
      </mesh>

      {/* Swimming Pool */}
      <group position={[1.1, 0.01, 0.8]}>
        {/* Pool Rim */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.5, 0.04, 1.1]} />
          <meshStandardMaterial color="#ECE7DE" roughness={0.5} />
        </mesh>
        {/* Water */}
        <mesh position={[0, 0.025, 0]}>
          <boxGeometry args={[1.3, 0.02, 0.9]} />
          <meshStandardMaterial
            color="#00A2C7"
            roughness={0.1}
            metalness={0.2}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Sunbeds */}
        <mesh position={[-0.45, 0.06, 0.65]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.2, 0.04, 0.35]} />
          <meshStandardMaterial color="#C4552B" />
        </mesh>
        <mesh position={[-0.15, 0.06, 0.65]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.2, 0.04, 0.35]} />
          <meshStandardMaterial color="#C4552B" />
        </mesh>
      </group>

      {/* ===== Main Tower (4 Floors) ===== */}
      <group position={[-0.4, 1.0, -0.3]}>
        {/* Tower Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.0, 2.0, 1.8]} />
          <meshStandardMaterial color="#F7F4EC" roughness={0.5} />
        </mesh>

        {/* Emerald Accent Wall on Side */}
        <mesh position={[-1.01, 0, 0]}>
          <boxGeometry args={[0.03, 1.98, 1.78]} />
          <meshStandardMaterial color="#0D5C46" roughness={0.4} />
        </mesh>

        {/* Balconies & Windows (Floors 1-3) */}
        {[0.4, 0.0, -0.4].map((y, idx) => (
          <group key={idx} position={[0, y, 0.92]}>
            {/* Balcony slab */}
            <mesh position={[0, -0.15, 0.12]}>
              <boxGeometry args={[1.7, 0.04, 0.28]} />
              <meshStandardMaterial color="#0D5C46" roughness={0.3} />
            </mesh>
            {/* Balcony Glass Railing */}
            <mesh position={[0, -0.05, 0.24]}>
              <boxGeometry args={[1.66, 0.16, 0.02]} />
              <meshStandardMaterial
                color="#6EC6E8"
                transparent
                opacity={0.6}
                roughness={0.1}
              />
            </mesh>
            {/* Windows Behind Balcony */}
            {[-0.55, 0, 0.55].map((x, wIdx) => (
              <mesh key={wIdx} position={[x, 0.02, 0]}>
                <boxGeometry args={[0.38, 0.22, 0.02]} />
                <meshStandardMaterial {...windowMaterial} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Rooftop Penthouse / Terrace */}
        <mesh position={[0, 1.08, 0]}>
          <boxGeometry args={[2.1, 0.06, 1.9]} />
          <meshStandardMaterial color="#0D5C46" roughness={0.4} />
        </mesh>
        {/* Rooftop Lounge Structure */}
        <mesh position={[-0.3, 1.3, -0.2]}>
          <boxGeometry args={[1.1, 0.4, 1.0]} />
          <meshStandardMaterial color="#F7F4EC" roughness={0.5} />
        </mesh>
        {/* Rooftop Glass */}
        <mesh position={[-0.3, 1.3, 0.32]}>
          <boxGeometry args={[0.9, 0.25, 0.02]} />
          <meshStandardMaterial {...windowMaterial} />
        </mesh>
        {/* Rooftop Pergola Canopy */}
        <mesh position={[0.45, 1.45, -0.1]}>
          <boxGeometry args={[0.8, 0.03, 0.9]} />
          <meshStandardMaterial color="#C4552B" roughness={0.6} />
        </mesh>
      </group>

      {/* ===== Side Pavilion Wing (2 Floors) ===== */}
      <group position={[1.1, 0.55, -0.3]}>
        {/* Wing Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 1.1, 1.6]} />
          <meshStandardMaterial color="#F2EDE2" roughness={0.5} />
        </mesh>
        {/* Terracotta Top trim */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[1.26, 0.05, 1.66]} />
          <meshStandardMaterial color="#C4552B" roughness={0.4} />
        </mesh>
        {/* Windows */}
        {[0.18, -0.22].map((y, idx) => (
          <group key={idx} position={[0, y, 0.81]}>
            {[-0.3, 0.3].map((x, wIdx) => (
              <mesh key={wIdx} position={[x, 0, 0]}>
                <boxGeometry args={[0.38, 0.24, 0.02]} />
                <meshStandardMaterial {...windowMaterial} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* ===== Grand Entrance Lobby (Ground Level) ===== */}
      <group position={[-0.4, 0.25, 0.8]}>
        {/* Glass Entrance Facade */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.1, 0.45, 0.35]} />
          <meshStandardMaterial
            color="#FFF4D1"
            emissive="#FFEAA8"
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
        {/* Terracotta Entry Canopy */}
        <mesh position={[0, 0.28, 0.2]}>
          <boxGeometry args={[1.3, 0.05, 0.6]} />
          <meshStandardMaterial color="#C4552B" roughness={0.3} />
        </mesh>
        {/* Pillars */}
        <mesh position={[-0.55, 0.1, 0.42]}>
          <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
          <meshStandardMaterial color="#1E1E1E" metalness={0.8} />
        </mesh>
        <mesh position={[0.55, 0.1, 0.42]}>
          <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
          <meshStandardMaterial color="#1E1E1E" metalness={0.8} />
        </mesh>
      </group>

      {/* ===== Surrounding Landscaping / Trees ===== */}
      <PalmTree position={[-1.7, 0, 1.2]} scale={1.1} />
      <PalmTree position={[-1.6, 0, -0.8]} scale={0.9} />
      <PalmTree position={[1.8, 0, -1.1]} scale={1.0} />
      <PalmTree position={[1.75, 0, 1.25]} scale={0.85} />
    </group>
  );
}

export default function HeroBuildingScene() {
  return (
    <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 mx-auto cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 2.2, 5.5], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight
          position={[5, 8, 4]}
          intensity={2.2}
          color="#FFF8EE"
          castShadow
        />
        <pointLight position={[-3, 2, -2]} intensity={0.8} color="#0D5C46" />
        <pointLight position={[0, 1, 3]} intensity={0.7} color="#FFD56B" />

        <Suspense fallback={null}>
          <PresentationControls
            global={false}
            cursor={true}
            speed={1.6}
            zoom={1}
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 6, Math.PI / 4]}
            azimuth={[-Math.PI / 2, Math.PI / 2]}
          >
            <Float
              speed={1.5}
              rotationIntensity={0.3}
              floatIntensity={0.5}
              floatingRange={[-0.05, 0.05]}
            >
              <HotelBuildingMesh />
            </Float>
          </PresentationControls>
          <ContactShadows
            position={[0, -0.65, 0]}
            opacity={0.45}
            scale={6}
            blur={2}
            far={3}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
