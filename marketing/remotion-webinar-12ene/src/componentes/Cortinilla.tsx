import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, W } from "../marca";

/** Barra coral que cruza la pantalla en cada corte (segundos). */
export const Cortinillas: React.FC<{ cortes: number[]; dur?: number }> = ({ cortes, dur = 0.5 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  for (const c of cortes) {
    const p = (t - (c - dur / 2)) / dur;
    if (p >= 0 && p <= 1) {
      const x0 = p < 0.5 ? -W + 2 * W * p : 2 * W * (p - 0.5);
      return (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: p < 0.5 ? 0 : x0,
            width: p < 0.5 ? 2 * W * p : W - x0,
            background: C.coral,
          }}
        />
      );
    }
  }
  return null;
};
