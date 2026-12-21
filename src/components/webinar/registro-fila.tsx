"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { entrarALaFila, type EstadoFila } from "@/app/acciones-fila";
import { evento } from "@/lib/medicion";
import { webinar } from "@/lib/webinar";

type Tarjeta = {
  campo: string;
  pregunta: string;
  tipo?: "text" | "email" | "tel";
  placeholder?: string;
  autoComplete?: string;
  nota?: string;
  validar: (v: string) => string | null;
};

const tarjetas: Tarjeta[] = [
  {
    campo: "nombre",
    pregunta: "¿Cómo te llamas?",
    tipo: "text",
    placeholder: "Tu nombre",
    autoComplete: "name",
    validar: (v) => (v.trim().length >= 2 ? null : "Escribe tu nombre."),
  },
  {
    campo: "email",
    pregunta: "¿A qué correo te enviamos tu lugar?",
    tipo: "email",
    placeholder: "nombre@empresa.com",
    autoComplete: "email",
    validar: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : "Revisa tu correo."),
  },
  {
    campo: "telefono",
    pregunta: "¿A qué número te escribimos?",
    tipo: "tel",
    placeholder: "33 1234 5678",
    autoComplete: "tel",
    nota: "Solo para avisos del webinar.",
    validar: (v) => {
      const d = v.replace(/\D/g, "");
      return d.length === 10 || (d.length === 12 && d.startsWith("52")) ? null : "Un número de 10 dígitos.";
    },
  },
  {
    campo: "giro",
    pregunta: "¿A qué se dedica tu empresa?",
    tipo: "text",
    placeholder: "Manufactura, servicios, comercio…",
    autoComplete: "off",
    validar: (v) => (v.trim().length >= 2 ? null : "Cuéntanos a qué se dedica tu empresa."),
  },
  {
    campo: "sesion",
    pregunta: "¿A qué webinar quieres entrar?",
    nota: `Cada fecha tiene un tema distinto. Si quedas entre los primeros ${webinar.lugaresDobleAcceso} lugares, entras a los dos.`,
    validar: (v) => (webinar.sesiones.some((s) => s.id === v) ? null : "Elige un webinar."),
  },
];

const inicial: EstadoFila = { ok: false, mensaje: "" };

