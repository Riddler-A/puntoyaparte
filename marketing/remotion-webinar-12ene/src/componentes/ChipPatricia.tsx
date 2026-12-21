import React from "react";
import { Img, staticFile } from "remotion";
import { C } from "../marca";
import { Reveal } from "./Reveal";

/** La foto real de la Dra. Lamas, fija, en todos los videos. No se anima con IA. */
export const ChipPatricia: React.FC<{ desde?: number; hasta?: number; arriba?: number }> = ({
  desde = 1,
  hasta,
  arriba = 190,
}) => (
  <Reveal desde={desde} hasta={hasta} dy={-30} style={{ position: "absolute", right: 70, top: arriba }}>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        background: "rgba(250,246,240,0.96)",
        borderRadius: 100,
        padding: "12px 34px 12px 12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ width: 104, height: 104, borderRadius: 52, background: C.coral, padding: 5, boxSizing: "border-box" }}>
        <Img src={staticFile("img/patricia.png")} style={{ width: "100%", height: "100%", borderRadius: "50%" }} />
      </div>
      <div style={{ fontFamily: "Inter", lineHeight: 1.15 }}>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 36, color: C.tinta }}>Dra. Patricia Lamas</div>
        <div style={{ fontWeight: 600, fontSize: 26, color: C.coral }}>Webinar gratis · 12 ene</div>
      </div>
    </div>
  </Reveal>
);
