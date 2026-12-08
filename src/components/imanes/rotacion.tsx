"use client";

import { useActionState, useEffect, useState } from "react";
import { enviarIman, type EstadoIman } from "@/app/acciones-imanes";
import { FormularioContacto } from "@/components/imanes/contacto";
import { AvisoFila } from "@/components/imanes/radiografia";
import { evento } from "@/lib/medicion";
import {
  opcionesRetoEquipo,
  pesos,
  preguntasPorQueSeVa,
  semanasCubrirPorDefecto,
  semanasRendirPorDefecto,
  supuestosPorDefecto,
  type Calculo,
} from "@/lib/rotacion";

const inicial: EstadoIman = { ok: false, mensaje: "" };

type Campos = {
  salidas: string;
  sueldo: string;
  semanasCubrir: string;
  semanasRendir: string;
  costoReclutar: string;
  total: string;
  prestaciones: string;
  parteCubierta: string;
  rendimientoCurva: string;
  horasCapacitacion: string;
  horasSemana: string;
};

const iniciales: Campos = {
  salidas: "",
  sueldo: "",
  semanasCubrir: String(semanasCubrirPorDefecto),
  semanasRendir: String(semanasRendirPorDefecto),
  costoReclutar: "",
  total: "",
  prestaciones: String(supuestosPorDefecto.prestaciones),
  parteCubierta: String(supuestosPorDefecto.parteCubierta),
  rendimientoCurva: String(supuestosPorDefecto.rendimientoCurva),
  horasCapacitacion: String(supuestosPorDefecto.horasCapacitacion),
  horasSemana: String(supuestosPorDefecto.horasSemana),
};

const numero = (v: string) => (v.trim() === "" ? NaN : Number(v));

export function CalculadoraRotacion({ titular }: { titular: number }) {
  const [paso, setPaso] = useState<"datos" | "contacto">("datos");
  const [campos, setCampos] = useState<Campos>(iniciales);
  const [error, setError] = useState<string | null>(null);
  const [estado, accion, enviando] = useActionState(enviarIman, inicial);

  useEffect(() => {
    if (estado.ok && estado.resultado?.herramienta === "costo_rotacion") {
      evento("generate_lead", { formulario: "iman_costo_rotacion" });
    }
  }, [estado]);

  const set = (campo: keyof Campos) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setCampos({ ...campos, [campo]: e.target.value });

  function continuar() {
    const salidas = numero(campos.salidas);
    const sueldo = numero(campos.sueldo);
    if (!Number.isInteger(salidas) || salidas < 0) return setError("Escribe cuántas personas se fueron (0 o más).");
    if (!(sueldo > 0)) return setError("Escribe el sueldo mensual promedio.");
    setError(null);
    evento("iman_inicio", { herramienta: "costo_rotacion" });
    setPaso("contacto");
  }

  const datos = JSON.stringify({
    salidas: numero(campos.salidas),
    sueldo: numero(campos.sueldo),
    semanasCubrir: numero(campos.semanasCubrir),
    semanasRendir: numero(campos.semanasRendir),
    costoReclutar: campos.costoReclutar.trim() === "" ? null : numero(campos.costoReclutar),
    total: campos.total.trim() === "" ? null : numero(campos.total),
    supuestos: {
      prestaciones: numero(campos.prestaciones),
      parteCubierta: numero(campos.parteCubierta),
      rendimientoCurva: numero(campos.rendimientoCurva),
      horasCapacitacion: numero(campos.horasCapacitacion),
      horasSemana: numero(campos.horasSemana),
    },
  });

  if (estado.ok && estado.resultado?.herramienta === "costo_rotacion") {
    return <ResultadoRotacion calculo={estado.resultado.calculo} mensaje={estado.mensaje} />;
  }

  if (paso === "contacto") {
    return (
      <FormularioContacto
        herramienta="costo_rotacion"
        datos={datos}
        titular={titular}
        opciones={opcionesRetoEquipo}
        etiquetaExtra="¿Cuál es hoy tu mayor reto con tu equipo?"
        estado={estado}
        accion={accion}
        enviando={enviando}
        onAtras={() => setPaso("datos")}
      />
    );
  }

  return (
    <section className="space-y-6 rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Campo id="salidas" etiqueta="Personas que dejaron la empresa por decisión propia en los últimos 12 meses" value={campos.salidas} onChange={set("salidas")} inputMode="numeric" />
        <Campo id="sueldo" etiqueta="Sueldo mensual bruto promedio de esos puestos (MXN)" value={campos.sueldo} onChange={set("sueldo")} inputMode="decimal" />
        <Campo id="semanasCubrir" etiqueta="Semanas que tarda en cubrirse una vacante" value={campos.semanasCubrir} onChange={set("semanasCubrir")} inputMode="numeric" />
        <Campo id="semanasRendir" etiqueta="Semanas hasta que la persona nueva rinde al 100%" value={campos.semanasRendir} onChange={set("semanasRendir")} inputMode="numeric" />
        <Campo id="costoReclutar" etiqueta="Costo directo de reclutar por vacante (MXN), opcional" placeholder="Si lo dejas vacío, usamos medio sueldo" value={campos.costoReclutar} onChange={set("costoReclutar")} inputMode="decimal" />
        <Campo id="total" etiqueta="Total de colaboradores, opcional (para calcular la rotación)" value={campos.total} onChange={set("total")} inputMode="numeric" />
      </div>

      <details className="rounded-2xl bg-crema p-5">
        <summary className="cursor-pointer font-medium">Supuestos (puedes ajustarlos)</summary>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Campo id="prestaciones" etiqueta="Factor de prestaciones y cuotas" value={campos.prestaciones} onChange={set("prestaciones")} inputMode="decimal" />
          <Campo id="parteCubierta" etiqueta="Parte del trabajo que cubre el equipo (0 a 1)" value={campos.parteCubierta} onChange={set("parteCubierta")} inputMode="decimal" />
          <Campo id="rendimientoCurva" etiqueta="Rendimiento perdido mientras aprende (0 a 1)" value={campos.rendimientoCurva} onChange={set("rendimientoCurva")} inputMode="decimal" />
          <Campo id="horasCapacitacion" etiqueta="Horas de capacitación" value={campos.horasCapacitacion} onChange={set("horasCapacitacion")} inputMode="numeric" />
          <Campo id="horasSemana" etiqueta="Horas trabajadas por semana" value={campos.horasSemana} onChange={set("horasSemana")} inputMode="numeric" />
        </div>
      </details>

      {error && <p role="alert" className="text-sm text-punto-oscuro">{error}</p>}

      <div className="flex justify-end">
        <button type="button" onClick={continuar} className="boton-primario">
          Continuar
        </button>
      </div>
    </section>
  );
}

