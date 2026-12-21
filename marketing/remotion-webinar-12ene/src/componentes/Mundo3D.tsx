import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";

/** Luces comunes: clave cálida, relleno y un contraluz coral. */
export const Luces: React.FC<{ intensidad?: number }> = ({ intensidad = 1 }) => (
  <>
    <ambientLight intensity={0.85 * intensidad} />
    <directionalLight position={[3, 5, 5]} intensity={2.2 * intensidad} color="#FFF1DC" />
    <directionalLight position={[-4, 2, 2]} intensity={0.7 * intensidad} color="#FFD7C9" />
    <pointLight position={[-2.5, 2.2, -2]} intensity={7 * intensidad} color="#FF4438" distance={9} />
  </>
);

type V3 = [number, number, number];

/** Cámara guiada por llaves: cada llave es [segundo, posición, hacia dónde mira]. */
export const Camara: React.FC<{ llaves: { t: number; pos: V3; mira: V3 }[]; fov?: number }> = ({ llaves, fov }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const { camera } = useThree();
  const ts = llaves.map((l) => l.t);
  const e = { easing: Easing.bezier(0.45, 0, 0.2, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const pos = [0, 1, 2].map((i) => interpolate(t, ts, llaves.map((l) => l.pos[i]), e));
  const mira = [0, 1, 2].map((i) => interpolate(t, ts, llaves.map((l) => l.mira[i]), e));
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(mira[0], mira[1], mira[2]);
  if (fov && (camera as THREE.PerspectiveCamera).fov !== fov) {
    (camera as THREE.PerspectiveCamera).fov = fov;
    camera.updateProjectionMatrix();
  }
  return null;
};

/** Texto en una placa 3D (se dibuja una vez en un lienzo; las fuentes ya están cargadas). */
export const Etiqueta3D: React.FC<{
  texto: string;
  ancho: number;
  alto: number;
  position: V3;
  color?: string;
  fondo?: string | null;
  familia?: string;
  peso?: number;
  rotation?: V3;
}> = ({ texto, ancho, alto, position, color = "#FAF6F0", fondo = null, familia = "Inter Tight", peso = 700, rotation }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    const k = 512;
    c.width = k;
    c.height = Math.round((k * alto) / ancho);
    const g = c.getContext("2d")!;
    if (fondo) {
      g.fillStyle = fondo;
      g.fillRect(0, 0, c.width, c.height);
    }
    g.fillStyle = color;
    g.font = `${peso} ${Math.round(c.height * 0.62)}px "${familia}"`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(texto, c.width / 2, c.height / 2 + c.height * 0.03);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [texto, ancho, alto, color, fondo, familia, peso]);
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[ancho, alto]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} />
    </mesh>
  );
};

