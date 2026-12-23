import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../marca";
import { FondoPapel } from "../recortes/Papel";
import { Pieza } from "../recortes/Pieza";
import { Cartel, Kicker, Trazo } from "../recortes/Textos";
import { Grafica, TableroMargen, FlechaAbajo } from "../recortes/Ilustraciones";
import { Etiq, E, Pelicula, VozLinea, Z } from "../recortes/Pelicula";
import { V1_LINEAS } from "./V1";
import type { Linea } from "../componentes/Subtitulos";

type P = { voz?: VozLinea[] | null; musica?: string | null };
const T = 108;
const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };

/** Gráfica de cinco barras que crece; 2020 en coral. */
const GraficaAnim: React.FC<{ desde: number; top: number; ancho?: number; titulo?: string; picos?: number[] }> = ({ desde, top, ancho = 500, titulo, picos = [0.55, 0.62, 0.6, 0.95, 0.7] }) => {
  const t = useT();
  const crece = picos.map((v, i) => v * interpolate(t, [desde + i * 0.45, desde + 0.9 + i * 0.45], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.4, 0.64, 1) }));
  const op = interpolate(t, [desde - 0.2, desde + 0.2], [0, 1], E);
  return <div style={{ position: "absolute", left: (1080 - ancho) / 2, top, width: ancho, opacity: op }}><Grafica crece={crece} titulo={titulo} /></div>;
};

const Chip: React.FC<{ top: number; desde: number; children: React.ReactNode; fondo?: string }> = ({ top, desde, children, fondo = C.chispa }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: interpolate(t, [desde, desde + 0.4], [0, 1], E), translate: `0px ${(1 - interpolate(t, [desde, desde + 0.4], [0, 1], E)) * 20}px` }}>
      <span style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 40, color: C.tinta, background: fondo, padding: "6px 22px", borderRadius: 8 }}>{children}</span>
    </div>
  );
};

// ================================================================ V1 · el mito del margen
const V1Gancho: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.2} top={Z.kicker} tam={46}>pagar a tiempo, capacitar, cuidar…</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.5} lineas={["¿De verdad", "te cuesta", { t: "margen?", c: C.coral }]} />
    <Pieza x={210} y={880} tam={290} desde={1.6} rot={-6} sprite="factura" />
    <Pieza x={870} y={870} tam={290} desde={3.0} rot={5} sprite="libros" />
    <Pieza x={540} y={930} tam={270} desde={4.4} rot={-3} sprite="taza" />
    <Etiq x={210} y={1000} desde={1.9}>pago puntual</Etiq>
    <Etiq x={870} y={990} desde={3.3}>capacitación</Etiq>
    <Etiq x={540} y={1050} desde={4.7}>buen trato</Etiq>
  </AbsoluteFill>
);
const V1Viernes: React.FC = () => {
  const t = useT();
  const nivel = interpolate(t, [0, 6.5, 7.4, 9.0, 10.4, 11.4], [0.78, 0.78, 0.6, 0.45, 0.3, 0.3], E);
  const vuelve = interpolate(t, [11.4, 11.6], [0, 1], E);
  return (
    <AbsoluteFill>
      <FondoPapel />
      <Kicker desde={0.2} top={Z.kicker} tam={46}>viernes, 7:00 p. m.</Kicker>
      <Cartel top={Z.titulo} tam={T} desde={0.5} hasta={6.6} lineas={["la oficina", "vacía,", { t: "tú no.", c: C.coral }]} />
      <Pieza x={270} y={900} tam={330} desde={1.2} hasta={6.8} rot={-5} sprite="reloj" />
      <Pieza x={810} y={910} tam={330} desde={1.8} hasta={6.8} rot={6} sprite="calculadora" />
      <div style={{ position: "absolute", left: 90, top: 400, width: 900, opacity: interpolate(t, [6.6, 7.1], [0, 1], E) * interpolate(t, [11.1, 11.4], [1, 0], E) }}><TableroMargen nivel={nivel} /></div>
      <div style={{ position: "absolute", left: 790, top: 560, width: 180, opacity: interpolate(t, [7.2, 7.6], [0, 1], E) * (1 - vuelve) }}><FlechaAbajo /></div>
      <Cartel top={760} tam={56} desde={7.1} hasta={11.3} lineas={["+ pago puntual"]} />
      <Cartel top={835} tam={56} desde={8.6} hasta={11.3} lineas={["+ capacitación"]} />
      <Cartel top={910} tam={56} desde={10.0} hasta={11.3} lineas={["+ buen trato"]} />
      <Cartel top={420} tam={100} desde={11.4} hasta={12.6} lineas={["el número baja."]} />
      <Trazo x={120} y={490} ancho={830} desde={11.8} hasta={12.6} />
      <Cartel top={Z.titulo} tam={T} desde={12.8} lineas={["¿y si es", { t: "no hacerlo?", c: C.coral }]} />
      <Pieza x={540} y={880} tam={380} desde={13.4} rot={-4} sprite="bombilla" />
    </AbsoluteFill>
  );
};
const V1Datos: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>opiniones hay muchas</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["¿dónde están", { t: "los datos?", c: C.coral }]} />
    <GraficaAnim desde={1.0} top={620} ancho={500} titulo="ejemplo ilustrativo" />
    <Chip top={1040} desde={3.6}>incluido 2020, año de crisis</Chip>
  </AbsoluteFill>
);
export const V1R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V1_LINEAS} tarjetaDesde={30.5} total={36}
    escenas={[{ desde: 0, dur: 7.8, el: <V1Gancho /> }, { desde: 7, dur: 15.8, el: <V1Viernes /> }, { desde: 22, dur: 9, el: <V1Datos /> }]} />
);

