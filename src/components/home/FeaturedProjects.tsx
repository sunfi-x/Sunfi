"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, TrackballControls, Billboard } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FeaturedProjectsProps {
  projectNames: string[];
}

function Word({ children, position, ...props }: any) {
  const color = new THREE.Color();
  const fontProps = {
    fontSize: 2.2,
    letterSpacing: -0.05,
    lineHeight: 1,
    "material-toneMapped": false,
  };
  const ref = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  const over = (e: any) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHovered(false);
    document.body.style.cursor = "auto";
  };

  useFrame(() => {
    if (ref.current) {
      ref.current.material.color.lerp(
        color.set(hovered ? "#D90429" : "white"),
        0.1,
      );
    }
  });

  return (
    <Billboard position={position}>
      <Text
        ref={ref}
        onPointerOver={over}
        onPointerOut={out}
        {...fontProps}
        {...props}
      >
        {children}
      </Text>
    </Billboard>
  );
}

function Cloud({
  count = 8,
  radius = 20,
  words,
}: {
  count: number;
  radius: number;
  words: string[];
}) {
  const positions = useMemo(() => {
    const temp: [THREE.Vector3, string][] = [];
    const spherical = new THREE.Spherical();
    const phiSpan = Math.PI / (count + 1);
    const thetaSpan = (Math.PI * 2) / count;
    for (let i = 1; i < count + 1; i++)
      for (let j = 0; j < count; j++)
        temp.push([
          new THREE.Vector3().setFromSpherical(
            spherical.set(radius, phiSpan * i, thetaSpan * j),
          ),
          words[(i * count + j) % words.length],
        ]);
    return temp;
  }, [count, radius, words]);

  return (
    <>
      {positions.map(([pos, word], index) => (
        <Word key={index} position={pos}>
          {word}
        </Word>
      ))}
    </>
  );
}

function Scene({ words }: { words: string[] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <Cloud count={4} radius={20} words={words} />
      <TrackballControls noPan noZoom rotateSpeed={2} />
    </group>
  );
}

export function FeaturedProjects({ projectNames }: FeaturedProjectsProps) {
  // Fallback words if CMS has no projects yet
  const words =
    projectNames.length > 0
      ? projectNames
      : [
          "Predictive AI",
          "LLM Systems",
          "Computer Vision",
          "Forecasting",
          "Segmentation",
          "Fraud Detection",
          "NLP Pipeline",
          "Recommendation",
        ];

  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const support = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
      setWebglSupported(support);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  return (
    <section id="featured-work" className="py-20 relative" style={{ overflow: "hidden", contain: "paint" }}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Featured <span className="text-[#D90429]">Work</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              {webglSupported === false 
                ? "My core projects representing expertise in data handling and system design."
                : "A 3D visualization of my core projects representing expertise in data handling and system design. Drag to rotate."}
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-white hover:text-[#D90429] transition-colors mt-4"
          >
            View all projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="w-full h-[600px] glass rounded-2xl overflow-hidden relative flex items-center justify-center">
          {webglSupported === false ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 w-full max-w-4xl">
              {words.map((word, i) => (
                <div 
                  key={i} 
                  className="p-4 border border-white/10 rounded-xl bg-white/5 flex items-center justify-center text-center hover:border-[#D90429] hover:bg-[#D90429]/5 transition-all"
                >
                  <span className="text-sm md:text-base font-medium text-white/80">{word}</span>
                </div>
              ))}
            </div>
          ) : webglSupported === true ? (
            <>
              <Canvas camera={{ position: [0, 0, 40], fov: 60 }} gl={{ powerPreference: "high-performance", antialias: false }}>
                <fog attach="fog" args={["#050505", 20, 60]} />
                <ambientLight intensity={0.5} />
                <Scene words={words} />
              </Canvas>
              {/* Depth gradient overlay */}
              <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]" />
            </>
          ) : (
            <div className="animate-pulse text-gray-500 font-mono text-xs">INITIALIZING SENSORS...</div>
          )}
        </div>

        <Link
          href="/projects"
          className="flex md:hidden items-center justify-center gap-2 text-white hover:text-[#D90429] transition-colors mt-8"
        >
          View all projects
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
