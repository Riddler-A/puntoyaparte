import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";

/** Papel cuadriculado: el fondo ya viene horneado en PNG (sin filtros en vivo) y la luz de ventana se desliza. */
export const FondoPapel: React.FC<{ oscuro?: boolean }> = ({ oscuro = false }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#EAE4D8", overflow: "hidden" }}>
      <Img src={staticFile("img/fondo.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {!oscuro && <Img src={staticFile("img/bandas.png")} style={{ position: "absolute", left: -300 + frame * 0.25, top: 0, width: 1700, height: 1920 }} />}
    </AbsoluteFill>
  );
};