// ================================================================ V2 · dos empresas
export const V2_LINEAS: Linea[] = [
  { ini: 0.4, fin: 6.0, texto: "Dos empresas. La misma crisis. ¿Cuál resistió mejor?" },
  { ini: 7.6, fin: 13.4, texto: "Opinar es fácil. Lo difícil es medirlo." },
  { ini: 18.6, fin: 23.6, texto: "Cinco años de datos, de 2017 a 2021, con 2020 en medio." },
  { ini: 24.0, fin: 28.6, texto: "Te los muestra la doctora Patricia Lamas el 12 de enero." },
];
const V2A: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>ejemplo ilustrativo</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} hasta={3.9} lineas={["dos empresas.", { t: "la misma crisis.", c: C.coral }]} />
    <Cartel top={Z.titulo} tam={T} desde={4.1} lineas={["¿cuál resistió", { t: "mejor?", c: C.coral }]} />
    <Pieza x={290} y={880} tam={400} desde={1.4} rot={-4} sprite="edificioA" />
    <Pieza x={790} y={880} tam={400} desde={2.2} rot={4} sprite="edificioB" />
    <Etiq x={290} y={1030} desde={1.8}>Empresa A</Etiq>
    <Etiq x={790} y={1030} desde={2.6}>Empresa B</Etiq>
  </AbsoluteFill>
);
const V2B: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>opinar es fácil</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["medirlo", { t: "es lo difícil.", c: C.coral }]} />
    <Pieza x={540} y={860} tam={400} desde={1.2} rot={-6} sprite="lupa" />
  </AbsoluteFill>
);
const V2C: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>los números, no las opiniones</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["cinco años", { t: "de datos.", c: C.coral }]} />
    <GraficaAnim desde={1.0} top={620} ancho={500} titulo="ejemplo ilustrativo" />
    <Chip top={1040} desde={3.4}>2020 · crisis de COVID</Chip>
  </AbsoluteFill>
);
export const V2R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V2_LINEAS} tarjetaDesde={29} total={34} cta="Aparta tu lugar"
    escenas={[{ desde: 0, dur: 8.2, el: <V2A /> }, { desde: 7.4, dur: 11.6, el: <V2B /> }, { desde: 18.4, dur: 10.8, el: <V2C /> }]} />
);

// ================================================================ V3 · se recorta lo social
export const V3_LINEAS: Linea[] = [
  { ini: 0.4, fin: 5.4, texto: "Lunes, ocho de la mañana. Las ventas cayeron." },
  { ini: 7.0, fin: 12.0, texto: "Y lo primero que se recorta es lo social." },
  { ini: 12.6, fin: 17.2, texto: "La capacitación. El buen trato. Lo que cuida a tu gente." },
  { ini: 18.6, fin: 23.6, texto: "¿Y si fuera lo último que debes tocar?" },
  { ini: 24.2, fin: 28.6, texto: "Mira los datos de 2017 a 2021 el 12 de enero." },
];
const V3A: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>lunes · 8:00 a. m.</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["las ventas", { t: "cayeron.", c: C.coral }]} />
    <Pieza x={540} y={880} tam={400} desde={1.4} rot={-3} sprite="flecha" />
  </AbsoluteFill>
);
const V3B: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>y lo primero que se recorta…</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["lo «social»", { t: "sale primero.", c: C.coral }]} />
    <Pieza x={300} y={890} tam={340} desde={1.0} hasta={8.0} rot={-4} sprite="hoja" />
    <Pieza x={790} y={890} tam={340} desde={3.4} rot={6} sprite="tijeras" />
    <Etiq x={300} y={1040} desde={1.4}>capacitación</Etiq>
    <Etiq x={790} y={1040} desde={3.8}>presupuesto</Etiq>
  </AbsoluteFill>
);
const V3C: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>piénsalo</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["¿y si es lo", { t: "último que", c: C.coral }, { t: "debes tocar?", c: C.coral }]} />
    <Pieza x={540} y={900} tam={330} desde={2.0} rot={-4} sprite="bombilla" />
  </AbsoluteFill>
);
export const V3R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V3_LINEAS} tarjetaDesde={29} total={34} extra="Mándaselo a tu socio"
    escenas={[{ desde: 0, dur: 7.8, el: <V3A /> }, { desde: 7, dur: 11.2, el: <V3B /> }, { desde: 18, dur: 11.2, el: <V3C /> }]} />
);

