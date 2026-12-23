import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";
import { Reveal } from "../componentes/Reveal";

export const Cartel: React.FC<{
  lineas: (string | { t: string; c?: string })[];
  tam?: number;
  desde: number;
  hasta?: number;
  top: number;
}> = ({ lineas, tam = 140, desde, hasta, top }) => (
  <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center" }}>
    {lineas.map((l, i) => {
      const t = typeof l === "string" ? l : l.t;
      const c = typeof l === "string" ? C.tinta : l.c ?? C.tinta;
      return (
        <Reveal key={i} desde={desde + i * 0.18} hasta={hasta} dy={50}>
          <div
            style={{
              fontFamily: "Inter Tight",
              fontWeight: 700,
              fontSize: tam,
              lineHeight: 0.93,
              textTransform: "uppercase",
              letterSpacing: -4,
              color: c,
            }}
          >
            {t}
          </div>
        </Reveal>
      );
    })}
  </div>
);

export const Kicker: React.FC<{ children: React.ReactNode; desde: number; hasta?: number; top: number; tam?: number; color?: string }> = ({
  children,
  desde,
  hasta,
  top,
  tam = 50,
  color = "#3A3636",
}) => (
  <Reveal desde={desde} hasta={hasta} dy={24} style={{ position: "absolute", left: 60, right: 60, top, textAlign: "center" }}>
    <div style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: tam, color, lineHeight: 1.1 }}>{children}</div>
  </Reveal>
);

/** Línea de pluma que tacha o subraya, dibujada de izquierda a derecha. */
export const Trazo: React.FC<{ x: number; y: number; ancho: number; desde: number; color?: string; grosor?: number; inclinacion?: number; hasta?: number }> = ({
  x,
  y,
  ancho,
  desde,
  color = C.coral,
  grosor = 14,
  inclinacion = -2,
  hasta,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame / fps, [desde, desde + 0.45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.2, 1),
  });
  if (p <= 0 || (hasta !== undefined && frame / fps >= hasta)) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: ancho * p,
        height: grosor,
        borderRadius: grosor,
        background: color,
        rotate: `${inclinacion}deg`,
        transformOrigin: "left center",
      }}
    />
  );
};

export const Marca: React.FC = () => (
  <div style={{ position: "absolute", left: 80, top: 96, display: "flex", alignItems: "center", gap: 14, fontFamily: "Inter Tight", fontWeight: 700, fontSize: 38, color: C.tinta }}>
    <div style={{ width: 28, height: 28, borderRadius: 14, background: C.coral }} />
    punto y aparte
  </div>
);
