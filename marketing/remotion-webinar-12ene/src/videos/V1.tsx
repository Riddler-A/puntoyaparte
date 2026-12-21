import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import { C, FPS, H, W } from "../marca";
import { Fuentes } from "../componentes/Fuentes";
import { FondoOscuro, MarcaAgua, Titulo, Cita, Cuerpo } from "../componentes/Escena";
import { Reveal } from "../componentes/Reveal";
import { Personaje } from "../componentes/Personaje";
import { Camara, Etiqueta3D, Luces, Oficina, Plataforma } from "../componentes/Mundo3D";
import { Subtitulos, Linea } from "../componentes/Subtitulos";
import { ChipPatricia } from "../componentes/ChipPatricia";
import { TarjetaFinal } from "../componentes/TarjetaFinal";
import { Cortinillas } from "../componentes/Cortinilla";

export const V1_LINEAS: Linea[] = [
  { ini: 0.3, fin: 6.6, texto: "¿Pagar a tiempo, capacitar a tu gente y cuidar a tu equipo de verdad te cuesta margen?" },
  { ini: 7.3, fin: 13.6, texto: "Es viernes, siete de la noche. La oficina está vacía y tú sigues con la calculadora y la nómina." },
  { ini: 14.2, fin: 17.8, texto: "Cada vez que sumas algo social, el número baja." },
  { ini: 18.3, fin: 21.6, texto: "¿Y si lo que te cuesta… es no hacerlo?" },
  { ini: 22.3, fin: 30.0, texto: "Cinco años de datos, de 2017 a 2021. Los presenta la doctora Patricia Lamas el 12 de enero." },
  { ini: 31.0, fin: 34.0, texto: "Entra a la fila. Es gratis." },
];

const s = (x: number) => Math.round(x * FPS);
const CORTES = [7, 22, 30.5];