// ================================================================ V4 · chat y datos
export const V4_LINEAS: Linea[] = [
  { ini: 0.4, fin: 5.0, texto: "Opiniones hay muchas." },
  { ini: 8.6, fin: 13.2, texto: "Ok, pero ¿dónde están los datos?" },
  { ini: 15.0, fin: 20.6, texto: "Cinco años de datos, de 2017 a 2021, incluido 2020." },
  { ini: 21.4, fin: 28.2, texto: "Los presenta la doctora Patricia Lamas el 12 de enero." },
];
const Burbuja: React.FC<{ nombre?: string; texto: string; desde: number; yo?: boolean }> = ({ nombre, texto, desde, yo }) => {
  const t = useT();
  const p = interpolate(t, [desde, desde + 0.35], [0, 1], { ...E, easing: Easing.bezier(0.34, 1.4, 0.64, 1) });
  return (
    <div style={{ display: "flex", justifyContent: yo ? "flex-end" : "flex-start", marginBottom: 18, opacity: p, scale: String(0.9 + 0.1 * p), transformOrigin: yo ? "right" : "left" }}>
      <div style={{ maxWidth: 640, background: yo ? "#D9FDD3" : "#fff", borderRadius: 22, padding: "14px 22px", boxShadow: "0 2px 0 rgba(0,0,0,0.12)" }}>
        {nombre && <div style={{ fontFamily: "Inter", fontWeight: 600, fontSize: 26, color: nombre === "Rafa" ? "#C2410C" : "#0E7490", marginBottom: 2 }}>{nombre}</div>}
        <div style={{ fontFamily: "Inter", fontSize: 38, color: "#1C1A1A", lineHeight: 1.2 }}>{texto}</div>
      </div>
    </div>
  );
};
const V4A: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>chat de ejemplo · ilustrativo</Kicker>
    <div style={{ position: "absolute", left: 80, right: 80, top: 345, height: 720, background: "#EFE7DD", borderRadius: 34, overflow: "hidden", boxShadow: "0 10px 0 rgba(40,30,20,0.15)" }}>
      <div style={{ background: "#0F766E", padding: "20px 30px" }}>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 700, fontSize: 40, color: "#fff" }}>Empresarios GDL</div>
        <div style={{ fontFamily: "Inter", fontSize: 26, color: "#CDEFEA" }}>Rafa, Lety, Beto, tú</div>
      </div>
      <div style={{ padding: "26px 26px 0" }}>
        <Burbuja nombre="Rafa" desde={0.8} texto="Ser socialmente responsable sale caro." />
        <Burbuja nombre="Lety" desde={2.8} texto="A mí me funcionó al revés." />
        <Burbuja nombre="Beto" desde={4.8} texto="Opiniones hay muchas." />
        <Burbuja yo desde={7.0} texto="¿Y dónde están los datos?" />
      </div>
    </div>
  </AbsoluteFill>
);
const V4B: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>responde con datos</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["cinco años", { t: "de datos.", c: C.coral }]} />
    <GraficaAnim desde={1.0} top={620} ancho={500} titulo="ejemplo ilustrativo" />
    <Chip top={1040} desde={3.6}>incluido 2020, año de crisis</Chip>
  </AbsoluteFill>
);
export const V4R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V4_LINEAS} tarjetaDesde={29} total={34}
    escenas={[{ desde: 0, dur: 14.6, el: <V4A /> }, { desde: 14, dur: 15.2, el: <V4B /> }]} />
);

