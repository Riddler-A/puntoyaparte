import React from "react";
import { C } from "../marca";

// Piezas en escala de grises que imitan recortes fotográficos. Todo es vector: se dibuja en código.
const Svg: React.FC<{ children: React.ReactNode; vb?: string }> = ({ children, vb = "0 0 400 400" }) => (
  <svg viewBox={vb} width="100%" height="100%" style={{ overflow: "visible" }}>
    {children}
  </svg>
);

const Grad: React.FC<{ id: string; a: string; b: string; v?: boolean }> = ({ id, a, b, v = true }) => (
  <linearGradient id={id} x1="0" y1="0" x2={v ? 0 : 1} y2={v ? 1 : 0}>
    <stop offset="0" stopColor={a} />
    <stop offset="1" stopColor={b} />
  </linearGradient>
);

export const Factura: React.FC = () => (
  <Svg>
    <defs>
      <Grad id="fa" a="#FBFBFB" b="#D5D5D5" />
    </defs>
    <path d="M90 30 H310 V350 L290 335 L270 350 L250 335 L230 350 L210 335 L190 350 L170 335 L150 350 L130 335 L110 350 L90 335 Z" fill="url(#fa)" stroke="#B9B9B9" strokeWidth="3" />
    <rect x="125" y="62" width="150" height="22" rx="4" fill="#8E8E8E" />
    {[110, 140, 170, 200, 230].map((y) => (
      <g key={y}>
        <rect x="125" y={y} width="95" height="10" rx="3" fill="#BDBDBD" />
        <rect x="235" y={y} width="42" height="10" rx="3" fill="#A5A5A5" />
      </g>
    ))}
    <rect x="125" y="262" width="150" height="3" fill="#9B9B9B" />
    <rect x="195" y="280" width="82" height="22" rx="4" fill="#6F6F6F" />
    <circle cx="150" cy="292" r="22" fill="none" stroke={C.coral} strokeWidth="6" />
    <path d="M139 292 L148 301 L163 283" fill="none" stroke={C.coral} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const Libros: React.FC = () => (
  <Svg>
    <defs>
      <Grad id="lb1" a="#8A8A8A" b="#4A4A4A" />
      <Grad id="lb2" a="#E4E4E4" b="#B2B2B2" />
      <Grad id="lb3" a="#6D6D6D" b="#383838" />
    </defs>
    <g transform="rotate(-4 200 280)">
      <rect x="50" y="260" width="300" height="66" rx="6" fill="url(#lb3)" />
      <rect x="62" y="272" width="276" height="42" rx="3" fill="url(#lb2)" opacity="0.9" />
      <rect x="70" y="268" width="10" height="50" fill="#2D2D2D" />
    </g>
    <g transform="rotate(3 200 200)">
      <rect x="70" y="190" width="270" height="70" rx="6" fill="url(#lb1)" />
      <rect x="86" y="204" width="236" height="42" rx="3" fill="url(#lb2)" opacity="0.92" />
      <rect x="78" y="196" width="10" height="58" fill="#303030" />
    </g>
    <g transform="rotate(-2 200 130)">
      <rect x="85" y="115" width="240" height="68" rx="6" fill="url(#lb3)" />
      <rect x="100" y="128" width="208" height="42" rx="3" fill="url(#lb2)" opacity="0.92" />
      <rect x="93" y="121" width="9" height="56" fill="#2A2A2A" />
      <rect x="150" y="146" width="100" height="6" rx="3" fill="#9A9A9A" />
    </g>
  </Svg>
);

export const Taza: React.FC = () => (
  <Svg>
    <defs>
      <Grad id="tz" a="#F4F4F4" b="#BEBEBE" v={false} />
      <radialGradient id="cf" cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#6E6E6E" />
        <stop offset="1" stopColor="#2F2F2F" />
      </radialGradient>
    </defs>
    <ellipse cx="190" cy="330" rx="150" ry="30" fill="#D9D9D9" stroke="#B2B2B2" strokeWidth="3" />
    <path d="M300 160 C380 150 385 260 290 262" fill="none" stroke="#CFCFCF" strokeWidth="26" strokeLinecap="round" />
    <path d="M300 160 C380 150 385 260 290 262" fill="none" stroke="#F2F2F2" strokeWidth="11" strokeLinecap="round" />
    <path d="M70 130 H310 V230 C310 300 260 325 190 325 C120 325 70 300 70 230 Z" fill="url(#tz)" stroke="#B5B5B5" strokeWidth="3" />
    <ellipse cx="190" cy="130" rx="120" ry="28" fill="#EDEDED" stroke="#B5B5B5" strokeWidth="3" />
    <ellipse cx="190" cy="132" rx="104" ry="21" fill="url(#cf)" />
    {[150, 195, 240].map((x, i) => (
      <path key={x} d={`M${x} ${95 - i * 6} C${x - 22} ${60 - i * 6} ${x + 22} ${40 - i * 6} ${x} ${5 - i * 6}`} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="9" strokeLinecap="round" />
    ))}
    <circle cx="190" cy="235" r="34" fill="none" stroke={C.coral} strokeWidth="0" />
    <path d="M190 262 C150 235 150 205 172 205 C182 205 188 211 190 217 C192 211 198 205 208 205 C230 205 230 235 190 262 Z" fill={C.coral} />
  </Svg>
);

export const Reloj: React.FC<{ hora?: number; minuto?: number }> = ({ hora = 7, minuto = 0 }) => {
  const ah = ((hora % 12) + minuto / 60) * 30;
  const am = minuto * 6;
  return (
    <Svg>
      <defs>
        <Grad id="rl1" a="#E8E8E8" b="#9D9D9D" />
        <radialGradient id="rl2" cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#DADADA" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="205" r="170" fill="url(#rl1)" stroke="#8C8C8C" strokeWidth="4" />
      <circle cx="200" cy="205" r="142" fill="url(#rl2)" stroke="#B5B5B5" strokeWidth="3" />
      {Array.from({ length: 12 }).map((_, i) => (
        <rect key={i} x="196" y="75" width={i % 3 === 0 ? 9 : 5} height={i % 3 === 0 ? 30 : 18} rx="2" fill="#3F3F3F" transform={`rotate(${i * 30} 200 205)`} />
      ))}
      <rect x="194" y="120" width="12" height="94" rx="6" fill="#2F2F2F" transform={`rotate(${ah} 200 205)`} />
      <rect x="196" y="95" width="8" height="120" rx="4" fill="#4A4A4A" transform={`rotate(${am} 200 205)`} />
      <circle cx="200" cy="205" r="13" fill={C.coral} />
      <circle cx="105" cy="60" r="26" fill="#9A9A9A" stroke="#777" strokeWidth="3" />
      <circle cx="295" cy="60" r="26" fill="#9A9A9A" stroke="#777" strokeWidth="3" />
    </Svg>
  );
};

export const Calculadora: React.FC = () => (
  <Svg>
    <defs>
      <Grad id="cl1" a="#8B8B8B" b="#3A3A3A" />
      <Grad id="cl2" a="#F1F1F1" b="#BDBDBD" />
    </defs>
    <g transform="rotate(-6 200 200)">
      <rect x="85" y="20" width="230" height="360" rx="26" fill="url(#cl1)" stroke="#2C2C2C" strokeWidth="4" />
      <rect x="105" y="42" width="190" height="72" rx="10" fill="#CFE0C8" stroke="#2C2C2C" strokeWidth="3" />
      <rect x="248" y="60" width="32" height="10" rx="3" fill="#59705A" />
      <rect x="132" y="82" width="148" height="12" rx="3" fill="#59705A" opacity="0.75" />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = 108 + (i % 4) * 47;
        const y = 136 + Math.floor(i / 4) * 56;
        const acento = i === 15;
        return <rect key={i} x={x} y={y} width="38" height="44" rx="9" fill={acento ? C.coral : "url(#cl2)"} stroke="#5B5B5B" strokeWidth="2" />;
      })}
    </g>
  </Svg>
);

