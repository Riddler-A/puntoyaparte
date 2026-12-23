import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";


/** Recorte pegado: círculo coral detrás y una pieza con borde blanco de sticker. */
export const Pieza: React.FC<{
  x: number;
  y: number;
  tam: number;
  desde: number;
  hasta?: number;
  rot?: number;
  circulo?: boolean;
  color?: string;
  flota?: number;
  sprite: string;
}> = ({ x, y, tam, desde, hasta, rot = 0, circulo = true, color = C.coral, flota = 1, sprite }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pop = interpolate(t, [desde, desde + 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const pop2 = interpolate(t, [desde + 0.12, desde + 0.7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const sale = hasta === undefined ? 1 : interpolate(t, [hasta - 0.35, hasta], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dy = Math.sin(t * 1.8 + x) * 8 * flota;
  const dr = Math.sin(t * 1.3 + y) * 1.2 * flota;
  if (pop <= 0.001 || sale <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x - tam / 2, top: y - tam / 2, width: tam, height: tam, opacity: sale }}>
      {circulo && (
        <div
          style={{
            position: "absolute",
            inset: tam * 0.04,
            borderRadius: "50%",
            background: color,
            scale: String(pop),
          }}
        />
      )}
      <Img
        src={staticFile(`img/sprites/${sprite}.png`)}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", scale: String(pop2 * 1.02), rotate: `${rot * pop2 + dr}deg`, translate: `0px ${dy}px` }}
      />
    </div>
  );
};