// ================================================================ V5 · crecer y dejar huella
export const V5_LINEAS: Linea[] = [
  { ini: 0.4, fin: 5.6, texto: "Quieres crecer… y dejar huella." },
  { ini: 7.0, fin: 12.0, texto: "¿Tienes que elegir entre rentabilidad y gente?" },
  { ini: 12.6, fin: 17.6, texto: "No tienes que elegir. Lo vamos a ver con datos." },
  { ini: 18.6, fin: 24.0, texto: "Cinco años de datos, de 2017 a 2021, con la doctora Patricia Lamas." },
  { ini: 24.6, fin: 28.6, texto: "Entra a la fila. Es gratis." },
];
const V5A: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>tu empresa puede</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["crecer y", { t: "dejar huella.", c: C.coral }]} />
    <Pieza x={540} y={880} tam={420} desde={1.4} rot={-3} sprite="planta" />
  </AbsoluteFill>
);
const V5B: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>¿hay que escoger?</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} hasta={5.4} lineas={["¿rentabilidad", { t: "o gente?", c: C.coral }]} />
    <Cartel top={Z.titulo} tam={T} desde={5.6} lineas={["no tienes", { t: "que elegir.", c: C.coral }]} />
    <Pieza x={290} y={880} tam={360} desde={1.2} rot={-5} sprite="calculadora" />
    <Pieza x={790} y={880} tam={360} desde={2.0} rot={5} sprite="edificioA" />
    <Etiq x={290} y={1030} desde={1.6}>rentabilidad</Etiq>
    <Etiq x={790} y={1030} desde={2.4}>gente</Etiq>
  </AbsoluteFill>
);
const V5C: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Kicker desde={0.1} top={Z.kicker} tam={46}>lo vamos a ver con datos</Kicker>
    <Cartel top={Z.titulo} tam={T} desde={0.4} lineas={["cinco años", { t: "de datos.", c: C.coral }]} />
    <GraficaAnim desde={1.0} top={620} ancho={500} titulo="ejemplo ilustrativo" />
    <Chip top={1040} desde={3.6}>2017 a 2021</Chip>
  </AbsoluteFill>
);
export const V5R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V5_LINEAS} tarjetaDesde={29} total={34}
    escenas={[{ desde: 0, dur: 7.8, el: <V5A /> }, { desde: 7, dur: 12, el: <V5B /> }, { desde: 18, dur: 11.2, el: <V5C /> }]} />
);

// ================================================================ V6 · última hora
export const V6_LINEAS: Linea[] = [
  { ini: 0.4, fin: 5.6, texto: "Última hora: cinco años de datos." },
  { ini: 6.2, fin: 11.6, texto: "Incluyen 2020, el año de la crisis de COVID." },
  { ini: 12.2, fin: 17.8, texto: "Empresas con capitalismo consciente frente a modelos tradicionales." },
  { ini: 18.6, fin: 25.0, texto: "La doctora Patricia Lamas presenta los números el 12 de enero." },
  { ini: 25.6, fin: 28.6, texto: "Aparta tu lugar. Es gratis." },
];
const Banner: React.FC = () => {
  const t = useT();
  const p = interpolate(t, [0.1, 0.6], [0, 1], { ...E, easing: Easing.bezier(0.22, 1, 0.36, 1) });
  return (
    <div style={{ position: "absolute", left: 65, top: Z.kicker, translate: `${(1 - p) * -1100}px 0px`, display: "flex", alignItems: "center", gap: 0 }}>
      <div style={{ background: C.coral, color: "#fff", fontFamily: "Inter Tight", fontWeight: 700, fontSize: 54, padding: "10px 30px", letterSpacing: 2 }}>ÚLTIMA HORA</div>
      <div style={{ background: C.tinta, color: C.papel, fontFamily: "Inter", fontWeight: 600, fontSize: 30, padding: "22px 24px" }}>anuncio de punto y aparte</div>
    </div>
  );
};
const V6A: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Banner />
    <Cartel top={410} tam={T} desde={0.8} lineas={["cinco años", { t: "de datos.", c: C.coral }]} />
    <Pieza x={540} y={880} tam={400} desde={2.0} rot={-4} sprite="periodico" />
  </AbsoluteFill>
);
const V6B: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Banner />
    <Cartel top={410} tam={T} desde={0.4} lineas={["incluye 2020,", { t: "año de crisis.", c: C.coral }]} />
    <GraficaAnim desde={1.0} top={690} ancho={440} titulo="ejemplo ilustrativo" />
  </AbsoluteFill>
);
const V6C: React.FC = () => (
  <AbsoluteFill>
    <FondoPapel />
    <Banner />
    <Cartel top={410} tam={T} desde={0.4} lineas={["consciente", { t: "contra tradicional.", c: C.coral }]} />
    <Pieza x={290} y={890} tam={360} desde={1.4} rot={-4} sprite="edificioA" />
    <Pieza x={790} y={890} tam={360} desde={2.2} rot={4} sprite="edificioB" />
    <Etiq x={290} y={1040} desde={1.8}>consciente</Etiq>
    <Etiq x={790} y={1040} desde={2.6}>tradicional</Etiq>
  </AbsoluteFill>
);
export const V6R: React.FC<P> = (p) => (
  <Pelicula {...p} lineas={V6_LINEAS} tarjetaDesde={29} total={34} cta="Aparta tu lugar"
    escenas={[{ desde: 0, dur: 6.6, el: <V6A /> }, { desde: 6, dur: 6.6, el: <V6B /> }, { desde: 12, dur: 17.2, el: <V6C /> }]} />
);