export const Bombilla: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <Svg>
    <defs>
      <radialGradient id="bb" cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.6" stopColor="#EAEAEA" />
        <stop offset="1" stopColor="#B7B7B7" />
      </radialGradient>
      <Grad id="bs" a="#C9C9C9" b="#7C7C7C" v={false} />
    </defs>
    <circle cx="200" cy="150" r={115 + luz * 40} fill="#FFE08A" opacity={0.28 * luz} />
    <path d="M200 25 C290 25 325 100 300 170 C288 205 262 222 262 255 H138 C138 222 112 205 100 170 C75 100 110 25 200 25 Z" fill="url(#bb)" stroke="#A8A8A8" strokeWidth="4" />
    <path d="M165 255 V190 M235 255 V190 M165 190 C175 160 190 205 200 175 C210 205 225 160 235 190" fill="none" stroke={luz > 0.5 ? "#F7B733" : "#8A8A8A"} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="138" y="255" width="124" height="86" rx="10" fill="url(#bs)" stroke="#6D6D6D" strokeWidth="3" />
    {[275, 295, 315].map((y) => (
      <path key={y} d={`M142 ${y} H258`} stroke="#6D6D6D" strokeWidth="4" />
    ))}
    <path d="M165 341 H235 C235 365 218 378 200 378 C182 378 165 365 165 341 Z" fill="#4F4F4F" />
  </Svg>
);

