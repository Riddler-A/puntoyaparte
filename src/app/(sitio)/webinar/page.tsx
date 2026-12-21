import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Punto, TituloSeccion } from "@/components/secciones";
import { BarraFila, BarraFilaCargando } from "@/components/webinar/barra-fila";
import { FotoPonente } from "@/components/webinar/foto-ponente";
import { ProgresoFila, ProgresoFilaCargando } from "@/components/webinar/progreso-fila";
import { RegistroFila } from "@/components/webinar/registro-fila";
import { webinar, type Sesion } from "@/lib/webinar";

// Vista previa al compartir /webinar: la misma imagen del webinar del 12 de enero (la que se promueve hoy).
const imagenCompartir = [
  { url: "/ponentes/compartir-enero-12.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Webinar gratis de Punto y Aparte" },
];

export const metadata: Metadata = {
  title: "Webinar gratis",
  description: webinar.descripcion,
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Punto y Aparte",
    url: "/webinar",
    title: "Webinar gratis · Punto y Aparte",
    description: webinar.descripcion,
    images: imagenCompartir,
  },
  twitter: { card: "summary_large_image", title: "Webinar gratis", description: webinar.descripcion, images: imagenCompartir },
};

const preguntas = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta: "Nada. Los webinars son gratis; solo necesitas un lugar en la fila.",
  },
  {
    pregunta: "¿Los dos webinars son iguales?",
    respuesta: `No. Cada fecha tiene un tema distinto. Los primeros ${webinar.lugaresDobleAcceso} lugares de la fila entran a los dos; los demás eligen uno al registrarse.`,
  },
  {
    pregunta: "¿Cómo se asignan los lugares?",
    respuesta: `En el orden en que se registran. Cada webinar tiene cupo para ${webinar.cupoEnVivo} personas y la barra muestra el número real de lugares tomados.`,
  },
  {
    pregunta: "¿Qué es la charla previa?",
    respuesta:
      "Quince minutos antes de empezar, los primeros lugares de la fila platican en salas pequeñas de 5 personas con otros dueños y directivos.",
  },
  {
    pregunta: "¿Y si no puedo conectarme?",
    respuesta: "Los lugares 1 a 120 reciben la grabación por correo.",
  },
];

function TarjetaPonente({ sesion }: { sesion: Sesion }) {
  const p = sesion.ponente;
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-crema ring-1 ring-tinta/10">
      <div className="relative aspect-[4/3] bg-tinta">
        <FotoPonente ponente={p} sizes="(min-width: 768px) 50vw, 100vw" />
        <p className="absolute bottom-4 left-4 rounded-full bg-tinta/85 px-4 py-1.5 text-sm text-papel">
          <span className="font-semibold">{sesion.corta}</span>
          {sesion.hora && <span className="text-papel/70"> · {sesion.hora}</span>}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="font-display text-2xl leading-tight font-bold text-balance">
          {sesion.titulo ?? "Tema por anunciar"}
        </h3>
        {p && (
          <p className="mt-3 font-semibold">
            {p.corto}
            <span className="block text-sm font-normal text-gris">{p.credenciales}</span>
          </p>
        )}
        <p className="mt-4 flex-1 text-gris">{sesion.resumen}</p>
        <Link
          href={`/webinar/${sesion.id}`}
          className="boton mt-6 self-start bg-tinta px-7 py-3.5 text-base text-papel hover:bg-tinta/85"
        >
          Saber más <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}

export default function PaginaWebinar() {
  return (
    <>
      {/* Hero general: corto, para que la fila se vea sin bajar */}
      <section className="relative overflow-hidden bg-tinta text-papel">
        <Punto className="max-sm:hidden sm:-top-48 sm:-right-24 sm:size-96" />
        <div className="contenedor relative grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
          <div>
            <p className="eyebrow">Dos webinars gratis · en línea</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.02] font-bold tracking-tight text-balance sm:text-5xl">
              {webinar.encabezado}
              <span className="text-punto">.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-papel/70">{webinar.descripcion}</p>
            <a href="#fila" className="boton-primario mt-7 px-10 py-4 text-base">
              Entra a la fila
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {webinar.sesiones.map((s) => {
              const [dia, mes] = s.corta.split(" de ");
              return (
                <li key={s.id} className="flex items-center gap-4 rounded-2xl bg-tinta p-4 ring-1 ring-papel/25">
                  <span className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-papel text-tinta">
                    <span className="font-display text-3xl leading-none font-bold">{dia}</span>
                    <span className="mt-0.5 text-xs font-semibold tracking-wide uppercase">{mes.slice(0, 3)}</span>
                  </span>
                  <span>
                    <span className="block font-semibold">
                      {s.etiqueta.split(" ")[0]} · {s.hora ?? "hora por confirmar"}
                    </span>
                    {s.ponente && <span className="block text-sm text-papel/70">Con {s.ponente.corto}</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Fila con urgencia real y registro en tarjetas */}
      <section id="fila" className="contenedor scroll-mt-20 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Suspense fallback={<BarraFilaCargando />}>
            <BarraFila />
          </Suspense>
          <div>
            <h2 className="mb-6 font-display text-3xl font-bold">Aparta tu lugar</h2>
            <RegistroFila />
          </div>
        </div>
      </section>

      {/* Ponentes: una tarjeta por webinar */}
      <section className="bg-papel py-16 sm:py-24">
        <div className="contenedor">
          <TituloSeccion eyebrow="Qué vamos a conversar" titulo="Dos webinars, dos ponentes." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {webinar.sesiones.map((s) => (
              <TarjetaPonente key={s.id} sesion={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="contenedor max-w-3xl py-16 sm:py-24">
        <TituloSeccion eyebrow="Preguntas" titulo="Lo que nos suelen preguntar." />
        <dl className="mt-10 divide-y divide-tinta/10">
          {preguntas.map((p) => (
            <div key={p.pregunta} className="py-5">
              <dt className="font-display text-xl font-semibold">{p.pregunta}</dt>
              <dd className="mt-2 text-gris">{p.respuesta}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Cierre: de vuelta a la fila */}
      <section className="border-t border-tinta/10 bg-papel">
        <div className="contenedor grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-4">Ahora te toca a ti</p>
            <h2 className="titulo max-w-2xl">Aparta tu lugar en la fila.</h2>
            <p className="mt-4 max-w-xl text-lg text-gris">
              Es gratis. Entre más pronto entres, más beneficios te tocan.
            </p>
          </div>
          <div className="rounded-3xl bg-crema p-6 ring-1 ring-tinta/10 sm:p-8">
            <Suspense fallback={<ProgresoFilaCargando />}>
              <ProgresoFila />
            </Suspense>
            <a href="#fila" className="boton-primario mt-6 w-full px-8 py-4 text-base">
              Entra a la fila
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
