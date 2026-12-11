import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Punto, TituloSeccion } from "@/components/secciones";
import { BarraFila, BarraFilaCargando } from "@/components/webinar/barra-fila";
import { RegistroFila } from "@/components/webinar/registro-fila";
import { webinar } from "@/lib/webinar";

export const metadata: Metadata = {
  title: "Webinar gratis",
  description: webinar.descripcion,
};

const herramientas = [
  {
    href: "/radiografia",
    eyebrow: "6 minutos",
    titulo: "Radiografía de los cuatro pilares",
    texto: "Doce preguntas para ver qué pilar sostiene menos a tu empresa hoy.",
  },
  {
    href: "/costo-de-rotacion",
    eyebrow: "5 minutos",
    titulo: "Lo que cuesta que alguien se vaya",
    texto: "Estima con tus números cuánto le cuesta a tu empresa cada renuncia.",
  },
];

const preguntas = [
  {
    pregunta: "¿Cuánto cuesta?",
    respuesta: "Nada. El webinar es gratis; solo necesitas un lugar en la fila.",
  },
  {
    pregunta: "¿Cómo se asignan los lugares?",
    respuesta: `En el orden en que se registran. Cada sesión tiene cupo para ${webinar.cupoPorSesion} personas y la barra muestra el número real de lugares tomados.`,
  },
  {
    pregunta: "¿Qué es la charla previa?",
    respuesta:
      "Quince minutos antes de empezar, los primeros lugares de la fila platican en salas pequeñas de 5 personas con otros dueños y directivos.",
  },
  {
    pregunta: "¿Y si no puedo asistir?",
    respuesta:
      "Hay dos fechas con el mismo contenido. Además, los lugares 1 a 120 reciben la grabación por correo.",
  },
];

export default function PaginaWebinar() {
  return (
    <>
      <section className="relative overflow-hidden bg-tinta text-papel">
        <Punto className="-top-36 -right-40 size-64 sm:top-auto sm:-right-24 sm:-bottom-32 sm:size-[28rem]" />
        <div className="contenedor relative py-16 sm:py-24">
          <p className="eyebrow">Webinar gratis · en línea</p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.98] font-bold tracking-tight text-balance sm:text-7xl">
            {webinar.encabezado}
            <span className="text-punto">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-papel/70">{webinar.descripcion}</p>
          <ul className="mt-8 flex flex-wrap gap-3 text-sm">
            {webinar.sesiones.map((s) => (
              <li key={s.id} className="rounded-full border border-papel/25 bg-tinta px-4 py-2">
                {s.etiqueta}
                <span className="text-papel/60"> · {s.hora ?? "hora por confirmar"}</span>
              </li>
            ))}
          </ul>
          <a href="#fila" className="boton-primario mt-10 px-8 py-4 text-base">
            Entra a la fila
          </a>
        </div>
      </section>

      <section id="fila" className="contenedor scroll-mt-20 py-16 sm:py-24">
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

      <section className="bg-papel py-16 sm:py-24">
        <div className="contenedor">
          <TituloSeccion eyebrow="Qué vamos a conversar" titulo="Una conversación para pensar tu empresa a largo plazo." />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {webinar.temas.map((t, i) => (
              <li key={t} className="rounded-3xl bg-crema p-6">
                <p className="font-display text-sm font-bold text-punto">0{i + 1}</p>
                <p className="mt-4 text-lg">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24">
        <TituloSeccion eyebrow="Mientras llega la fecha" titulo="Dos herramientas gratis para empezar." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {herramientas.map((h) => (
            <Link
              key={h.href}
              href={h.href}
              className="group rounded-3xl bg-papel p-7 ring-1 ring-tinta/10 transition-colors hover:ring-punto"
            >
              <p className="eyebrow">{h.eyebrow}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{h.titulo}</h3>
              <p className="mt-3 text-gris">{h.texto}</p>
              <p className="mt-6 text-sm font-semibold group-hover:text-punto">Empezar →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-papel py-16 sm:py-24">
        <div className="contenedor max-w-3xl">
          <TituloSeccion eyebrow="Preguntas" titulo="Lo que nos suelen preguntar." />
          <dl className="mt-10 divide-y divide-tinta/10">
            {preguntas.map((p) => (
              <div key={p.pregunta} className="py-5">
                <dt className="font-display text-xl font-semibold">{p.pregunta}</dt>
                <dd className="mt-2 text-gris">{p.respuesta}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
