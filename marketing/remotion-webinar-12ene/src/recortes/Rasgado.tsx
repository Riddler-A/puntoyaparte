import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { H, W } from "../marca";

const ruido = (y: number) => Math.sin(y * 0.071) * 9 + Math.sin(y * 0.19 + 1.3) * 6 + Math.sin(y * 0.43) * 3;

/** La escena entra rasgando el papel de la anterior, de izquierda a derecha en diagonal. */
export const Rasgado: React.FC<{ dur?: number; children: React.ReactNode }> = ({ dur = 0.8, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame / fps, [0, dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.3, 1),
  });
  if (p >= 1) return <AbsoluteFill>{children}</AbsoluteFill>;
  const inclinacion = 340;
  const base = -inclinacion - 40 + p * (W + inclinacion + 120);
  const borde: [number, number][] = [];
  for (let y = 0; y <= H + 24; y += 24) borde.push([base + inclinacion * (1 - y / H) + ruido(y), y]);
  const lado = borde.map(([x, y]) => `${x.toFixed(1)}px ${y}px`).join(", ");
  const clip = `polygon(0px 0px, ${lado}, 0px ${H}px)`;
  const tira = `polygon(${borde.map(([x, y]) => `${(x - 2).toFixed(1)}px ${y}px`).join(", ")}, ${[...borde]
    .reverse()
    .map(([x, y]) => `${(x + 20 + ruido(y + 40) * 0.5).toFixed(1)}px ${y}px`)
    .join(", ")})`;
  const sombra = `polygon(${borde.map(([x, y]) => `${(x - 26).toFixed(1)}px ${y}px`).join(", ")}, ${[...borde].reverse().map(([x, y]) => `${(x - 2).toFixed(1)}px ${y}px`).join(", ")})`;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      {/* borde blanco del papel rasgado y su sombra */}
      <AbsoluteFill style={{ clipPath: sombra, background: "rgba(40,30,20,0.22)" }} />
      <AbsoluteFill style={{ clipPath: tira, background: "#FBF8F1" }} />
    </AbsoluteFill>
  );
};
