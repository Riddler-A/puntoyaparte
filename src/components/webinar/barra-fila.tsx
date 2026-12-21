import { connection } from "next/server";
import { estadoFila } from "@/lib/fila";
import { tramoDe, tramos } from "@/lib/webinar";

const colores = [
  { lleno: "bg-punto", fondo: "bg-punto/15", texto: "text-punto-oscuro" },
  { lleno: "bg-trazo", fondo: "bg-trazo/20", texto: "text-tinta" },
  { lleno: "bg-tinta/60", fondo: "bg-tinta/10", texto: "text-tinta" },
  { lleno: "bg-tinta/30", fondo: "bg-tinta/5", texto: "text-gris" },
];

// Barra pública de la fila. Lee la base de datos en cada visita: el número siempre es el real.
export async function BarraFila() {
  await connection();
  const fila = estadoFila();
  const siguiente = fila.total + 1;
  const llena = fila.total >= fila.capacidad;
  const actual = llena ? null : tramoDe(siguiente);

  return (
    <div className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl font-bold">La fila</h2>
        <p className="text-sm text-gris">
          <span className="font-semibold text-tinta tabular-nums">{fila.total}</span> de {fila.capacidad} lugares
        </p>
      </div>

      <div
        role="img"
        aria-label={`${fila.total} de ${fila.capacidad} lugares tomados`}
        className="mt-5 flex h-4 gap-0.5 overflow-hidden rounded-full"
      >
        {tramos.map((t, i) => {
          const tamano = t.hasta - t.desde + 1;
          const tomados = Math.min(Math.max(fila.total - t.desde + 1, 0), tamano);
          return (
            <div key={t.desde} className={`relative h-full ${colores[i].fondo}`} style={{ flexGrow: tamano, flexBasis: 0 }}>
              <div className={`h-full ${colores[i].lleno}`} style={{ width: `${(tomados / tamano) * 100}%` }} />
            </div>
          );
        })}
      </div>

      {actual ? (
        <p className="mt-5 rounded-2xl bg-crema px-4 py-3 text-sm">
          Si entras ahora, tu lugar sería el <strong className="tabular-nums">#{siguiente}</strong>.
        </p>
      ) : (
        <p className="mt-5 rounded-2xl bg-punto/10 px-4 py-3 text-sm text-punto-oscuro">La fila está completa.</p>
      )}

      <ol className="mt-5 space-y-3">
        {tramos.map((t, i) => {
          const agotado = fila.total >= t.hasta;
          const esActual = actual === t;
          return (
            <li
              key={t.desde}
              className={`rounded-2xl p-4 ring-1 ${esActual ? "bg-crema ring-punto" : "ring-tinta/10"} ${agotado ? "opacity-50" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <p className={`text-sm font-semibold ${colores[i].texto}`}>
                  <span aria-hidden className={`mr-2 inline-block size-2.5 rounded-full ${colores[i].lleno}`} />
                  Lugares {t.desde} a {t.hasta}
                </p>
                <p className="text-xs text-gris">{agotado ? "Agotado" : esActual ? "Abierto ahora" : "Después"}</p>
              </div>
              <p className="mt-1.5 text-sm text-gris">{t.beneficios.join(" · ")}</p>
            </li>
          );
        })}
      </ol>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        {fila.sesiones.map((s) => (
          <div key={s.id} className="rounded-2xl bg-crema px-4 py-3">
            <dt className="text-gris">{s.corta}</dt>
            <dd className="font-semibold tabular-nums">
              {s.enVivo > 0 ? `Quedan ${s.enVivo} en vivo` : s.disponibles > 0 ? "Lista de espera con grabación" : "Llena"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function BarraFilaCargando() {
  return (
    <div aria-hidden className="rounded-3xl bg-papel p-6 ring-1 ring-tinta/10 sm:p-8">
      <div className="h-7 w-32 rounded-lg bg-arena" />
      <div className="mt-5 h-4 rounded-full bg-arena" />
      <div className="mt-5 h-12 rounded-2xl bg-crema" />
      <div className="mt-5 space-y-3">
        {tramos.map((t) => (
          <div key={t.desde} className="h-16 rounded-2xl bg-crema" />
        ))}
      </div>
    </div>
  );
}
