import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";
import { Reveal } from "./Reveal";

export const TarjetaFinal: React.FC<{ cta?: string; antes?: string }> = ({ cta = "Entra a la fila", antes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pop = interpolate(t, [1.3, 1.8], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const pulso = t > 2 ? 1 + 0.035 * Math.sin((t - 2) * 5) : 1;
  return (
    <AbsoluteFill style={{ background: C.papel }}>
      <Reveal desde={0.1} style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Img src={staticFile("img/logo.png")} style={{ width: 620 }} />
      </Reveal>
      <Reveal desde={0.4} style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ width: 400, height: 400, borderRadius: 200, background: C.coral, padding: 14, boxSizing: "border-box" }}>
          <Img src={staticFile("img/patricia.png")} style={{ width: "100%", height: "100%", borderRadius: "50%" }} />
        </div>
      </Reveal>
      <Reveal desde={0.7} style={{ position: "absolute", top: 880, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 116, color: C.tinta, letterSpacing: -2, lineHeight: 1 }}>
          evidencia dura<span style={{ color: C.coral }}>.</span>
        </div>
        <div style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: 50, color: C.tinta, marginTop: 8 }}>
          con la Dra. Patricia Lamas
        </div>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 40, color: C.coral, marginTop: 20 }}>
          MAR 12 ENE · 9:00 A. M. · GRATIS
        </div>
      </Reveal>
      {antes ? (
        <Reveal desde={1.0} style={{ position: "absolute", top: 1230, left: 90, right: 90, textAlign: "center" }}>
          <div style={{ fontFamily: "Inter", fontSize: 42, color: C.tinta, lineHeight: 1.2 }}>{antes}</div>
        </Reveal>
      ) : null}
      <div
        style={{
          position: "absolute",
          top: antes ? 1340 : 1260,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          scale: String(pop * pulso),
          opacity: interpolate(t, [1.3, 1.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            background: C.coral,
            color: C.papel,
            fontFamily: "Inter Tight",
            fontWeight: 700,
            fontSize: 60,
            padding: "36px 90px",
            borderRadius: 100,
          }}
        >
          {cta}
        </div>
      </div>
      <Reveal desde={1.8} style={{ position: "absolute", top: antes ? 1540 : 1460, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 34, color: C.tinta }}>
          100 lugares · punto-y-aparte.com/webinar
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};
