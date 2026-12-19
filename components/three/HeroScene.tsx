"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TERMINAL_PAGES, type TerminalPage } from "@/constants/terminal";

interface SceneProps {
  page: TerminalPage;
  started: boolean;
  paused: boolean;
  onStart: () => void;
}

function roundedShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function Monitor({ page, started, paused, onStart }: SceneProps) {
  const rig = useRef<THREE.Group>(null);
  const shape = useMemo(() => roundedShape(3.3, 2.7, 0.18), []);
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 768;
    const result = new THREE.CanvasTexture(canvas);
    result.colorSpace = THREE.SRGBColorSpace;
    return result;
  }, []);

  useEffect(() => {
    const canvas = texture.image as HTMLCanvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const data = TERMINAL_PAGES[page];
    ctx.fillStyle = "#081918";
    ctx.fillRect(0, 0, 1024, 768);
    const glow = ctx.createRadialGradient(510, 370, 30, 510, 370, 650);
    glow.addColorStop(0, "#17483b");
    glow.addColorStop(1, "#061210");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1024, 768);
    ctx.fillStyle = "#8ab9a6";
    ctx.font = "20px monospace";
    ctx.fillText("HA / PERSONAL COMPUTER", 55, 64);
    ctx.fillText(started ? "SYSTEM ONLINE  ●" : "STANDBY  ○", 724, 64);
    ctx.strokeStyle = "#49775e";
    ctx.beginPath();
    ctx.moveTo(55, 94);
    ctx.lineTo(970, 94);
    ctx.stroke();
    ctx.fillStyle = "#b9edac";
    ctx.font = "26px monospace";
    ctx.fillText(
      `> ${started ? data.command : "boot personal_universe"}`,
      55,
      160,
    );
    ctx.shadowColor = "#b9edac";
    ctx.shadowBlur = 10;
    ctx.font = "bold 55px monospace";
    ctx.fillText(started ? data.title : "HASNAIN_OS", 55, 285);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#b5cebf";
    ctx.font = "26px monospace";
    const lines = started
      ? data.lines
      : [
          "An independent mind, connected to the web.",
          "Built with curiosity. Powered by code.",
          "Press start. Let's explore.",
        ];
    lines.forEach((line, index) => ctx.fillText(line, 55, 367 + index * 49));
    ctx.fillStyle = "#b9edac";
    ctx.font = "bold 24px monospace";
    ctx.fillText(
      started ? "[ ABOUT ]   [ WORK ]   [ CONTACT ]" : "[ CLICK TO START ]",
      55,
      609,
    );
    ctx.fillRect(55, 654, 17, 27);
    ctx.fillStyle = "#79a48c";
    ctx.font = "17px monospace";
    ctx.fillText(
      "KARACHI, PK                    HUMAN FIRST / DIGITAL ALWAYS",
      55,
      727,
    );
    ctx.fillStyle = "#00000019";
    for (let y = 0; y < 768; y += 4) ctx.fillRect(0, y, 1024, 1);
    texture.needsUpdate = true;
  }, [page, started, texture]);

  useEffect(() => () => texture.dispose(), [texture]);
  useFrame((state, delta) => {
    if (!rig.current || paused) return;
    const dt = Math.min(delta, 0.05);
    rig.current.rotation.y = THREE.MathUtils.damp(
      rig.current.rotation.y,
      -0.12 + state.pointer.x * 0.22,
      3,
      dt,
    );
    rig.current.rotation.x = THREE.MathUtils.damp(
      rig.current.rotation.x,
      0.02 - state.pointer.y * 0.09,
      3,
      dt,
    );
    rig.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.055;
  });

  return (
    <group ref={rig} rotation={[0.02, -0.12, 0]}>
      <mesh position={[0, 0.25, -0.35]} castShadow>
        <extrudeGeometry
          args={[
            shape,
            {
              depth: 0.7,
              bevelEnabled: true,
              bevelSegments: 4,
              steps: 1,
              bevelSize: 0.08,
              bevelThickness: 0.08,
            },
          ]}
        />
        <meshStandardMaterial
          color="#c9c5b6"
          roughness={0.5}
          metalness={0.22}
        />
      </mesh>
      <mesh position={[0, 0.34, 0.42]}>
        <boxGeometry args={[3.05, 2.3, 0.12]} />
        <meshStandardMaterial color="#2b302b" roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.39, 0.488]} onClick={onStart}>
        <planeGeometry args={[2.78, 2.05]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[-1.15, -0.97, 0.45]}>
        <boxGeometry args={[0.32, 0.055, 0.025]} />
        <meshStandardMaterial color="#8c9080" />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh
          key={i}
          position={[0.5 + i * 0.18, -0.97, 0.43]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.041, 0.041, 0.035, 16]} />
          <meshStandardMaterial
            color={i === 0 ? "#bcec99" : "#6b7065"}
            emissive={i === 0 ? "#79b95f" : "#000000"}
            emissiveIntensity={1}
          />
        </mesh>
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[1.74, 0.8 - i * 0.16, -0.02]}>
          <boxGeometry args={[0.02, 0.055, 0.45]} />
          <meshStandardMaterial color="#62665c" />
        </mesh>
      ))}
      <mesh position={[0, -1.3, -0.04]}>
        <cylinderGeometry args={[0.28, 0.46, 0.45, 32]} />
        <meshStandardMaterial
          color="#aba99c"
          metalness={0.35}
          roughness={0.45}
        />
      </mesh>
      <mesh position={[0, -1.59, 0.08]} scale={[1, 0.15, 0.7]}>
        <sphereGeometry args={[0.85, 40, 24]} />
        <meshStandardMaterial
          color="#bcb9ab"
          metalness={0.3}
          roughness={0.42}
        />
      </mesh>
      <mesh
        position={[-1.75, -0.1, -0.1]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[1, 1.65, 1]}
      >
        <torusGeometry args={[0.55, 0.022, 8, 48]} />
        <meshStandardMaterial color="#262c25" roughness={0.8} />
      </mesh>
      <mesh position={[0, -1.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.55, 48]} />
        <meshBasicMaterial
          color="#34392a"
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene(props: SceneProps) {
  return (
    <Canvas
      frameloop={props.paused ? "demand" : "always"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.25, 6.6], fov: 42 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[-3, 5, 5]} intensity={3} color="#fff4da" />
      <directionalLight position={[4, 1, 3]} intensity={1.3} color="#d3e3f8" />
      <pointLight position={[0, 0, 3]} intensity={5} color="#b9edac" />
      <Monitor {...props} />
    </Canvas>
  );
}
