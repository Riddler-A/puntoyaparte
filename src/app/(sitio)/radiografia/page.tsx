import type { Metadata } from "next";
import { Suspense } from "react";
import { Radiografia } from "@/components/imanes/radiografia";
import { titularesRadiografia } from "@/lib/radiografia";

export const metadata: Metadata = {
  title: "Radiografía de tu empresa",
  description: "Doce preguntas para saber qué pilar sostiene menos a tu empresa hoy: rentabilidad, personas, ética y trascendencia.",
};

// Variante del titular: ?t=0, ?t=1 o ?t=2 para la prueba A/B. Sin parámetro se muestra la 0.
async function Contenido({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const pedido = Number((await searchParams).t);
  const indice = Number.isInteger(pedido) && pedido >= 0 && pedido < titularesRadiografia.length ? pedido : 0;
  return (
    <>
      <h1 className="titulo mt-5">{titularesRadiografia[indice]}</h1>
      <p className="mt-6 text-lg text-gris">
        Doce preguntas, una por pantalla. Al final ves qué pilar sostiene menos a tu empresa y qué preguntas llevar a tu
        próxima junta. Te lo enviamos también por correo.
      </p>
      <div className="mt-12">
        <Radiografia titular={indice} />
      </div>
    </>
  );
}

export default function PaginaRadiografia({ searchParams }: PageProps<"/radiografia">) {
  return (
    <section className="contenedor max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Herramienta gratis · 6 minutos</p>
      <Suspense fallback={<div aria-hidden className="mt-5 h-64 rounded-3xl bg-arena/50" />}>
        <Contenido searchParams={searchParams as Promise<{ t?: string }>} />
      </Suspense>
    </section>
  );
}
