import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

const GRANO =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** Papel cuadriculado con luz de ventana que se desliza muy despacio y grano de papel. */
export const FondoPapel: React.FC<{ oscuro?: boolean }> = ({ oscuro = false }) => {
  const frame = useCurrentFrame();
  const d = frame * 0.5;
  const bandas = [-200, 130, 470, 820, 1170];
  return (
    <AbsoluteFill style={{ background: oscuro ? "#222020" : "#EAE4D8", overflow: "hidden" }}>
      {!oscuro && (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(28,26,26,0.075) 2px, transparent 2px), linear-gradient(90deg, rgba(28,26,26,0.075) 2px, transparent 2px)",
            backgroundSize: "64px 64px",
          }}
        />
      )}
      {!oscuro &&
        bandas.map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + d,
              top: -400,
              width: 170,
              height: 2800,
              rotate: "20deg",
              background: "rgba(255,255,255,0.28)",
              filter: "blur(26px)",
            }}
          />
        ))}
      {!oscuro &&
        [-30, 300, 640, 990].map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + d,
              top: -400,
              width: 60,
              height: 2800,
              rotate: "20deg",
              background: "rgba(60,50,40,0.03)",
              filter: "blur(16px)",
            }}
          />
        ))}
      <AbsoluteFill
        style={{ background: oscuro ? "transparent" : "linear-gradient(to bottom, transparent 58%, rgba(96,88,76,0.38) 100%)" }}
      />
      <AbsoluteFill style={{ backgroundImage: GRANO, opacity: 0.1, mixBlendMode: "multiply" }} />
    </AbsoluteFill>
  );
};
