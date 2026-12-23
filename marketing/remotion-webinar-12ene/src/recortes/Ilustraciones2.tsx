import React from "react";
import { C } from "../marca";

const Svg: React.FC<{ children: React.ReactNode; vb?: string }> = ({ children, vb = "0 0 400 400" }) => (
  <svg viewBox={vb} width="100%" height="100%" style={{ overflow: "visible" }}>{children}</svg>
);
const G = ({ id, a, b }: { id: string; a: string; b: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
);

/** Edificio de oficinas. coral=true lleva detalles de color (empresa que cuida a su gente). */
export const Edificio: React.FC<{ coral?: boolean }> = ({ coral }) => (
  <Svg>
    <defs><G id="ed" a="#F2F2F2" b="#A9A9A9" /></defs>
    <rect x="95" y="50" width="210" height="320" rx="10" fill="url(#ed)" stroke="#8C8C8C" strokeWidth="4" />
    {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((c) => (
      <rect key={`${r}${c}`} x={122 + c * 62} y={78 + r * 56} width="40" height="36" rx="5"
        fill={coral && (r + c) % 3 === 0 ? C.chispa : "#6F6F6F"} stroke="#555" strokeWidth="2" />
    )))}
    <rect x="175" y="318" width="50" height="52" rx="6" fill="#5A5A5A" />
    {coral && <path d="M200 30 C175 5 150 20 160 42 C168 58 190 62 200 74 C210 62 232 58 240 42 C250 20 225 5 200 30 Z" fill={C.coral} />}
  </Svg>
);

export const Tijeras: React.FC = () => (
  <Svg>
    <defs><G id="tj" a="#F4F4F4" b="#A8A8A8" /></defs>
    <path d="M70 330 L215 190 L240 215 L95 355 Z" fill="url(#tj)" stroke="#7A7A7A" strokeWidth="4" />
    <path d="M330 330 L185 190 L160 215 L305 355 Z" fill="url(#tj)" stroke="#7A7A7A" strokeWidth="4" />
    <path d="M215 195 L120 40 L150 30 L238 175 Z" fill="url(#tj)" stroke="#7A7A7A" strokeWidth="4" />
    <path d="M185 195 L280 40 L250 30 L162 175 Z" fill="url(#tj)" stroke="#7A7A7A" strokeWidth="4" />
    <circle cx="86" cy="338" r="46" fill="none" stroke={C.coral} strokeWidth="22" />
    <circle cx="314" cy="338" r="46" fill="none" stroke={C.coral} strokeWidth="22" />
    <circle cx="200" cy="190" r="12" fill="#6A6A6A" />
  </Svg>
);

export const Hoja: React.FC<{ titulo?: string }> = ({ titulo = "Capacitación" }) => (
  <Svg>
    <defs><G id="hj" a="#FFFFFF" b="#DADADA" /></defs>
    <rect x="80" y="30" width="240" height="340" rx="12" fill="url(#hj)" stroke="#B5B5B5" strokeWidth="4" />
    <text x="200" y="100" textAnchor="middle" fontFamily="Inter Tight" fontWeight="700" fontSize="36" fill="#3A3636">{titulo}</text>
    {[140, 180, 220, 260, 300].map((y) => <rect key={y} x="115" y={y} width={y % 80 === 20 ? 130 : 170} height="12" rx="6" fill="#C8C8C8" />)}
  </Svg>
);

export const Lupa: React.FC = () => (
  <Svg>
    <defs><G id="lp" a="#FFFFFF" b="#BFD2D6" /></defs>
    <rect x="235" y="250" width="40" height="150" rx="20" fill="#4C4C4C" transform="rotate(-45 255 325)" />
    <circle cx="165" cy="165" r="115" fill="#E8F0F1" stroke="#7A7A7A" strokeWidth="18" />
    <circle cx="165" cy="165" r="96" fill="url(#lp)" opacity="0.85" />
    {[0, 1, 2].map((i) => <rect key={i} x={105 + i * 42} y={215 - [40, 78, 56][i]} width="30" height={[40, 78, 56][i]} rx="5" fill={i === 1 ? C.coral : "#8A8A8A"} />)}
  </Svg>
);

export const Periodico: React.FC = () => (
  <Svg>
    <defs><G id="pe" a="#F6F3EA" b="#D6D1C2" /></defs>
    <g transform="rotate(-4 200 200)">
      <rect x="50" y="50" width="300" height="300" rx="10" fill="url(#pe)" stroke="#9A9588" strokeWidth="4" />
      <rect x="75" y="75" width="250" height="40" fill="#2B2B2B" />
      <text x="200" y="105" textAnchor="middle" fontFamily="Inter Tight" fontWeight="700" fontSize="28" fill="#F6F3EA">ÚLTIMA HORA</text>
      <rect x="75" y="135" width="120" height="90" fill="#9B9B9B" />
      <path d="M75 225 L120 170 L150 200 L170 180 L195 225 Z" fill="#6E6E6E" />
      {[140, 160, 180, 200].map((y) => <rect key={y} x="210" y={y} width="115" height="9" rx="4" fill="#8A8A8A" />)}
      {[245, 268, 291, 314].map((y) => <rect key={y} x="75" y={y} width={250 - (y % 3) * 25} height="9" rx="4" fill="#A9A9A9" />)}
    </g>
  </Svg>
);

export const Planta: React.FC = () => (
  <Svg>
    <defs><G id="pl" a="#8E8E8E" b="#515151" /><G id="mc" a="#D9D9D9" b="#9B9B9B" /></defs>
    <path d="M200 280 C200 200 200 150 200 100" stroke="#5B5B5B" strokeWidth="12" strokeLinecap="round" fill="none" />
    <path d="M200 200 C130 200 100 150 105 100 C170 100 200 140 200 200 Z" fill="url(#pl)" stroke="#434343" strokeWidth="3" />
    <path d="M200 160 C270 160 300 110 295 60 C230 60 200 100 200 160 Z" fill="url(#pl)" stroke="#434343" strokeWidth="3" />
    <path d="M200 100 C170 80 175 45 200 25 C225 45 230 80 200 100 Z" fill={C.coral} />
    <path d="M120 270 H280 L262 370 H138 Z" fill="url(#mc)" stroke="#7A7A7A" strokeWidth="4" />
    <rect x="112" y="258" width="176" height="26" rx="8" fill="#C9C9C9" stroke="#7A7A7A" strokeWidth="4" />
  </Svg>
);

export const Huella: React.FC = () => (
  <Svg>
    <defs><G id="hu" a="#9A9A9A" b="#555" /></defs>
    <ellipse cx="200" cy="270" rx="82" ry="96" fill="url(#hu)" />
    <ellipse cx="95" cy="150" rx="34" ry="46" fill="url(#hu)" transform="rotate(-20 95 150)" />
    <ellipse cx="160" cy="95" rx="32" ry="48" fill="url(#hu)" transform="rotate(-6 160 95)" />
    <ellipse cx="240" cy="95" rx="32" ry="48" fill="url(#hu)" transform="rotate(6 240 95)" />
    <ellipse cx="305" cy="150" rx="34" ry="46" fill="url(#hu)" transform="rotate(20 305 150)" />
    <circle cx="200" cy="280" r="34" fill={C.coral} />
  </Svg>
);
