import React from "react";
import { AbsoluteFill } from "remotion";
import { C } from "../marca";

export const FondoOscuro: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.tinta,
      backgroundImage:
        "radial-gradient(ellipse 900px 700px at 85% 100%, rgba(255,68,56,0.38), transparent 70%), radial-gradient(ellipse 700px 500px at 5% 0%, rgba(247,183,51,0.18), transparent 70%)",
    }}
  >
    {children}
  </AbsoluteFill>
);

export const MarcaAgua: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 90,
      top: 100,
      display: "flex",
      alignItems: "center",
      gap: 14,
      fontFamily: "Inter Tight",
      fontWeight: 700,
      fontSize: 38,
      color: C.papel,
    }}
  >
    <div style={{ width: 28, height: 28, borderRadius: 14, background: C.coral }} />
    punto y aparte
  </div>
);

export const Titulo: React.FC<{
  children: React.ReactNode;
  tam?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, tam = 92, color = C.papel, style }) => (
  <div
    style={{
      fontFamily: "Inter Tight",
      fontWeight: 700,
      fontSize: tam,
      lineHeight: 1.05,
      color,
      textAlign: "center",
      letterSpacing: -1,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Cita: React.FC<{
  children: React.ReactNode;
  tam?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, tam = 76, color = C.chispa, style }) => (
  <div
    style={{
      fontFamily: "Fraunces",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: tam,
      lineHeight: 1.1,
      color,
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Cuerpo: React.FC<{
  children: React.ReactNode;
  tam?: number;
  color?: string;
  peso?: number;
  style?: React.CSSProperties;
}> = ({ children, tam = 48, color = C.papel, peso = 400, style }) => (
  <div
    style={{
      fontFamily: "Inter",
      fontWeight: peso,
      fontSize: tam,
      lineHeight: 1.2,
      color,
      textAlign: "center",
      ...style,
    }}
  >
    {children}
  </div>
);
