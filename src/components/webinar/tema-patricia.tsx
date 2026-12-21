"use client";

import { useState } from "react";

// Tema del webinar del 12 de enero explicado con visuales.
// Todo es ilustrativo: las cifras reales del estudio las presenta la ponente (Notion pide verificarlas antes de publicarlas).

const filas = [
  {
    tema: "Su gente",
    a: {
      antes: "Donativos y voluntariado una vez al año",
      despues: "Se cancelan. La gente se va y reclutar de nuevo cuesta.",
    },
    b: {
      antes: "Buen trato y desarrollo: poca rotación",
      despues: "El equipo se queda. No pagas reclutar ni capacitar.",
    },
  },
  {
    tema: "Sus proveedores",
    a: {
      antes: "Les exige siempre el precio más bajo",
      despues: "Sin confianza no hay plazo ni prioridad.",
    },
    b: {
      antes: "Pagos puntuales y relación de largo plazo",
      despues: "Le dan plazo y prioridad cuando más lo necesita.",
    },
  },
  {
    tema: "Sus proyectos",
    a: {
      antes: "Patrocinios pensados para la foto",
      despues: "Se recortan. No sostenían ningún ingreso.",
    },
    b: {
      antes: "Filtrados por su efecto en el margen",
      despues: "Siguen, porque protegen ingresos.",
    },
  },
];

const anios = ["2017", "2018", "2019", "2020", "2021"];

export function TemaPatricia() {
  const [crisis, setCrisis] = useState(false);

  return (
    <>
      {/* 1. Dos empresas, la misma crisis */}
      <section className="contenedor py-16 sm:py-24">
        <p className="eyebrow">Primero, el problema</p>
        <h2 className="titulo mt-4 max-w-3xl">
          Dos empresas.{" "}
          <span className="text-punto">La misma crisis.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-gris">
          Para entender de qué va a hablar la Dra. Lamas, empieza aquí. Las dos
          dicen ser socialmente responsables; la diferencia está en{" "}
          <span className="font-semibold text-tinta underline decoration-punto decoration-[3px] underline-offset-4">
            dónde vive esa responsabilidad
          </span>
          .
        </p>
        <div
          className="mt-10 inline-flex rounded-full bg-papel p-1 ring-1 ring-tinta/15"
          role="group"
          aria-label="Momento"
        >
          {[
            { valor: false, texto: "Antes de la crisis" },
            { valor: true, texto: "Llegó la crisis" },
          ].map((o) => (
            <button
              key={o.texto}
              type="button"
              aria-pressed={crisis === o.valor}
              onClick={() => setCrisis(o.valor)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                crisis === o.valor
                  ? o.valor
                    ? "bg-punto text-papel"
                    : "bg-tinta text-papel"
                  : "text-tinta"
              }`}
            >
              {o.texto}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-y-3">
          {(["a", "b"] as const).map((lado) => {
            const consciente = lado === "b";
            return (
              <div
                key={lado}
                className={`rounded-3xl p-6 sm:p-8 md:row-span-5 md:grid md:grid-rows-subgrid ${consciente ? "bg-tinta text-papel" : "bg-papel ring-1 ring-tinta/10"}`}
              >
                <p
                  className={`text-sm font-semibold tracking-wide uppercase ${consciente ? "text-papel/60" : "text-gris"}`}
                >
                  {consciente
                    ? "Empresa B · la integra a su operación"
                    : "Empresa A · la trata como gasto aparte"}
                </p>
                <ul className="mt-5 space-y-3 md:contents md:space-y-0">
                  {filas.map((f) => (
                    <li
                      key={f.tema}
                      className={`rounded-2xl px-4 py-3 ${consciente ? "bg-papel/10" : "bg-crema"}`}
                    >
                      <p
                        className={`text-xs font-semibold ${consciente ? "text-papel/60" : "text-gris"}`}
                      >
                        {f.tema}
                      </p>
                      <p className="mt-1">
                        {crisis ? f[lado].despues : f[lado].antes}
                      </p>
                    </li>
                  ))}
                </ul>
                <p
                  className={`mt-5 rounded-2xl px-4 py-3 font-display md:mt-2 text-lg font-bold ${
                    !crisis
                      ? consciente
                        ? "bg-papel/10"
                        : "bg-crema"
                      : consciente
                        ? "bg-trazo text-tinta"
                        : "bg-punto/10 text-punto-oscuro"
                  }`}
                >
                  Margen bruto:{" "}
                  {!crisis
                    ? "parecido al de la otra"
                    : consciente
                      ? "protegido"
                      : "se estrecha"}
                </p>
              </div>
            );
          })}
        </div>
        <p className="mt-5 text-xs text-gris">
          Ejemplo ilustrativo. Los datos reales los presentará la Dra. Lamas en
          el webinar.
        </p>

        <p className="mt-12 font-display text-2xl font-bold sm:text-3xl">
          Suena lógico. ¿Pero es solo una suposición?{" "}
          <span className="text-gris lg:block">
            Eso es justo lo que la Dra. Lamas responderá con datos.
          </span>
        </p>
      </section>

      {/* 2. La evidencia: se anuncia, no se revela */}
      <section className="bg-tinta py-16 text-papel sm:py-24">
        <div className="contenedor">
          <p className="eyebrow">Luego, la evidencia</p>
          <h2 className="titulo mt-4 max-w-3xl">
            No es una suposición: son cinco años de datos
            <span className="text-punto">.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-papel/70">
            En el webinar verás cómo le fue a las empresas con capitalismo
            consciente frente a los modelos tradicionales,{" "}
            <strong className="text-papel">año por año</strong>, incluso en el
            desplome de 2020.
          </p>

          <ol className="mt-12 grid grid-cols-5 gap-2 sm:gap-4">
            {anios.map((a) => {
              const covid = a === "2020";
              return (
                <li
                  key={a}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <div
                    className={`flex h-28 w-full items-center justify-center rounded-2xl sm:h-40 ${
                      covid ? "bg-punto" : "bg-papel/10 ring-1 ring-papel/15"
                    }`}
                  >
                    <span
                      className={`font-display text-3xl font-bold sm:text-5xl ${covid ? "text-papel" : "text-papel/40"}`}
                    >
                      ?
                    </span>
                  </div>
                  <span
                    className={`text-sm ${covid ? "font-semibold" : "text-papel/60"}`}
                  >
                    {a}
                  </span>
                  {covid && (
                    <span className="-mt-2 text-xs leading-tight text-punto">
                      Crisis de COVID
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-lg text-papel/70">
            Los números se revelan en vivo, el 12 de enero.{" "}
            <strong className="text-papel">
              Y te los explica una investigadora.
            </strong>
          </p>
        </div>
      </section>
    </>
  );
}