function Campo({
  id,
  etiqueta,
  placeholder,
  value,
  onChange,
  inputMode,
}: {
  id: string;
  etiqueta: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputMode: "numeric" | "decimal";
}) {
  return (
    <div>
      <label htmlFor={`rot-${id}`} className="mb-1.5 block text-sm font-medium">
        {etiqueta}
      </label>
      <input id={`rot-${id}`} value={value} onChange={onChange} inputMode={inputMode} placeholder={placeholder} className="campo" />
    </div>
  );
}

function ResultadoRotacion({ calculo, mensaje }: { calculo: Calculo; mensaje: string }) {
  return (
    <div className="animate-entrada space-y-8">
      <div role="status" className="rounded-3xl bg-tinta p-8 text-papel sm:p-12">
        <p className="eyebrow text-punto">Costo anual estimado</p>
        <p className="mt-3 font-display text-5xl font-bold sm:text-6xl">{pesos(calculo.anual)}</p>
        <p className="mt-4 text-papel/75">{mensaje}</p>
      </div>

      <div className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
        <h2 className="font-display text-2xl font-bold">Desglose por cada salida</h2>
        <table className="mt-5 w-full text-left text-sm">
          <tbody>
            {calculo.partidas.map((p) => (
              <tr key={p.nombre} className="border-b border-tinta/10">
                <th scope="row" className="py-3 font-normal">{p.nombre}</th>
                <td className="py-3 text-right tabular-nums">{pesos(p.monto)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-3 font-semibold">Total por salida</th>
              <td className="py-3 text-right font-semibold tabular-nums">{pesos(calculo.porSalida)}</td>
            </tr>
          </tbody>
        </table>
        {calculo.rotacion !== null && (
          <p className="mt-5 text-gris">Rotación voluntaria con los datos que diste: {calculo.rotacion}% al año.</p>
        )}
      </div>

      <div className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-10">
        <h2 className="font-display text-2xl font-bold">Tres preguntas para entender por qué se va tu gente</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5">
          {preguntasPorQueSeVa.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </div>

      <p className="text-sm text-gris">
        Es una estimación con los datos que diste y supuestos que puedes ajustar. No es asesoría financiera ni una promesa de
        ahorro.
      </p>
      <p className="text-lg text-gris">
        Cuidar a tu gente también es parte de tu rentabilidad. En el webinar conversamos cómo retener sin depender solo del
        sueldo.
      </p>

      <AvisoFila />
    </div>
  );
}
