import React from "react";
import { AbsoluteFill } from "remotion";
import { Bombilla, Calculadora, Factura, Libros, Reloj, Taza } from "./Ilustraciones";
import { FlechaAbajo } from "./Ilustraciones";
import { Edificio, Hoja, Huella, Lupa, Periodico, Planta, Tijeras } from "./Ilustraciones2";

const CONTORNO =
  "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(4px 4px 0 #fff) drop-shadow(-4px -4px 0 #fff) drop-shadow(4px -4px 0 #fff) drop-shadow(-4px 4px 0 #fff) drop-shadow(0 16px 16px rgba(40,30,20,0.28))";
const MAPA: Record<string, React.FC> = { factura: Factura, libros: Libros, taza: Taza, reloj: Reloj, calculadora: Calculadora, bombilla: () => <Bombilla luz={1} />, edificioA: () => <Edificio coral />, edificioB: () => <Edificio />, tijeras: Tijeras, hoja: () => <Hoja />, lupa: Lupa, periodico: Periodico, planta: Planta, flecha: FlechaAbajo, huella: Huella };

/** Se renderiza UNA vez por pieza a PNG transparente (800x800, arte en el 80% central). */
export const Sprite: React.FC<{ quien: string }> = ({ quien }) => {
  const Pieza = MAPA[quien];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 80, top: 80, width: 640, height: 640, filter: CONTORNO }}>
        <Pieza />
      </div>
    </AbsoluteFill>
  );
};
