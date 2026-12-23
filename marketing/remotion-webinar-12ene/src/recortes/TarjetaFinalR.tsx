import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";
import { Reveal } from "../componentes/Reveal";
import { FondoPapel } from "./Papel";

/** Cierre en collage: la foto real de la Dra. Lamas como recorte (fija, sin animar con IA). */
export const TarjetaFinalR: React.FC<{ cta?: string; antes?: string }> = ({ cta = "Entra a la fila", antes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pop = interpolate(t, [0.2, 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const pop2 = interpolate(t, [0.4, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const boton = interpolate(t, [1.6, 2.1], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const pulso = t > 2.2 ? 1 + 0.035 * Math.sin((t - 2.2) * 5) : 1;
  return (
    <AbsoluteFill>
      <FondoPapel />
      <Reveal desde={0.05} style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Img src={staticFile("img/logo.png")} style={{ width: 520 }} />
      </Reveal>
      <div style={{ position: "absolute", left: 540 - 300, top: 400, width: 600, height: 600 }}>
        <div style={{ position: "absolute", inset: 10, borderRadius: "50%", background: C.coral, scale: String(pop) }} />
        <div
          style={{
            position: "absolute",
            inset: 70,
            borderRadius: "50%",
            scale: String(pop2),
            rotate: `${(1 - pop2) * -10 - 3}deg`,
            background: "#fff",
            padding: 10,
            boxSizing: "border-box",
            filter: "drop-shadow(0 18px 18px rgba(40,30,20,0.3))",
          }}
        >
          <Img src={staticFile("img/patricia.png")} style={{ width: "100%", height: "100%", borderRadius: "50%" }} />
        </div>
      </div>
      <Reveal desde={0.7} style={{ position: "absolute", top: 1030, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 118, color: C.tinta, letterSpacing: -3, lineHeight: 1 }}>
          evidencia dura<span style={{ color: C.coral }}>.</span>
        </div>
        <div style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: 50, color: C.tinta, marginTop: 6 }}>con la Dra. Patricia Lamas</div>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 38, color: C.coral, marginTop: 16 }}>MAR 12 ENE · 9:00 A. M. · GRATIS</div>
      </Reveal>
      {antes ? (
        <Reveal desde={1.1} style={{ position: "absolute", top: 1330, left: 90, right: 90, textAlign: "center" }}>
          <div style={{ fontFamily: "Inter", fontSize: 40, color: C.tinta, lineHeight: 1.2 }}>{antes}</div>
        </Reveal>
      ) : null}
      <div style={{ position: "absolute", top: antes ? 1420 : 1330, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(boton * pulso), opacity: boton > 0.81 ? 1 : 0 }}>
        <div style={{ background: C.coral, color: C.papel, fontFamily: "Inter Tight", fontWeight: 700, fontSize: 58, padding: "34px 88px", borderRadius: 100, boxShadow: "0 12px 0 #C23229" }}>{cta}</div>
      </div>
      <Reveal desde={2.0} style={{ position: "absolute", top: antes ? 1620 : 1540, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 32, color: C.tinta }}>100 lugares · punto-y-aparte.com/webinar</div>
      </Reveal>
    </AbsoluteFill>
  );
};