/** Tarjeta de papel con una barra de MARGEN que baja o sube. nivel 0..1 */
export const TableroMargen: React.FC<{ nivel: number }> = ({ nivel }) => {
  const rojo = Math.min(Math.max((1 - nivel) / 0.7, 0), 1);
  const mezcla = (a: number, b: number) => Math.round(a + (b - a) * rojo);
  const color = `rgb(${mezcla(247, 255)},${mezcla(183, 68)},${mezcla(51, 56)})`;
  return (
    <Svg vb="0 0 520 300">
      <rect x="10" y="10" width="500" height="280" rx="22" fill="#FBF9F4" stroke="#C9C4B8" strokeWidth="4" />
      <text x="50" y="82" fontFamily="Inter Tight" fontWeight="700" fontSize="46" fill="#3A3636" letterSpacing="3">
        MARGEN
      </text>
      <rect x="50" y="120" width="420" height="64" rx="32" fill="#DAD5CA" />
      <rect x="50" y="120" width={Math.max(420 * nivel, 64)} height="64" rx="32" fill={color} />
      <path d={`M${50 + Math.max(420 * nivel, 64) - 30} 214 l-22 -28 h14 v-26 h16 v26 h14 z`} fill="none" />
    </Svg>
  );
};

export const Grafica: React.FC<{ crece: number[]; titulo?: string }> = ({ crece, titulo = "cinco años de datos" }) => (
  <Svg vb="0 0 520 440">
    <rect x="10" y="10" width="500" height="420" rx="22" fill="#FBF9F4" stroke="#C9C4B8" strokeWidth="4" />
    <path d="M50 350 H470" stroke="#9A958A" strokeWidth="5" strokeLinecap="round" />
    {[2017, 2018, 2019, 2020, 2021].map((a, i) => {
      const alto = 230 * (crece[i] ?? 0);
      const x = 62 + i * 82;
      const es = a === 2020;
      return (
        <g key={a}>
          <rect x={x} y={350 - alto} width="56" height={alto} rx="8" fill={es ? C.coral : "#8E8E8E"} />
          <rect x={x} y={350 - alto} width="56" height={Math.min(alto, 14)} rx="8" fill="#fff" opacity="0.22" />
          <text x={x + 28} y="392" textAnchor="middle" fontFamily="Inter" fontWeight="600" fontSize="22" fill="#4A4646">
            {a}
          </text>
        </g>
      );
    })}
    <text x="50" y="60" fontFamily="Fraunces" fontStyle="italic" fontSize="30" fill="#6A655C">
      {titulo}
    </text>
  </Svg>
);

export const FlechaAbajo: React.FC = () => (
  <Svg>
    <path d="M150 40 H250 V190 H320 L200 350 L80 190 H150 Z" fill={C.coral} stroke="#C23229" strokeWidth="4" strokeLinejoin="round" />
    <path d="M150 40 H250 V90 H150 Z" fill="#fff" opacity="0.18" />
  </Svg>
);

export const Palomita: React.FC<{ p: number; tam?: number }> = ({ p, tam = 90 }) => (
  <svg viewBox="0 0 100 100" width={tam} height={tam}>
    <path d="M14 54 L40 80 L88 22" fill="none" stroke={C.coral} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - p)} />
  </svg>
);
