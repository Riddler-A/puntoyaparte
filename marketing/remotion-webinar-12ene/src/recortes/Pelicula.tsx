import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { C, FPS } from "../marca";
import { Fuentes } from "../componentes/Fuentes";
import { Subtitulos, Linea } from "../componentes/Subtitulos";
import { Rasgado } from "./Rasgado";
import { TarjetaFinalR } from "./TarjetaFinalR";

export type VozLinea = { archivo: string; dur: number };

// Zona segura de Meta (Reels e Historias) en 1080x1920: arriba 14 % (~270 px), abajo hasta 35 % (~670 px), lados 6 % (~65 px).
export const Z = { kicker: 285, titulo: 340, tit: 118, vis: 790, sub: 1135, fin: 1250 };

export const s = (x: number) => Math.round(x * FPS);
export const E = { easing: Easing.bezier(0.45, 0, 0.2, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Etiq: React.FC<{ x: number; y: number; desde: number; children: React.ReactNode }> = ({ x, y, desde, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame / fps, [desde, desde + 0.4], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  return (
    <div style={{ position: "absolute", left: x - 260, width: 520, top: y, textAlign: "center", opacity: p, scale: String(p) }}>
      <span style={{ display: "inline-block", background: C.tinta, color: C.papel, fontFamily: "Inter Tight", fontWeight: 700, fontSize: 38, padding: "8px 24px", borderRadius: 10, rotate: "-2deg" }}>{children}</span>
    </div>
  );
};

/** Estructura común: escenas con rasgado, subtítulos en zona segura, tarjeta final y audio opcional. */
export const Pelicula: React.FC<{
  lineas: Linea[];
  escenas: { desde: number; dur: number; el: React.ReactNode }[];
  tarjetaDesde: number;
  total: number;
  cta?: string;
  extra?: string;
  voz?: VozLinea[] | null;
  musica?: string | null;
}> = ({ lineas, escenas, tarjetaDesde, total, cta, extra, voz = null, musica = null }) => {
  const ls = lineas.map((l, i) => (voz?.[i] ? { ...l, fin: l.ini + voz[i].dur } : l));
  return (
    <Fuentes>
      <AbsoluteFill style={{ background: C.papel }}>
        {escenas.map((e, i) => (
          <Sequence key={i} from={s(e.desde)} durationInFrames={s(e.dur)}>
            {i === 0 ? e.el : <Rasgado>{e.el}</Rasgado>}
          </Sequence>
        ))}
        <Sequence from={s(tarjetaDesde)} durationInFrames={s(total - tarjetaDesde)}>
          <Rasgado><TarjetaFinalR cta={cta} extra={extra} /></Rasgado>
        </Sequence>
        <Sequence from={0} durationInFrames={s(tarjetaDesde)}>
          <Subtitulos lineas={ls} y={Z.sub} tema="papel" />
        </Sequence>
        {voz ? voz.map((v, i) => (
          <Sequence key={i} from={s(lineas[i].ini)} durationInFrames={s(v.dur) + 2}><Audio src={staticFile(v.archivo)} /></Sequence>
        )) : null}
        {musica ? <Audio src={staticFile(musica)} volume={0.22} loop /> : null}
      </AbsoluteFill>
    </Fuentes>
  );
};
