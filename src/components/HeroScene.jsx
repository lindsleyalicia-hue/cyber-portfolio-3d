import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei'

function CyberOrb({ position, color, speed = 1, distort = 0.4 }) {
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere args={[1, 64, 64]} position={position}>
        <MeshDistortMaterial color={color} attach="material" distort={distort} speed={2} roughness={0} metalness={0.8} transparent opacity={0.85} />
      </Sphere>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }} style={{ background: 'transparent' }} className="absolute inset-0">
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]}   color="#00d4ff" intensity={2} />
      <pointLight position={[-10, -10, -5]} color="#7b2fff" intensity={1.5} />
      <pointLight position={[0, 5, -5]}     color="#ff2d78" intensity={1} />
      <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <CyberOrb position={[-3, 1, 0]}  color="#00d4ff" speed={1.2} distort={0.5} />
      <CyberOrb position={[3, -1, -1]} color="#7b2fff" speed={0.8} distort={0.3} />
      <CyberOrb position={[0, 2, -2]}  color="#ff2d78" speed={1.5} distort={0.6} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
    </Canvas>
  )
}