export function RegistroFila() {
  const router = useRouter();
  const [estado, accion, enviando] = useActionState(entrarALaFila, inicial);
  const [paso, setPaso] = useState(0);
  const [valores, setValores] = useState<Record<string, string>>({ ...estado.valores });
  const [error, setError] = useState<string | null>(null);
  const [acepta, setAcepta] = useState(false);
  const [whatsapp, setWhatsapp] = useState(false);
  const entrada = useRef<HTMLInputElement>(null);

  const actual = tarjetas[paso];
  const ultimo = paso === tarjetas.length - 1;
  const errorServidor = tarjetas.findIndex((t) => estado.errores?.[t.campo]);

  useEffect(() => {
    if (!estado.ok) return;
    evento("generate_lead", { formulario: "fila_webinar" });
    router.refresh();
  }, [estado.ok, router]);

  // Si el servidor rechaza un dato, vuelve a la tarjeta de ese dato.
  useEffect(() => {
    if (errorServidor < 0) return;
    const t = setTimeout(() => {
      setPaso(errorServidor);
      setError(estado.errores?.[tarjetas[errorServidor].campo]?.[0] ?? null);
    }, 0);
    return () => clearTimeout(t);
  }, [errorServidor, estado.errores]);

  // Enfoca el campo al cambiar de tarjeta, pero no al cargar: si no, la página bajaría sola hasta el formulario.
  const pasoPrevio = useRef(paso);
  useEffect(() => {
    if (pasoPrevio.current === paso) return;
    pasoPrevio.current = paso;
    entrada.current?.focus();
  }, [paso]);

  function avanzar(e: FormEvent<HTMLFormElement>) {
    const problema = actual.validar(valores[actual.campo] ?? "");
    if (problema) {
      e.preventDefault();
      setError(problema);
      return;
    }
    if (!ultimo) {
      e.preventDefault();
      if (paso === 0) evento("fila_inicio", {});
      setError(null);
      setPaso(paso + 1);
      return;
    }
    if (!acepta) {
      e.preventDefault();
      setError("Necesitamos tu autorización para continuar.");
    }
    // En la última tarjeta el formulario se envía al servidor.
  }

  if (estado.ok) return <Confirmacion estado={estado} />;

  return (
    <form action={accion} onSubmit={avanzar} noValidate className="animate-entrada">
      {tarjetas.map((t) => (
        <input key={t.campo} type="hidden" name={t.campo} value={valores[t.campo] ?? ""} />
      ))}
      {acepta && <input type="hidden" name="acepta_privacidad" value="on" />}
      {whatsapp && <input type="hidden" name="whatsapp_ok" value="on" />}

      <div className="flex items-center justify-between text-sm text-gris">
        <span>
          {paso + 1} de {tarjetas.length}
        </span>
        {paso > 0 && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setPaso(paso - 1);
            }}
            className="font-medium text-tinta hover:text-punto"
          >
            ← Atrás
          </button>
        )}
      </div>
      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={tarjetas.length}
        aria-valuenow={paso + 1}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-tinta/10"
      >
        <div
          className="h-full rounded-full bg-punto transition-[width] duration-500"
          style={{ width: `${((paso + 1) / tarjetas.length) * 100}%` }}
        />
      </div>

      <div key={actual.campo} className="mt-6 animate-entrada rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-8">
        {actual.campo === "sesion" ? (
          <fieldset>
            <legend className="font-display text-2xl font-bold sm:text-3xl">{actual.pregunta}</legend>
            <div className="mt-5 grid gap-3">
              {webinar.sesiones.map((s) => (
                <label
                  key={s.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-4 transition-colors ${
                    valores.sesion === s.id ? "border-punto bg-punto/5" : "border-tinta/15 hover:border-tinta/40"
                  }`}
                >
                  <input
                    type="radio"
                    name="sesion-opcion"
                    value={s.id}
                    checked={valores.sesion === s.id}
                    onChange={() => setValores({ ...valores, sesion: s.id })}
                    className="size-4 accent-punto"
                  />
                  <span>
                    <span className="block font-semibold">{s.etiqueta}</span>
                    <span className="block text-sm">
                      {s.titulo ?? "Tema por anunciar"}
                      {s.ponente && <span className="text-gris"> · {s.ponente.corto}</span>}
                    </span>
                    <span className="block text-sm text-gris">
                      {s.hora ?? "Hora por confirmar"}
                      {s.tentativa && " · fecha tentativa"}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <>
            <label htmlFor={`fila-${actual.campo}`} className="block font-display text-2xl font-bold sm:text-3xl">
              {actual.pregunta}
            </label>
            <input
              ref={entrada}
              id={`fila-${actual.campo}`}
              type={actual.tipo}
              autoComplete={actual.autoComplete}
              placeholder={actual.placeholder}
              value={valores[actual.campo] ?? ""}
              onChange={(e) => setValores({ ...valores, [actual.campo]: e.target.value })}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "fila-error" : undefined}
              className="campo mt-5 py-4 text-lg"
            />
          </>
        )}
        {actual.nota && <p className="mt-3 text-sm text-gris">{actual.nota}</p>}

        {ultimo && (
          <div className="mt-6 space-y-3">
            <label className="flex items-start gap-3 text-sm text-gris">
              <input
                type="checkbox"
                checked={whatsapp}
                onChange={(e) => setWhatsapp(e.target.checked)}
                className="mt-0.5 size-4 accent-punto"
              />
              <span>Quiero recibir el recordatorio del webinar por WhatsApp (opcional).</span>
            </label>
            <label className="flex items-start gap-3 text-sm text-gris">
              <input
                type="checkbox"
                checked={acepta}
                onChange={(e) => setAcepta(e.target.checked)}
                className="mt-0.5 size-4 accent-punto"
              />
              <span>
                Acepto el{" "}
                <Link href="/privacidad" className="underline underline-offset-2 hover:text-tinta">
                  aviso de privacidad
                </Link>{" "}
                y que Punto y Aparte me escriba sobre el webinar.
              </span>
            </label>
          </div>
        )}

        {error && (
          <p id="fila-error" role="alert" className="mt-3 text-sm text-punto-oscuro">
            {error}
          </p>
        )}
        {estado.mensaje && !estado.ok && errorServidor < 0 && (
          <p role="alert" className="mt-3 rounded-xl bg-punto/10 px-4 py-3 text-sm text-punto-oscuro">
            {estado.mensaje}
          </p>
        )}

        <button type="submit" disabled={enviando} className="boton-primario mt-6 w-full py-4 text-base disabled:opacity-60">
          {enviando ? "Apartando tu lugar…" : ultimo ? "Entrar a la fila" : "Siguiente →"}
        </button>
      </div>
    </form>
  );
}

function Confirmacion({ estado }: { estado: EstadoFila }) {
  return (
    <section role="status" className="animate-entrada rounded-3xl bg-tinta p-6 text-papel sm:p-10">
      <span aria-hidden className="block size-12 rounded-full bg-punto" />
      <p className="mt-6 eyebrow">{estado.yaRegistrado ? "Ya tenías lugar" : "Estás en la fila"}</p>
      <h3 className="mt-2 font-display text-5xl font-bold tabular-nums">#{estado.lugar}</h3>
      <p className="mt-3 text-papel/75">{estado.mensaje}</p>

      <h4 className="mt-8 text-sm font-semibold text-papel/60">
        {(estado.sesiones?.length ?? 0) > 1 ? "Entras a los dos webinars" : "Tu webinar"}
      </h4>
      <ul className="mt-2 space-y-1">
        {estado.sesiones?.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {(estado.calendario?.length ?? 0) > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {estado.calendario?.map((c) => (
            <a
              key={c.url}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => evento("agregar_calendario", { sesion: c.etiqueta })}
              className="boton bg-papel px-5 py-3 text-tinta hover:bg-crema"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </svg>
              Agregar {(estado.calendario?.length ?? 0) > 1 ? `el ${c.etiqueta} ` : ""}a Google Calendar
            </a>
          ))}
        </div>
      )}

      <h4 className="mt-6 text-sm font-semibold text-papel/60">Con tu lugar te llevas</h4>
      <ul className="mt-2 space-y-1">
        {estado.beneficios?.map((b) => (
          <li key={b}>· {b}</li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-papel/75">
        Mientras llega la fecha,{" "}
        <Link href="/radiografia" className="font-semibold text-papel underline underline-offset-4">
          haz la radiografía de tu empresa
        </Link>
        .
      </p>
    </section>
  );
}

