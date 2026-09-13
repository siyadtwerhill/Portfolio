// src/components/SystemGraph3D.jsx
// npm install three @react-three/fiber @react-three/drei
//
// A small 3D node graph — one glowing brass "hub" connected to a handful of
// blueprint-cyan nodes — instead of the generic distorted-glass blob most
// AI-built dev portfolios reach for. It reads as literally what you do
// (systems architecture), and it's cheap to render: no loaded models, just
// primitive spheres and lines.
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";

const NODES = [
  [0, 0, 0],      // hub
  [2, 1, -1],
  [-2, 1, 1],
  [1.5, -1.5, 1],
  [-1.5, -1, -1.5],
  [0, 2, 1.5],
  [2.5, -0.5, -1],
  [-2.5, 0.5, 0.5],
];

// Every edge routes through the hub (0) — reads like an architecture
// diagram, not a random point cloud.
const EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
  [1, 5], [2, 7], [3, 6],
];

const Graph = () => {
  const group = useRef();

  useFrame((_, delta) => {
    group.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={group}>
      {EDGES.map(([a, b], i) => (
        <Line
          key={i}
          points={[NODES[a], NODES[b]]}
          color="#8fd8ff"
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}
      {NODES.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[i === 0 ? 0.16 : 0.07, 16, 16]} />
          <meshStandardMaterial
            color={i === 0 ? "#c9a05a" : "#8fd8ff"}
            emissive={i === 0 ? "#c9a05a" : "#000000"}
            emissiveIntensity={i === 0 ? 1.2 : 0}
          />
        </mesh>
      ))}
    </group>
  );
};

// Usage: <SystemGraph3D style={{ width: 420, height: 420 }} />
const SystemGraph3D = ({ className = "", style = {} }) => (
  <div className={className} style={{ width: "100%", height: "100%", ...style }}>
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.6} />
      <Graph />
      {/* Draggable, not spinning wildly on its own — one deliberate
          interactive touch, not decorative background noise */}
      <OrbitControls enableZoom={false} enablePan={false} dampingFactor={0.1} />
    </Canvas>
  </div>
);

export default SystemGraph3D;