/** Oficina de noche: pared, ventana al atardecer, reloj, escritorio, calculadora, lámpara y tablero de margen. */
export const Oficina: React.FC<{ nivel: number; bombilla?: number }> = ({ nivel, bombilla = 0 }) => {
  const color = useMemo(() => new THREE.Color(), []);
  color.set("#F7B733").lerp(new THREE.Color("#FF4438"), Math.min(Math.max((1 - nivel) / 0.7, 0), 1));
  return (
    <group>
      {/* piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[14, 10]} />
        <meshStandardMaterial color="#1F1D1D" roughness={0.9} />
      </mesh>
      {/* pared */}
      <mesh position={[0, 2, -1.6]}>
        <planeGeometry args={[14, 6]} />
        <meshStandardMaterial color="#2B2626" roughness={1} />
      </mesh>
      {/* ventana al atardecer */}
      <mesh position={[-0.85, 1.75, -1.58]}>
        <planeGeometry args={[0.95, 1.3]} />
        <meshBasicMaterial color="#F0884B" toneMapped={false} />
      </mesh>
      <mesh position={[-0.85, 2.05, -1.575]}>
        <planeGeometry args={[0.95, 0.62]} />
        <meshBasicMaterial color="#7D4B8A" toneMapped={false} />
      </mesh>
      {[[-0.85, 2.42, 1.05, 0.06], [-0.85, 1.08, 1.05, 0.06]].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, -1.56]}>
          <boxGeometry args={[w, h, 0.04]} />
          <meshStandardMaterial color="#1C1A1A" />
        </mesh>
      ))}
      <mesh position={[-0.85, 1.75, -1.56]}>
        <boxGeometry args={[0.05, 1.34, 0.04]} />
        <meshStandardMaterial color="#1C1A1A" />
      </mesh>
      {/* reloj marcando las 7:00 */}
      <group position={[0.85, 2.15, -1.56]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 40]} />
          <meshStandardMaterial color="#FAF6F0" />
        </mesh>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh position={[0, 0.03, 0]}>
            <torusGeometry args={[0.3, 0.025, 8, 40]} />
            <meshStandardMaterial color="#1C1A1A" />
          </mesh>
        </group>
        <mesh position={[0, 0.1, 0.03]}>
          <boxGeometry args={[0.02, 0.2, 0.02]} />
          <meshStandardMaterial color="#1C1A1A" />
        </mesh>
        <group rotation={[0, 0, (210 * Math.PI) / 180 * -1]}>
          <mesh position={[0, 0.07, 0.04]}>
            <boxGeometry args={[0.03, 0.14, 0.02]} />
            <meshStandardMaterial color="#FF4438" />
          </mesh>
        </group>
      </group>
      {/* escritorio */}
      <mesh position={[0, 0.58, 0.8]}>
        <boxGeometry args={[2.3, 0.07, 1.0]} />
        <meshStandardMaterial color="#5B4330" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.28, 1.28]}>
        <boxGeometry args={[2.2, 0.58, 0.05]} />
        <meshStandardMaterial color="#4A3626" roughness={0.7} />
      </mesh>
      {/* calculadora */}
      <group position={[0.05, 0.63, 0.85]} rotation={[0.08, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.42, 0.05, 0.58]} />
          <meshStandardMaterial color="#2F2D33" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.03, -0.2]}>
          <boxGeometry args={[0.34, 0.012, 0.13]} />
          <meshStandardMaterial color="#B5E3A4" emissive="#6BBF59" emissiveIntensity={0.6} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[-0.12 + (i % 3) * 0.12, 0.03, -0.04 + Math.floor(i / 3) * 0.1]}>
            <boxGeometry args={[0.085, 0.02, 0.07]} />
            <meshStandardMaterial color={i === 11 ? "#FF4438" : "#D8D0C4"} roughness={0.5} />
          </mesh>
        ))}
      </group>
      {/* papeles de nómina */}
      <mesh position={[-0.65, 0.63, 0.9]} rotation={[0, 0.2, 0]}>
        <boxGeometry args={[0.4, 0.03, 0.55]} />
        <meshStandardMaterial color="#FAF6F0" />
      </mesh>
      {/* lámpara */}
      <group position={[-0.95, 0.62, 0.6]}>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.04, 20]} />
          <meshStandardMaterial color="#2C2B33" />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.5, 8]} />
          <meshStandardMaterial color="#2C2B33" />
        </mesh>
        <mesh position={[-0.08, 0.52, 0.05]} rotation={[0, 0, 0.5]}>
          <coneGeometry args={[0.13, 0.2, 20, 1, true]} />
          <meshStandardMaterial color="#F7B733" side={THREE.DoubleSide} emissive="#F7B733" emissiveIntensity={0.35} />
        </mesh>
        <pointLight position={[-0.1, 0.4, 0.2]} intensity={2.2} color="#FFD58A" distance={3.5} />
      </group>
      {/* tablero de margen */}
      <group position={[1.55, 1.35, -1.0]} rotation={[0, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[1.5, 0.95, 0.06]} />
          <meshStandardMaterial color="#3A3434" roughness={0.6} />
        </mesh>
        <Etiqueta3D texto="MARGEN" ancho={0.7} alto={0.16} position={[-0.3, 0.27, 0.04]} color="#D6CEC4" />
        <mesh position={[0, -0.02, 0.04]}>
          <boxGeometry args={[1.25, 0.17, 0.02]} />
          <meshStandardMaterial color="#3A3636" />
        </mesh>
        <mesh position={[-0.625 + (1.25 * nivel) / 2, -0.02, 0.055]}>
          <boxGeometry args={[Math.max(1.25 * nivel, 0.02), 0.17, 0.03]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} />
        </mesh>
      </group>
      {/* idea: bombilla sobre la cabeza del personaje */}
      {bombilla > 0.01 ? (
        <group position={[0.62, 1.78, 0.1]} scale={bombilla * 0.65}>
          <mesh>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshBasicMaterial color="#FFE08A" toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.055, 0.045, 0.08, 12]} />
            <meshStandardMaterial color="#9A948C" />
          </mesh>
          <pointLight intensity={6 * bombilla} color="#FFE08A" distance={4} />
        </group>
      ) : null}
    </group>
  );
};

/** Escenario vacío con un disco de luz coral (gancho). */
export const Plataforma: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
      <circleGeometry args={[1.5, 64]} />
      <meshStandardMaterial color="#2A2626" roughness={0.8} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]}>
      <ringGeometry args={[1.5, 1.58, 64]} />
      <meshBasicMaterial color="#FF4438" toneMapped={false} />
    </mesh>
  </group>
);
