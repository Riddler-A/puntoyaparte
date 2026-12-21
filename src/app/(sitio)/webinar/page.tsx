import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Punto, TituloSeccion } from "@/components/secciones";
import { BarraFila, BarraFilaCargando } from "@/components/webinar/barra-fila";
import { RegistroFila } from "@/components/webinar/registro-fila";
import { ponentePrincipal as pp, webinar } from "@/lib/webinar";

export const metadata: Metadata = {
  title: `${pp.tituloCorto}: ${pp.nombre} · Webinar gratis`,
  description: `${pp.subtitulo}. Webinar gratuito en línea, martes 12 de enero, 9:00 a 10:30 a. m. (hora de Guadalajara). Cupo limitado.`,
  openGraph: {
    title: `${pp.tituloCorto}. ${pp.subtitulo}`,
    description: "Webinar gratuito con la Dra. Patricia Lamas · Martes 12 de enero · 9:00 a. m. (GDL) · En línea · Cupo 100",
  },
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
    respuesta: `En el orden en que se registran. Hay ${webinar.cupoEnVivo} lugares en vivo por sesión. Si se llenan, puedes quedar en lista de espera con la grabación. La barra muestra el número real de lugares tomados.`,
  },
  {
    pregunta: "¿Qué es la charla previa?",
    respuesta:
      "Quince minutos antes de empezar, los primeros 10 lugares de la fila platican en salas pequeñas de 5 personas con otros dueños y directivos.",
  },
  {
    pregunta: "¿Y si no puedo asistir?",
    respuesta:
      "Registrarte te asegura tu lugar y el enlace en tu correo. Los lugares 1 a 120 reciben además la grabación por correo.",
  },
  {
    pregunta: "¿Cómo entro a la videollamada?",
    respuesta:
      "Al registrarte te enviamos la confirmación por correo y, antes de la sesión, el enlace de la videollamada y un recordatorio. Revisa también tu carpeta de spam.",
  },
];

export default function PaginaWebinar() {
  return (
    <>
      <section className="relative overflow-hidden bg-tinta text-papel">
        <Punto className="-top-36 -right-40 size-64 sm:top-auto sm:-right-24 sm:-bottom-32 sm:size-[28rem]" />
        <div className="contenedor relative py-16 sm:py-24">
          <p className="eyebrow">Webinar gratuito · en línea · cupo {webinar.cupoEnVivo}</p>
          <h1 className="mt-6 max-w-3xl font-display text-6xl leading-[0.95] font-bold tracking-tight text-balance sm:text-8xl">
            {pp.tituloCorto.toLowerCase()}
            <span className="text-punto">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-papel/80 sm:text-2xl">{pp.subtitulo}.</p>
          <p className="mt-6 text-papel/70">
            Con <strong className="text-papel">{pp.nombre}</strong> · {pp.credencial}
          </p>
          <p className="mt-6 inline-block rounded-full border border-papel/25 px-4 py-2 text-sm">
            Martes 12 de enero de 2027 · 9:00 a 10:30 a. m.
            <span className="text-papel/60"> · hora de Guadalajara</span>
          </p>
          <br />
          <a href="#fila" className="boton-primario mt-10 px-8 py-4 text-base">
            Aparta tu lugar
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
          <TituloSeccion eyebrow="Qué vas a llevarte" titulo="La responsabilidad social también es una decisión financiera." />
          <p className="mt-6 max-w-2xl text-lg text-gris">{pp.descripcion}</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {pp.temas.map((t, i) => (
              <li key={t.titulo} className="rounded-3xl bg-crema p-6">
                <p className="font-display text-sm font-bold text-punto">0{i + 1}</p>
                <h3 className="mt-4 font-display text-xl font-bold">{t.titulo}</h3>
                <p className="mt-2 text-gris">{t.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-gris">La charla dura 60 minutos, con diagnóstico rápido y espacio para tus preguntas. La sesión está reservada de 9:00 a 10:30.</p>
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start">
          <span className="block size-40 overflow-hidden rounded-full ring-8 ring-punto sm:size-48">
            <Image
              src="/ponentes/patricia-lamas.jpg"
              alt="Dra. Patricia Lamas"
              width={400}
              height={400}
              className="size-full object-cover"
            />
          </span>
          <div>
            <p className="eyebrow">Quién la imparte</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{pp.nombre}</h2>
            <p className="mt-4 max-w-2xl text-gris">{pp.bio}</p>
            <p className="mt-6 max-w-2xl text-xl italic">“{pp.cita}”</p>
          </div>
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24">
        <TituloSeccion eyebrow="Mientras llega el webinar" titulo="Dos herramientas gratis para ir calentando motores." />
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
