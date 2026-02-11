import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial, Environment, Sphere } from "@react-three/drei";
import * as THREE from "three";

function HerbLeaf({ position, color, scale = 1, speed = 1 }: {
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5 * speed) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={0.4}
          radius={1}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

function Particles({ count = 50 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const particlePositions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 10;
    particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particlePositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#d4a55a"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GlowingSphere({ position, color, size = 0.3 }: {
  position: [number, number, number];
  color: string;
  size?: number;
}) {
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <Sphere args={[size, 16, 16]} position={position}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.7}
          roughness={0.1}
        />
      </Sphere>
    </Float>
  );
}

interface HerbSceneProps {
  herbs: Array<{
    name: string;
    color: string;
    position: [number, number, number];
    scale?: number;
  }>;
  className?: string;
  interactive?: boolean;
}

export default function HerbScene({ herbs, className = "", interactive = true }: HerbSceneProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#fff5e6" />
        <pointLight position={[-3, 2, 4]} intensity={0.5} color="#d4a55a" />
        <pointLight position={[3, -2, 2]} intensity={0.3} color="#4a9e5c" />

        {herbs.map((herb, i) => (
          <HerbLeaf
            key={herb.name}
            position={herb.position}
            color={herb.color}
            scale={herb.scale || 0.8}
            speed={0.5 + i * 0.2}
          />
        ))}

        <GlowingSphere position={[2, 2, -2]} color="#d4a55a" size={0.15} />
        <GlowingSphere position={[-2.5, -1, -1]} color="#4a9e5c" size={0.1} />
        <GlowingSphere position={[1, -2, -3]} color="#c4956a" size={0.12} />

        <Particles count={80} />

        <Environment preset="sunset" />

        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
        )}
      </Canvas>
    </div>
  );
}
