import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createElement, Suspense, type ComponentType } from "react";
import { FotoPonente } from "@/components/webinar/foto-ponente";
import { ProgresoFila, ProgresoFilaCargando } from "@/components/webinar/progreso-fila";
import { Resaltado } from "@/components/webinar/resaltado";
import { TemaPatricia } from "@/components/webinar/tema-patricia";
import { webinar } from "@/lib/webinar";

// Detalle de un solo webinar: de qué trata y quién lo imparte.

type Props = { params: Promise<{ sesion: string }> };

// Explicación visual del tema de cada webinar. El que no tenga, muestra solo el resumen.
const temas: Record<string, ComponentType> = { "enero-12": TemaPatricia };

const buscar = (id: string) => webinar.sesiones.find((s) => s.id === id);

export function generateStaticParams() {
  return webinar.sesiones.map((s) => ({ sesion: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = buscar((await params).sesion);
  if (!s) return {};
  const titulo = `Webinar del ${s.corta}${s.ponente ? ` con ${s.ponente.corto}` : ""}`;
  const descripcion = s.titulo ? `${s.titulo}. ${s.etiqueta}, gratis y en línea.` : s.resumen;
  const imagenes = s.imagenCompartir
    ? [{ url: s.imagenCompartir, type: "image/jpeg", width: 1200, height: 630, alt: `${titulo}: ${s.titulo ?? "tema por anunciar"}` }]
    : undefined;
  return {
    title: titulo,
    description: descripcion,
    openGraph: {
      type: "website",
      locale: "es_MX",
      siteName: "Punto y Aparte",
      url: `/webinar/${s.id}`,
      title: `${titulo} · Punto y Aparte`,
      description: descripcion,
      images: imagenes,
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: imagenes,
    },
  };
}

export default function PaginaSesion({ params }: Props) {
  return (
    <Suspense fallback={<section className="min-h-[70vh] bg-tinta" />}>
      <Contenido params={params} />
    </Suspense>
  );
}

async function Contenido({ params }: Props) {
  const s = buscar((await params).sesion);
  if (!s) notFound();
  const p = s.ponente;
  const d = s.detalle;
  const numero = webinar.sesiones.indexOf(s) + 1;
  const [dia, mes] = s.corta.split(" de ");
  const tema = temas[s.id];

  return (
    <>
      {/* Hero claro, distinto al de /webinar: aquí se habla de un solo webinar */}
      <section className="border-b border-tinta/10 bg-papel">
        <div className="contenedor grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <div>
            <Link href="/webinar" className="block w-fit text-sm text-gris hover:text-tinta">
              ← Los dos webinars
            </Link>
            <p className="eyebrow mt-8">
              Webinar {numero} de {webinar.sesiones.length} · gratis y en línea
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
              {s.titulo ?? "Tema por anunciar"}
              <span className="text-punto">.</span>
            </h1>
            {s.subtitulo && (
              <p className="mt-3 font-display text-xl font-semibold text-punto sm:text-2xl">{s.subtitulo}</p>
            )}
            <p className="mt-6 max-w-2xl text-lg text-gris">
              {d ? (
                <>
                  <strong className="font-semibold text-tinta">{d.gancho}</strong> <Resaltado texto={d.enfoque} />
                </>
              ) : (
                s.resumen
              )}
            </p>
          </div>

          {/* Boleto */}
          <div className="rounded-3xl bg-crema ring-1 ring-tinta/10">
            <div className="flex items-center gap-5 p-6 sm:p-8">
              <span className="flex size-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-tinta text-papel">
                <span className="font-display text-4xl leading-none font-bold">{dia}</span>
                <span className="mt-1 text-xs font-semibold tracking-wide uppercase">{mes.slice(0, 3)}</span>
              </span>
              <div>
                <p className="font-semibold">{s.etiqueta}</p>
                <p className="text-sm text-gris">{s.hora ?? "Hora por confirmar"} · hora de Guadalajara</p>
              </div>
            </div>
            {p && (
              <div className="flex items-center gap-4 border-t border-dashed border-tinta/20 px-6 py-5 sm:px-8">
                {p.foto ? (
                  <Image
                    src={p.foto}
                    alt=""
                    width={44}
                    height={44}
                    className="size-11 shrink-0 rounded-full object-cover object-[50%_15%]"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-punto font-display font-bold text-papel"
                  >
                    {p.iniciales}
                  </span>
                )}
                <div>
                  <p className="font-semibold">{p.corto}</p>
                  <p className="text-sm text-gris">{d?.formato ?? p.credenciales}</p>
                </div>
              </div>
            )}
            <div className="border-t border-dashed border-tinta/20 p-6 sm:p-8">
              <Suspense fallback={<ProgresoFilaCargando />}>
                <ProgresoFila />
              </Suspense>
              <Link href="/webinar#fila" className="boton-primario mt-6 w-full px-8 py-4 text-base">
                Entra a la fila
              </Link>
              <p className="mt-3 text-center text-sm text-gris">Gratis · {webinar.cupoPorSesion} lugares por webinar</p>
            </div>
          </div>
        </div>
      </section>

      {tema && createElement(tema)}

      {p && (
        <section className="contenedor py-16 sm:py-24">
          <div className="grid gap-8 md:grid-cols-[18rem_1fr] md:items-start md:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-tinta">
              <FotoPonente ponente={p} sizes="(min-width: 768px) 18rem, 100vw" />
            </div>
            <div className="max-w-2xl">
              <p className="eyebrow">{tema ? "Quién te lo va a contar" : "Quién lo imparte"}</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{p.nombre}</h2>
              <p className="mt-2 text-gris">{p.credenciales}</p>
              <p className="mt-5 text-lg text-gris">{p.semblanza}</p>
              <ul className="mt-6 space-y-2">
                {p.logros.map((l) => (
                  <li key={l} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-punto" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}
      {/* Cierre */}
      <section className="border-t border-tinta/10 bg-papel">
        <div className="contenedor py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-4">Ahora te toca a ti</p>
              <h2 className="titulo max-w-2xl">
                {s.corta}, {s.hora ?? "hora por confirmar"}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-gris">
                {d?.paraQuien ?? "Para dueños y directivos de pequeñas y medianas empresas."} El lugar se aparta en la fila.
              </p>
            </div>
            <div className="rounded-3xl bg-crema p-6 ring-1 ring-tinta/10 sm:p-8">
              <Suspense fallback={<ProgresoFilaCargando />}>
                <ProgresoFila />
              </Suspense>
              <Link href="/webinar#fila" className="boton-primario mt-6 w-full px-8 py-4 text-base">
                Entra a la fila
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
