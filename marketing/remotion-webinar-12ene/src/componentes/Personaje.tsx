import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

// "El dueño": caricatura 3D hecha con figuras básicas (no es una persona real ni realista).
// Todo se anima con el cuadro actual; nada corre por su cuenta.

export type PersonajeProps = {
  /** -1 preocupado · 0 neutro · 1 contento */
  mood?: number;
  /** hacia dónde mira: x (-1 izquierda, 1 derecha) y (-1 abajo, 1 arriba) */
  lookX?: number;
  lookY?: number;
  /** elevación de los brazos hacia el frente (0 abajo, 1 al frente) */
  brazoIzq?: number;
  brazoDer?: number;
  /** codo doblado (0 recto, 1 muy doblado) */
  codoIzq?: number;
  codoDer?: number;
  /** encogimiento de hombros 0..1 */
  hombros?: number;
  position?: [number, number, number];
  scale?: number;
  giro?: number;
};

const PIEL = "#C68863";
const PELO = "#1C1A1A";
const SACO = "#EDE4D6";
const CORBATA = "#FF4438";
const CUELLO = "#FFFFFF";

const Brazo: React.FC<{
  lado: 1 | -1;
  hombro: number;
  codo: number;
  encoge: number;
}> = ({ lado, hombro, codo, encoge }) => {
  return (
    <group position={[lado * 0.36, 0.78 + encoge * 0.05, 0]} rotation={[-hombro * 1.25, 0, lado * (0.12 - encoge * 0.1)]}>
      <mesh position={[0, -0.17, 0]}>
        <capsuleGeometry args={[0.075, 0.22, 6, 12]} />
        <meshStandardMaterial color={SACO} roughness={0.7} />
      </mesh>
      <group position={[0, -0.36, 0]} rotation={[-codo * 1.4, 0, 0]}>
        <mesh position={[0, -0.16, 0]}>
          <capsuleGeometry args={[0.065, 0.2, 6, 12]} />
          <meshStandardMaterial color={SACO} roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.34, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color={PIEL} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
};

export const Personaje: React.FC<PersonajeProps> = ({
  mood = 0,
  lookX = 0,
  lookY = 0,
  brazoIzq = 0,
  brazoDer = 0,
  codoIzq = 0,
  codoDer = 0,
  hombros = 0,
  position = [0, 0, 0],
  scale = 1,
  giro = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const respira = Math.sin(t * 2.2) * 0.012;
  const cabeceo = Math.sin(t * 1.3) * 0.03 + lookY * -0.18;
  const giroCabeza = Math.sin(t * 0.9) * 0.05 + lookX * 0.35;
  // parpadeo cada ~3 s
  const ciclo = t % 3.1;
  const parpadeo = ciclo > 2.97 ? 0.1 : 1;

  const worry = Math.max(-mood, 0);
  const alegre = Math.max(mood, 0);

  return (
    <group position={position} scale={scale} rotation={[0, giro, 0]}>
      {/* torso */}
      <group position={[0, respira, 0]}>
        <mesh position={[0, 0.5, 0]}>
          <capsuleGeometry args={[0.29, 0.5, 8, 20]} />
          <meshStandardMaterial color={SACO} roughness={0.75} />
        </mesh>
        {/* camisa y corbata */}
        {[-1, 1].map((l) => (
          <mesh key={l} position={[l * 0.07, 0.9, 0.2]} rotation={[0.35, 0, l * -0.7]}>
            <boxGeometry args={[0.14, 0.05, 0.1]} />
            <meshStandardMaterial color={CUELLO} roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.58, 0.285]} rotation={[0.1, 0, 0]}>
          <boxGeometry args={[0.065, 0.3, 0.03]} />
          <meshStandardMaterial color={CORBATA} roughness={0.5} />
        </mesh>
        {/* cuello */}
        <mesh position={[0, 0.92, 0]}>
          <cylinderGeometry args={[0.085, 0.095, 0.14, 16]} />
          <meshStandardMaterial color={PIEL} roughness={0.6} />
        </mesh>

        {/* brazos */}
        <Brazo lado={-1} hombro={brazoIzq} codo={codoIzq} encoge={hombros} />
        <Brazo lado={1} hombro={brazoDer} codo={codoDer} encoge={hombros} />

        {/* cabeza */}
        <group position={[0, 1.2, 0]} rotation={[cabeceo, giroCabeza, Math.sin(t * 0.7) * 0.02]}>
          <mesh>
            <sphereGeometry args={[0.25, 32, 24]} />
            <meshStandardMaterial color={PIEL} roughness={0.55} />
          </mesh>
          {/* pelo */}
          <mesh position={[0, 0.04, -0.03]} rotation={[-0.5, 0, 0]}>
            <sphereGeometry args={[0.262, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.46]} />
            <meshStandardMaterial color={PELO} roughness={0.9} />
          </mesh>
          {/* orejas */}
          {[-1, 1].map((l) => (
            <mesh key={l} position={[l * 0.245, -0.01, 0]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color={PIEL} roughness={0.6} />
            </mesh>
          ))}
          {/* nariz */}
          <mesh position={[0, -0.02, 0.245]}>
            <sphereGeometry args={[0.04, 14, 14]} />
            <meshStandardMaterial color="#B97A55" roughness={0.6} />
          </mesh>
          {/* ojos */}
          {[-1, 1].map((l) => (
            <group key={l} position={[l * 0.092, 0.03, 0.208]} scale={[1, parpadeo, 1]}>
              <mesh>
                <sphereGeometry args={[0.058, 16, 16]} />
                <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
              </mesh>
              <mesh position={[lookX * 0.018, lookY * 0.016, 0.034]}>
                <sphereGeometry args={[0.032, 12, 12]} />
                <meshStandardMaterial color="#1C1A1A" roughness={0.2} />
              </mesh>
            </group>
          ))}
          {/* cejas */}
          {[-1, 1].map((l) => (
            <mesh
              key={l}
              position={[l * 0.092, 0.115 + alegre * 0.025 + worry * 0.012, 0.222]}
              rotation={[-0.2, 0, -l * worry * 0.45 + l * alegre * 0.05]}
            >
              <boxGeometry args={[0.085, 0.017, 0.02]} />
              <meshStandardMaterial color={PELO} roughness={0.9} />
            </mesh>
          ))}
          {/* bigote */}
          <mesh position={[0, -0.075, 0.232]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.1, 0.022, 0.03]} />
            <meshStandardMaterial color={PELO} roughness={0.95} />
          </mesh>
          {/* boca: arco que se voltea según el ánimo */}
          <mesh position={[0, -0.135 - alegre * 0.01, 0.222]} rotation={[0, 0, Math.PI]} scale={[1, Math.max(Math.abs(mood), 0.08) * (mood >= 0 ? 1 : -1), 1]}>
            <torusGeometry args={[0.055, 0.01, 8, 20, Math.PI]} />
            <meshStandardMaterial color="#5B2A22" roughness={0.6} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
