import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/** Entra con fundido y un pequeño desplazamiento a los `desde` segundos. */
export const Reveal: React.FC<{
  desde: number;
  hasta?: number;
  dy?: number;
  dur?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ desde, hasta, dy = 40, dur = 0.55, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entra = interpolate(t, [desde, desde + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const sale =
    hasta === undefined
      ? 1
      : interpolate(t, [hasta - 0.3, hasta], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ opacity: entra * sale, translate: `0px ${(1 - entra) * dy}px`, ...style }}>{children}</div>
  );
};
