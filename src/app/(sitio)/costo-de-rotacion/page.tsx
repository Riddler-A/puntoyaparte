import type { Metadata } from "next";
import { Suspense } from "react";
import { CalculadoraRotacion } from "@/components/imanes/rotacion";
import { titularesRotacion } from "@/lib/rotacion";

export const metadata: Metadata = {
  title: "Costo de la rotación",
  description: "Calcula con tus propios números cuánto le cuesta a tu empresa cada persona que renuncia.",
};

// Variante del titular: ?t=0, ?t=1 o ?t=2 para la prueba A/B. Sin parámetro se muestra la 0.
async function Contenido({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const pedido = Number((await searchParams).t);
  const indice = Number.isInteger(pedido) && pedido >= 0 && pedido < titularesRotacion.length ? pedido : 0;
  return (
    <>
      <h1 className="titulo mt-5">{titularesRotacion[indice]}</h1>
      <p className="mt-6 text-lg text-gris">
        Escribe cuántas personas se fueron, cuánto ganaban y cuánto tarda en cubrirse la vacante. Te damos una estimación
        con tus números; los supuestos puedes ajustarlos.
      </p>
      <div className="mt-12">
        <CalculadoraRotacion titular={indice} />
      </div>
    </>
  );
}

export default function PaginaCostoRotacion({ searchParams }: PageProps<"/costo-de-rotacion">) {
  return (
    <section className="contenedor max-w-3xl py-16 sm:py-24">
      <p className="eyebrow">Herramienta gratis · 5 minutos</p>
      <Suspense fallback={<div aria-hidden className="mt-5 h-64 rounded-3xl bg-arena/50" />}>
        <Contenido searchParams={searchParams as Promise<{ t?: string }>} />
      </Suspense>
    </section>
  );
}
