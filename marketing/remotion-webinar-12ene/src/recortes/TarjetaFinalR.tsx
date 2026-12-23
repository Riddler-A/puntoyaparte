import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";
import { Reveal } from "../componentes/Reveal";
import { FondoPapel } from "./Papel";

/** Cierre en collage dentro de la zona segura de Meta (y 270–1250). Foto real y fija de la Dra. Lamas. */
export const TarjetaFinalR: React.FC<{ cta?: string; extra?: string }> = ({ cta = "Entra a la fila", extra }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const pop = interpolate(t, [0.2, 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const pop2 = interpolate(t, [0.4, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const boton = interpolate(t, [1.4, 1.9], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const pulso = t > 2.0 ? 1 + 0.035 * Math.sin((t - 2.0) * 5) : 1;
  return (
    <AbsoluteFill>
      <FondoPapel />
      <Reveal desde={0.05} style={{ position: "absolute", top: 285, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Img src={staticFile("img/logo.png")} style={{ width: 380 }} />
      </Reveal>
      <div style={{ position: "absolute", left: 540 - 215, top: 450, width: 430, height: 430 }}>
        <div style={{ position: "absolute", inset: 6, borderRadius: "50%", background: C.coral, scale: String(pop) }} />
        <div style={{ position: "absolute", inset: 52, borderRadius: "50%", scale: String(pop2), rotate: `${(1 - pop2) * -10 - 3}deg`, background: "#fff", padding: 8, boxSizing: "border-box", boxShadow: "0 14px 16px rgba(40,30,20,0.3)" }}>
          <Img src={staticFile("img/patricia.png")} style={{ width: "100%", height: "100%", borderRadius: "50%" }} />
        </div>
      </div>
      <Reveal desde={0.7} style={{ position: "absolute", top: 885, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 96, color: C.tinta, letterSpacing: -3, lineHeight: 1.1 }}>evidencia dura<span style={{ color: C.coral }}>.</span></div>
        <div style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: 44, color: C.tinta }}>con la Dra. Patricia Lamas</div>
        <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 34, color: C.coral, marginTop: 8 }}>MAR 12 ENE · 9:00 A. M. · GRATIS · 100 LUGARES</div>
      </Reveal>
      <div style={{ position: "absolute", top: 1100, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(boton * pulso), opacity: boton > 0.81 ? 1 : 0 }}>
        <div style={{ background: C.coral, color: C.papel, fontFamily: "Inter Tight", fontWeight: 700, fontSize: 54, padding: "26px 80px", borderRadius: 100, boxShadow: "0 10px 0 #C23229" }}>{cta}</div>
      </div>
      {extra ? (
        <Reveal desde={2.2} style={{ position: "absolute", top: 1225, left: 0, right: 0, textAlign: "center" }}>
          <div style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: 36, color: C.tinta }}>{extra}</div>
        </Reveal>
      ) : null}
    </AbsoluteFill>
  );
};
