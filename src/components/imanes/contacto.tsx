"use client";

import Link from "next/link";
import type { EstadoIman } from "@/app/acciones-imanes";

type Props = {
  herramienta: string;
  datos: string;
  titular: number;
  opciones: string[];
  etiquetaExtra: string;
  estado: EstadoIman;
  accion: (formData: FormData) => void;
  enviando: boolean;
  onAtras: () => void;
};

// Último paso de cada herramienta: datos de contacto, casillas de consentimiento y envío.
export function FormularioContacto({
  herramienta,
  datos,
  titular,
  opciones,
  etiquetaExtra,
  estado,
  accion,
  enviando,
  onAtras,
}: Props) {
  const errores = estado.errores ?? {};
  const valor = (campo: string) => estado.valores?.[campo] ?? "";
  const error = (campo: string) => errores[campo]?.[0];

  return (
    <form action={accion} noValidate className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
      <input type="hidden" name="herramienta" value={herramienta} />
      <input type="hidden" name="datos" value={datos} />
      <input type="hidden" name="titular" value={titular} />

      <p className="eyebrow">Último paso</p>
      <h2 className="mt-3 font-display text-3xl font-bold">¿A dónde te enviamos tu resultado?</h2>

      {!estado.ok && estado.mensaje && (
        <p role="alert" className="mt-5 rounded-xl bg-punto/10 px-4 py-3 text-sm text-punto-oscuro">
          {estado.mensaje}
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="iman-nombre" className="mb-1.5 block text-sm font-medium">Nombre</label>
          <input
            id="iman-nombre"
            name="nombre"
            defaultValue={valor("nombre")}
            autoComplete="given-name"
            className="campo"
            aria-invalid={error("nombre") ? true : undefined}
          />
          {error("nombre") && <p className="mt-1.5 text-sm text-punto-oscuro">{error("nombre")}</p>}
        </div>
        <div>
          <label htmlFor="iman-email" className="mb-1.5 block text-sm font-medium">Correo</label>
          <input
            id="iman-email"
            name="email"
            type="email"
            defaultValue={valor("email")}
            autoComplete="email"
            placeholder="nombre@empresa.com"
            className="campo"
            aria-invalid={error("email") ? true : undefined}
          />
          {error("email") && <p className="mt-1.5 text-sm text-punto-oscuro">{error("email")}</p>}
        </div>
        <div>
          <label htmlFor="iman-telefono" className="mb-1.5 block text-sm font-medium">WhatsApp</label>
          <input
            id="iman-telefono"
            name="telefono"
            type="tel"
            defaultValue={valor("telefono")}
            autoComplete="tel"
            placeholder="33 1234 5678"
            className="campo"
            aria-invalid={error("telefono") ? true : undefined}
          />
          {error("telefono") && <p className="mt-1.5 text-sm text-punto-oscuro">{error("telefono")}</p>}
        </div>
        <div>
          <label htmlFor="iman-extra" className="mb-1.5 block text-sm font-medium">{etiquetaExtra}</label>
          <select
            id="iman-extra"
            name="pregunta_extra"
            defaultValue={valor("pregunta_extra")}
            className="campo"
            aria-invalid={error("pregunta_extra") ? true : undefined}
          >
            <option value="">Elige una opción</option>
            {opciones.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {error("pregunta_extra") && <p className="mt-1.5 text-sm text-punto-oscuro">{error("pregunta_extra")}</p>}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <label className="flex items-start gap-3 text-sm text-gris">
          <input
            type="checkbox"
            name="whatsapp_ok"
            defaultChecked={valor("whatsapp_ok") === "on"}
            className="mt-0.5 size-4 accent-punto"
          />
          <span>Quiero recibir mi resultado y el recordatorio del webinar por WhatsApp (opcional).</span>
        </label>
        <div>
          <label className="flex items-start gap-3 text-sm text-gris">
            <input
              type="checkbox"
              name="acepta_privacidad"
              defaultChecked={valor("acepta_privacidad") === "on"}
              className="mt-0.5 size-4 accent-punto"
            />
            <span>
              Acepto el{" "}
              <Link href="/privacidad" className="underline underline-offset-2 hover:text-tinta">
                aviso de privacidad
              </Link>{" "}
              y que Punto y Aparte me envíe mi resultado por correo.
            </span>
          </label>
          {error("acepta_privacidad") && <p className="mt-1.5 text-sm text-punto-oscuro">{error("acepta_privacidad")}</p>}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onAtras} className="text-left text-sm font-medium text-gris hover:text-tinta">
          ← Volver a las preguntas
        </button>
        <button type="submit" disabled={enviando} className="boton-primario disabled:opacity-60">
          {enviando ? "Preparando tu resultado…" : "Ver mi resultado"}
        </button>
      </div>
    </form>
  );
}