const E = { easing: Easing.bezier(0.45, 0, 0.2, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------------------------------------------------------------- 1. Gancho
const Gancho: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const mood = interpolate(t, [0, 3.5, 4.4, 6.5], [0.25, 0.25, -0.6, -0.5], E);
  const hombros = interpolate(t, [4.2, 4.9, 6.4], [0, 1, 1], E);
  const brazo = interpolate(t, [4.2, 5.0], [0, 0.25], E);
  const lookY = interpolate(t, [0, 1.5, 4.5], [0, 0.4, -0.2], E);
  return (
    <AbsoluteFill>
      <FondoOscuro />
      <ThreeCanvas width={W} height={H} camera={{ fov: 32, position: [0, 1.3, 4.6] }}>
        <Camara
          fov={32}
          llaves={[
            { t: 0, pos: [0.0, 1.0, 6.2], mira: [0, 0.82, 0] },
            { t: 6.8, pos: [0.0, 1.05, 5.0], mira: [0, 0.85, 0] },
          ]}
        />
        <Luces />
        <Plataforma />
        <Personaje
          position={[0, -0.15, 0]}
          mood={mood}
          lookY={lookY}
          hombros={hombros}
          brazoIzq={brazo}
          brazoDer={brazo}
          codoIzq={0.3}
          codoDer={0.3}
        />
      </ThreeCanvas>
      <MarcaAgua />
      <div style={{ position: "absolute", top: 330, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        {["Pagar a tiempo a proveedores", "Capacitar a tu gente", "Dar buen trato a tu equipo"].map((x, i) => (
          <Reveal key={x} desde={0.5 + i * 0.9} hasta={3.6}>
            <div
              style={{
                fontFamily: "Inter Tight",
                fontWeight: 700,
                fontSize: 52,
                color: C.papel,
                background: "rgba(250,246,240,0.12)",
                border: "2px solid rgba(250,246,240,0.35)",
                borderRadius: 60,
                padding: "10px 38px",
              }}
            >
              {x}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal desde={3.7} dy={50} style={{ position: "absolute", top: 380, left: 70, right: 70 }}>
        <Titulo tam={104} color={C.coral}>¿De verdad te cuesta margen?</Titulo>
      </Reveal>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 2-4. Oficina
const OficinaEscena: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps; // 0 = segundo 7 del video
  const nivel = interpolate(t, [0, 2.0, 2.6, 3.8, 4.4, 5.6, 6.2, 7.5, 9.5], [1, 1, 0.8, 0.8, 0.6, 0.6, 0.4, 0.4, 0.17], E);
  // 0-7: escritorio, 7-11: tablero, 11-15: personaje de cerca
  const mood = interpolate(t, [0, 6, 11, 11.8, 14], [-0.15, -0.5, -0.5, 0.7, 0.9], E);
  const lookY = interpolate(t, [0, 1, 6.5, 11, 12, 14], [-0.9, -0.9, -0.9, -0.9, 0.9, 0.8], E);
  const lookX = interpolate(t, [0, 2, 8], [0.1, 0.1, 0], E);
  const bombilla = interpolate(t, [11.8, 12.4], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const teclea = Math.sin(t * 7) * 0.05;
  return (
    <AbsoluteFill>
      <FondoOscuro />
      <ThreeCanvas width={W} height={H} camera={{ fov: 34, position: [0, 1.4, 3.8] }}>
        <Camara
          fov={34}
          llaves={[
            { t: 0, pos: [0.3, 1.7, 6.2], mira: [0.2, 1.0, 0] },
            { t: 6.2, pos: [0.1, 1.6, 5.6], mira: [0.4, 1.05, 0] },
            { t: 7.2, pos: [1.5, 1.5, 5.4], mira: [1.55, 1.3, -1.0] },
            { t: 10.6, pos: [1.55, 1.5, 5.1], mira: [1.55, 1.3, -1.0] },
            { t: 11.4, pos: [0.0, 1.5, 4.6], mira: [0, 1.2, 0] },
            { t: 15, pos: [0.0, 1.5, 4.0], mira: [0, 1.2, 0] },
          ]}
        />
        <Luces intensidad={0.8} />
        <Oficina nivel={nivel} bombilla={bombilla} />
        <Personaje
          position={[0, 0, 0.15]}
          mood={mood}
          lookX={lookX}
          lookY={lookY}
          brazoIzq={0.95 + teclea}
          brazoDer={0.95 - teclea}
          codoIzq={0.55}
          codoDer={0.55}
        />
      </ThreeCanvas>
      <MarcaAgua />
      <Reveal desde={0.1} hasta={7.0} style={{ position: "absolute", top: 330, left: 0, right: 0 }}>
        <Cita tam={70}>Viernes, 7:00 p. m.</Cita>
      </Reveal>
      <div style={{ position: "absolute", top: 440, left: 70, right: 70, display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        {[
          [2.0, "+ Pago puntual a proveedores"],
          [3.8, "+ Capacitación para tu gente"],
          [5.6, "+ Buen trato al equipo"],
        ].map(([d, x]) => (
          <Reveal key={String(x)} desde={d as number} hasta={7.0}>
            <div
              style={{
                fontFamily: "Inter",
                fontWeight: 600,
                fontSize: 46,
                color: C.papel,
                background: "rgba(28,26,26,0.72)",
                borderRadius: 18,
                padding: "10px 30px",
                borderLeft: `8px solid ${C.chispa}`,
              }}
            >
              {x as string}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal desde={7.3} hasta={10.9} dy={60} style={{ position: "absolute", top: 380, left: 70, right: 70 }}>
        <Titulo tam={96} color={C.coral}>el número baja.</Titulo>
      </Reveal>
      <Reveal desde={11.7} dy={60} style={{ position: "absolute", top: 340, left: 70, right: 70 }}>
        <Cita tam={104}>es no hacerlo.</Cita>
      </Reveal>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5. Datos
const Datos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const anios = [2017, 2018, 2019, 2020, 2021];
  return (
    <AbsoluteFill>
      <FondoOscuro />
      <ThreeCanvas width={W} height={H} camera={{ fov: 30, position: [0, 1.6, 7] }}>
        <Camara
          fov={30}
          llaves={[
            { t: 0, pos: [-1.2, 1.9, 14.5], mira: [0, 0.95, 0] },
            { t: 8.5, pos: [1.2, 2.1, 13.5], mira: [0, 0.95, 0] },
          ]}
        />
        <Luces />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <planeGeometry args={[12, 8]} />
          <meshStandardMaterial color="#262222" roughness={0.9} />
        </mesh>
        {anios.map((a, i) => {
          const x = (i - 2) * 0.62;
          const crece = interpolate(t, [0.6 + i * 0.7, 1.4 + i * 0.7], [0.001, 1], {
            ...E,
            easing: Easing.bezier(0.34, 1.3, 0.64, 1),
          });
          const alto = 2.0 * crece;
          const es2020 = a === 2020;
          return (
            <group key={a} position={[x, 0, 0]}>
              <mesh position={[0, alto / 2, 0]}>
                <boxGeometry args={[0.46, Math.max(alto, 0.001), 0.46]} />
                <meshStandardMaterial color={es2020 ? C.coral : C.chispa} roughness={0.4} emissive={es2020 ? C.coral : C.chispa} emissiveIntensity={0.18} />
              </mesh>
              <Etiqueta3D texto={String(a)} ancho={0.56} alto={0.2} position={[0, 0.12, 0.3]} />
            </group>
          );
        })}
      </ThreeCanvas>
      <MarcaAgua />
      <Reveal desde={0.3} dy={50} style={{ position: "absolute", top: 380, left: 70, right: 70 }}>
        <Titulo tam={100}>Cinco años de datos</Titulo>
      </Reveal>
      <Reveal desde={1.0} style={{ position: "absolute", top: 520, left: 70, right: 70 }}>
        <Cuerpo tam={52} color={C.chispa} peso={600}>De 2017 a 2021 · incluido 2020</Cuerpo>
      </Reveal>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Video completo
export type VozLinea = { archivo: string; dur: number };

export const V1: React.FC<{ voz?: VozLinea[] | null; musica?: string | null }> = ({ voz = null, musica = null }) => {
  // Con voz real, cada subtítulo dura lo que dura su audio.
  const lineas = V1_LINEAS.map((l, i) => (voz?.[i] ? { ...l, fin: l.ini + voz[i].dur } : l));
  return (
    <Fuentes>
      <AbsoluteFill style={{ background: C.tinta }}>
        <Sequence from={0} durationInFrames={s(7.1)} premountFor={FPS}>
          <Gancho />
        </Sequence>
        <Sequence from={s(7)} durationInFrames={s(15.1)} premountFor={FPS}>
          <OficinaEscena />
        </Sequence>
        <Sequence from={s(22)} durationInFrames={s(8.6)} premountFor={FPS}>
          <Datos />
        </Sequence>
        <Sequence from={s(30.5)} durationInFrames={s(5.5)}>
          <TarjetaFinal />
        </Sequence>
        <Sequence from={0} durationInFrames={s(30.5)}>
          <Subtitulos lineas={lineas} y={1390} />
        </Sequence>
        <Sequence from={s(1.0)} durationInFrames={s(29.5)}>
          <ChipPatricia desde={0} />
        </Sequence>
        <Cortinillas cortes={CORTES} />
        {voz
          ? voz.map((v, i) => (
              <Sequence key={v.archivo} from={s(V1_LINEAS[i].ini)} durationInFrames={s(v.dur) + 2}>
                <Audio src={staticFile(v.archivo)} />
              </Sequence>
            ))
          : null}
        {musica ? <Audio src={staticFile(musica)} volume={0.22} loop /> : null}
      </AbsoluteFill>
    </Fuentes>
  );
};
