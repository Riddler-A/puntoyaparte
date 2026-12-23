import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";

export type Linea = { texto: string; ini: number; fin: number };

/** Reparte el tiempo de cada línea entre sus palabras según su longitud. */
export function palabrasConTiempo(lineas: Linea[]) {
  const out: { w: string; ini: number; fin: number; linea: number }[] = [];
  lineas.forEach((l, i) => {
    const ws = l.texto.split(/\s+/).filter(Boolean);
    const total = ws.reduce((a, w) => a + w.length + 2, 0);
    let t = l.ini;
    ws.forEach((w) => {
      const d = ((w.length + 2) / total) * (l.fin - l.ini - 0.15);
      out.push({ w, ini: t, fin: t + d, linea: i });
      t += d;
    });
  });
  return out;
}

/** Subtítulos de voz en off, palabra por palabra (estilo redes). */
export const Subtitulos: React.FC<{ lineas: Linea[]; y?: number; tema?: "oscuro" | "papel" }> = ({ lineas, y = 1290, tema = "oscuro" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const palabras = palabrasConTiempo(lineas);
  const actual = palabras.find((p) => t >= p.ini && t < p.fin + 0.05) ?? palabras.filter((p) => p.ini <= t).slice(-1)[0];
  if (!actual) return null;
  const linea = lineas[actual.linea];
  if (t > linea.fin + 0.2) return null;
  const delLinea = palabras.filter((p) => p.linea === actual.linea);
  // grupos de hasta 4 palabras
  const idx = delLinea.indexOf(actual);
  const gi = Math.floor(idx / 3);
  const grupo = delLinea.slice(gi * 3, gi * 3 + 3);
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: y,
        display: "flex",
        justifyContent: "center",
        flexWrap: tema === "papel" ? "nowrap" : "wrap",
        gap: "0 18px",
        fontFamily: "Inter Tight",
        fontWeight: 700,
        fontSize: tema === "papel" ? 62 : 72,
        lineHeight: 1.12,
        textAlign: "center",
        textShadow: tema === "oscuro" ? "0 4px 18px rgba(0,0,0,0.55)" : "none",
        ...(tema === "papel" ? { background: "rgba(250,246,240,0.94)", borderRadius: 28, padding: "16px 28px", width: "fit-content", margin: "0 auto", boxShadow: "0 8px 20px rgba(40,30,20,0.18)" } : {}),
      }}
    >
      {grupo.map((p, i) => {
        const activa = p === actual;
        return (
          <span
            key={i}
            style={{
              color: tema === "oscuro" ? (activa ? C.chispa : C.papel) : activa ? C.coral : C.tinta,
              scale: activa ? "1.08" : "1",
              display: "inline-block",
              opacity: t >= p.ini ? 1 : tema === "papel" ? 0.5 : 0.35,
            }}
          >
            {p.w}
          </span>
        );
      })}
    </div>
  );
};
