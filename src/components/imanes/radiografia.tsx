"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { enviarIman, type EstadoIman } from "@/app/acciones-imanes";
import { FormularioContacto } from "@/components/imanes/contacto";
import { evento } from "@/lib/medicion";
import { webinar } from "@/lib/webinar";
import {
  escalaRadiografia,
  opcionesTamanoRadiografia,
  preguntas,
  type Puntuacion,
} from "@/lib/radiografia";

const inicial: EstadoIman = { ok: false, mensaje: "" };

export function Radiografia({ titular }: { titular: number }) {
  const [paso, setPaso] = useState(0);
  const [respuestas, setRespuestas] = useState<number[]>([]);
  const [estado, accion, enviando] = useActionState(enviarIman, inicial);

  useEffect(() => {
    if (estado.ok && estado.resultado?.herramienta === "radiografia") {
      evento("generate_lead", { formulario: "iman_radiografia" });
    }
  }, [estado]);

  const total = preguntas.length;

  function responder(valor: number) {
    const nuevas = [...respuestas];
    nuevas[paso] = valor;
    setRespuestas(nuevas);
    if (paso === 0) evento("iman_inicio", { herramienta: "radiografia" });
    if (paso === total - 1) evento("iman_preguntas_completas", { herramienta: "radiografia" });
    setPaso(paso + 1);
  }

  if (estado.ok && estado.resultado?.herramienta === "radiografia") {
    return <ResultadoRadiografia puntuacion={estado.resultado.puntuacion} mensaje={estado.mensaje} />;
  }

  if (paso >= total) {
    return (
      <FormularioContacto
        herramienta="radiografia"
        datos={JSON.stringify({ respuestas })}
        titular={titular}
        opciones={opcionesTamanoRadiografia}
        etiquetaExtra="¿Cuántas personas trabajan en tu empresa?"
        estado={estado}
        accion={accion}
        enviando={enviando}
        onAtras={() => setPaso(total - 1)}
      />
    );
  }

  const pregunta = preguntas[paso];
  return (
    <section aria-labelledby="pregunta-actual" className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
      <div className="flex items-center justify-between text-sm text-gris">
        <span>
          Pregunta {paso + 1} de {total}
        </span>
        {paso > 0 && (
          <button type="button" onClick={() => setPaso(paso - 1)} className="font-medium text-tinta hover:text-punto">
            ← Atrás
          </button>
        )}
      </div>
      <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={paso + 1} className="mt-3 h-1.5 overflow-hidden rounded-full bg-tinta/10">
        <div className="h-full rounded-full bg-punto transition-[width] duration-500" style={{ width: `${((paso + 1) / total) * 100}%` }} />
      </div>

      <h2 id="pregunta-actual" className="mt-8 font-display text-2xl font-bold sm:text-3xl">
        {pregunta.texto}
      </h2>
      <div className="mt-6 grid gap-2">
        {escalaRadiografia.map((texto, i) => (
          <button
            key={texto}
            type="button"
            onClick={() => responder(i + 1)}
            aria-pressed={respuestas[paso] === i + 1}
            className={`rounded-xl border px-5 py-4 text-left text-base transition-colors hover:border-punto ${
              respuestas[paso] === i + 1 ? "border-punto bg-punto/5 font-semibold" : "border-tinta/15 bg-papel"
            }`}
          >
            {texto}
          </button>
        ))}
      </div>
      <p className="mt-6 text-xs text-gris">Escala: 1 = Nunca · 5 = Siempre. Pulsa una opción para avanzar.</p>
    </section>
  );
}

function Radar({ valores }: { valores: { nombre: string; puntaje: number }[] }) {
  const cx = 220;
  const cy = 160;
  const R = 110;
  const angulos = [-90, 0, 90, 180];
  const punto = (i: number, valor: number) => {
    const a = (angulos[i] * Math.PI) / 180;
    const r = (valor / 100) * R;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };
  const etiqueta = (i: number) => {
    const a = (angulos[i] * Math.PI) / 180;
    const x = cx + (R + 16) * Math.cos(a);
    const y = cy + (R + 16) * Math.sin(a);
    const anclaje = Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle";
    return { x, y, anclaje } as const;
  };
  const poligono = valores.map((v, i) => punto(i, v.puntaje).join(",")).join(" ");
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Gráfica de los cuatro pilares" className="mx-auto w-full max-w-md">
      {[25, 50, 75, 100].map((n) => (
        <polygon key={n} points={angulos.map((_, i) => punto(i, n).join(",")).join(" ")} fill="none" stroke="#e9e1d6" strokeWidth="1" />
      ))}
      {angulos.map((_, i) => {
        const [x, y] = punto(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e9e1d6" strokeWidth="1" />;
      })}
      <polygon points={poligono} fill="#f94441" fillOpacity="0.15" stroke="#f94441" strokeWidth="2" />
      {valores.map((v, i) => {
        const { x, y, anclaje } = etiqueta(i);
        return (
          <text key={v.nombre} x={x} y={y} textAnchor={anclaje} dominantBaseline="middle" fontSize="13" fill="#1e1c1c">
            {v.nombre} {v.puntaje}
          </text>
        );
      })}
    </svg>
  );
}

function ResultadoRadiografia({ puntuacion, mensaje }: { puntuacion: Puntuacion; mensaje: string }) {
  const debiles = puntuacion.pilares.filter((p) => puntuacion.debiles.includes(p.id));
  return (
    <div className="animate-entrada space-y-8">
      <div role="status" className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
        <p className="eyebrow">Tu radiografía</p>
        <h2 className="mt-3 font-display text-3xl font-bold">{mensaje}</h2>
        <Radar valores={puntuacion.pilares} />
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {puntuacion.pilares.map((p) => (
            <li key={p.id} className="rounded-2xl bg-crema p-5">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-xl font-bold">{p.nombre}</h3>
                <span className="text-sm text-gris">
                  {p.puntaje} de 100 · {p.nivel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gris">{p.texto}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-tinta p-6 text-papel sm:p-10">
        <p className="eyebrow text-punto">{debiles.length > 1 ? "Pilares a revisar primero" : "Pilar a revisar primero"}</p>
        <h3 className="mt-3 font-display text-3xl font-bold">{debiles.map((p) => p.nombre).join(" y ")}</h3>
        <p className="mt-4 text-papel/80">Lleva estas dos preguntas a tu próxima junta directiva:</p>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          {puntuacion.preguntasJunta.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>

      <p className="text-lg text-gris">
        Saber dónde está el desequilibrio es el primer paso. En el webinar conversamos cómo corregirlo sin descuidar los
        otros tres pilares.
      </p>

      <AvisoFila />
    </div>
  );
}

export function AvisoFila() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-papel p-6 ring-1 ring-tinta/10 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-display text-xl font-semibold">El webinar es gratis y tiene cupo por sesión.</p>
        <p className="mt-1 text-sm text-gris">
          {webinar.sesiones.map((s) => `${s.corta}${s.hora ? `, ${s.hora}` : ""}`).join(" o ")}
          {webinar.sesiones.some((s) => s.tentativa) ? " · fechas tentativas" : ""}. Mientras antes entres a la fila, más te
          llevas.
        </p>
      </div>
      <Link href="/webinar#fila" className="boton-primario shrink-0">
        Ver la fila
      </Link>
    </div>
  );
}
