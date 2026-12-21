import { connection } from "next/server";
import { estadoFila } from "@/lib/fila";
import { tramoDe } from "@/lib/webinar";

// Progreso real de la fila: cuántos lugares van, qué lugar te tocaría y qué ganas con él.
export async function ProgresoFila({ oscuro = false }: { oscuro?: boolean }) {
  await connection();
  const fila = estadoFila();
  const siguiente = fila.total + 1;
  const llena = fila.total >= fila.capacidad;
  const tramo = llena ? null : tramoDe(siguiente);
  const restantes = tramo ? tramo.hasta - fila.total : 0;
  // Se destaca el acceso a los dos webinars cuando el tramo lo incluye; si no, el primer beneficio.
  const principal = tramo ? (tramo.beneficios.find((b) => b.includes("dos webinars")) ?? tramo.beneficios[0]) : "";
  const suave = oscuro ? "text-papel/70" : "text-gris";

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className={suave}>
          <strong className={`tabular-nums ${oscuro ? "text-papel" : "text-tinta"}`}>{fila.total}</strong> de{" "}
          {fila.capacidad} lugares tomados
        </span>
        {tramo && <span className={`tabular-nums ${suave}`}>Si entras ahora: #{siguiente}</span>}
      </div>
      <div
        role="img"
        aria-label={`${fila.total} de ${fila.capacidad} lugares tomados`}
        className={`mt-2 h-2.5 overflow-hidden rounded-full ${oscuro ? "bg-papel/15" : "bg-tinta/10"}`}
      >
        <div className="h-full rounded-full bg-punto" style={{ width: `${Math.max((fila.total / fila.capacidad) * 100, 1.5)}%` }} />
      </div>
      {tramo ? (
        <p className={`mt-3 text-sm ${suave}`}>
          Quedan <strong className={`tabular-nums ${oscuro ? "text-papel" : "text-tinta"}`}>{restantes}</strong> lugares con{" "}
          <strong className={oscuro ? "text-papel" : "text-tinta"}>{principal.toLowerCase()}</strong>
          {tramo.beneficios.length > 1 &&
            ` y ${tramo.beneficios.length - 1} ${tramo.beneficios.length === 2 ? "beneficio" : "beneficios"} más`}
          .
        </p>
      ) : (
        <p className="mt-3 text-sm text-punto">La fila está completa.</p>
      )}
    </div>
  );
}

export function ProgresoFilaCargando() {
  return (
    <div aria-hidden>
      <div className="h-4 w-40 rounded bg-arena/60" />
      <div className="mt-2 h-2.5 rounded-full bg-arena/60" />
      <div className="mt-3 h-4 w-56 rounded bg-arena/60" />
    </div>
  );
}
