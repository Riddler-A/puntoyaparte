import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { C, FPS } from "../marca";
import { Fuentes } from "../componentes/Fuentes";
import { Subtitulos } from "../componentes/Subtitulos";
import { FondoPapel } from "../recortes/Papel";
import { Rasgado } from "../recortes/Rasgado";
import { Pieza } from "../recortes/Pieza";
import { Cartel, Kicker, Trazo } from "../recortes/Textos";
import { TarjetaFinalR } from "../recortes/TarjetaFinalR";
import { Bombilla, Calculadora, Factura, FlechaAbajo, Grafica, Libros, Palomita, Reloj, TableroMargen, Taza } from "../recortes/Ilustraciones";
import { V1_LINEAS } from "./V1";
import type { VozLinea } from "./V1";

const s = (x: number) => Math.round(x * FPS);
const E = { easing: Easing.bezier(0.45, 0, 0.2, 1), extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Etiq: React.FC<{ x: number; y: number; desde: number; children: React.ReactNode }> = ({ x, y, desde, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame / fps, [desde, desde + 0.4], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  return (
    <div style={{ position: "absolute", left: x - 260, width: 520, top: y, textAlign: "center", opacity: p, scale: String(p) }}>
      <span style={{ display: "inline-block", background: C.tinta, color: C.papel, fontFamily: "Inter Tight", fontWeight: 700, fontSize: 40, padding: "10px 26px", borderRadius: 10, rotate: "-2deg" }}>
        {children}
      </span>
    </div>
  );
};

const Gancho: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.2} top={150} tam={52}>pagar a tiempo, capacitar, cuidar…</Kicker>
    <Cartel top={230} tam={150} desde={0.5} lineas={["¿De verdad", "te cuesta", { t: "margen?", c: C.coral }]} />
    <Pieza x={250} y={880} tam={380} desde={1.6} rot={-6}><Factura /></Pieza>
    <Pieza x={830} y={860} tam={380} desde={3.0} rot={5}><Libros /></Pieza>
    <Pieza x={540} y={1130} tam={340} desde={4.4} rot={-3}><Taza /></Pieza>
    <Etiq x={250} y={1060} desde={1.9}>pago puntual</Etiq>
    <Etiq x={830} y={1040} desde={3.3}>capacitación</Etiq>
    <Etiq x={540} y={1310} desde={4.7}>buen trato</Etiq>
  </AbsoluteFill>
);

const Viernes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // el margen baja con cada "+ algo social"
  const nivel = interpolate(t, [0, 6.5, 7.4, 9.0, 10.4, 11.4], [0.78, 0.78, 0.6, 0.45, 0.3, 0.3], E);
  const vuelve = interpolate(t, [11.4, 11.6], [0, 1], E); // cambio de giro
  return (
    <AbsoluteFill>
      <FondoPapel />
        <Kicker desde={0.2} top={150} tam={54}>viernes, 7:00 p. m.</Kicker>
      <Cartel top={230} tam={130} desde={0.5} hasta={6.6} lineas={["la oficina", "vacía,", { t: "tú no.", c: C.coral }]} />
      <Pieza x={260} y={960} tam={400} desde={1.2} hasta={6.8} rot={-5}><Reloj /></Pieza>
      <Pieza x={820} y={970} tam={400} desde={1.8} hasta={6.8} rot={6}><Calculadora /></Pieza>

      {/* cuando suma lo social, el margen baja */}
      <div style={{ position: "absolute", left: 90, top: 470, width: 900, opacity: interpolate(t, [6.6, 7.1], [0, 1], E) * interpolate(t, [11.1, 11.4], [1, 0], E) }}>
        <TableroMargen nivel={nivel} />
      </div>
      <div style={{ position: "absolute", left: 790, top: 700, width: 200, opacity: interpolate(t, [7.2, 7.6], [0, 1], E) * (1 - vuelve) }}>
        <FlechaAbajo />
      </div>
      <Cartel top={880} tam={64} desde={7.1} hasta={11.3} lineas={[{ t: "+ pago puntual", c: C.tinta }]} />
      <Cartel top={970} tam={64} desde={8.6} hasta={11.3} lineas={[{ t: "+ capacitación", c: C.tinta }]} />
      <Cartel top={1060} tam={64} desde={10.0} hasta={11.3} lineas={[{ t: "+ buen trato", c: C.tinta }]} />
      <Cartel top={420} tam={110} desde={11.4} hasta={12.6} lineas={[{ t: "el número baja.", c: C.tinta }]} />
      <Trazo x={120} y={495} ancho={830} desde={11.8} hasta={12.6} />
      <Cartel top={420} tam={130} desde={12.8} lineas={["¿y si es", { t: "no hacerlo?", c: C.coral }]} />
      <Pieza x={540} y={1050} tam={420} desde={13.4} rot={-4}><Bombilla luz={1} /></Pieza>
    </AbsoluteFill>
  );
};

const Datos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const crece = [0.55, 0.62, 0.6, 0.95, 0.7].map((v, i) => v * interpolate(t, [1.0 + i * 0.5, 1.9 + i * 0.5], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.4, 0.64, 1) }));
  return (
    <AbsoluteFill>
      <FondoPapel />
        <Kicker desde={0.1} top={150} tam={54}>opiniones hay muchas</Kicker>
      <Cartel top={230} tam={150} desde={0.4} lineas={["¿dónde", { t: "están", c: C.coral }, "los datos?"]} />
      <div style={{ position: "absolute", left: 220, top: 720, width: 640 }}>
        <Grafica crece={crece} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, textAlign: "center", opacity: interpolate(t, [3.6, 4.1], [0, 1], E) }}>
        <span style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 52, color: C.tinta, background: C.chispa, padding: "6px 24px", borderRadius: 8 }}>
          incluido 2020, año de crisis
        </span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", opacity: interpolate(t, [5.0, 5.5], [0, 1], E) }}>
        <span style={{ fontFamily: "Fraunces", fontStyle: "italic", fontSize: 44, color: "#3A3636" }}>ejemplo ilustrativo</span>
      </div>
    </AbsoluteFill>
  );
};

export const V1R: React.FC<{ voz?: VozLinea[] | null; musica?: string | null }> = ({ voz = null, musica = null }) => {
  const lineas = V1_LINEAS.map((l, i) => (voz?.[i] ? { ...l, fin: l.ini + voz[i].dur } : l));
  return (
    <Fuentes>
      <AbsoluteFill style={{ background: C.papel }}>
        <Sequence from={0} durationInFrames={s(7.8)}>
          <Gancho />
        </Sequence>
        <Sequence from={s(7)} durationInFrames={s(15.8)}>
          <Rasgado><Viernes /></Rasgado>
        </Sequence>
        <Sequence from={s(22)} durationInFrames={s(9)}>
          <Rasgado><Datos /></Rasgado>
        </Sequence>
        <Sequence from={s(30.5)} durationInFrames={s(5.5)}>
          <Rasgado><TarjetaFinalR /></Rasgado>
        </Sequence>
        <Sequence from={0} durationInFrames={s(30.5)}>
          <Subtitulos lineas={lineas} y={1500} tema="papel" />
        </Sequence>
        {voz ? voz.map((v, i) => (
          <Sequence key={v.archivo} from={s(V1_LINEAS[i].ini)} durationInFrames={s(v.dur) + 2}>
            <Audio src={staticFile(v.archivo)} />
          </Sequence>
        )) : null}
        {musica ? <Audio src={staticFile(musica)} volume={0.22} loop /> : null}
      </AbsoluteFill>
    </Fuentes>
  );
};
