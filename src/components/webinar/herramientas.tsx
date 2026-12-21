import Link from "next/link";
import { TituloSeccion } from "@/components/secciones";

// Sección de las dos herramientas gratuitas (imanes). Se quitó de /webinar para dejar un solo llamado a la acción
// ("Entra a la fila"); queda guardada aquí hasta decidir dónde va. Las páginas /radiografia y /costo-de-rotacion siguen activas.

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
    texto:
      "Estima con tus números cuánto le cuesta a tu empresa cada renuncia.",
  },
];

export function Herramientas() {
  return (
    <>
      {/* Herramientas */}
      <section className="bg-papel py-16 sm:py-24">
        <div className="contenedor">
          <TituloSeccion
            eyebrow="Mientras llega la fecha"
            titulo="Dos herramientas gratis para empezar."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {herramientas.map((h) => (
              <Link
                key={h.href}
                href={h.href}
                className="group rounded-3xl bg-crema p-7 ring-1 ring-tinta/10 transition-colors hover:ring-punto"
              >
                <p className="eyebrow">{h.eyebrow}</p>
                <h3 className="mt-4 font-display text-2xl font-bold">
                  {h.titulo}
                </h3>
                <p className="mt-3 text-gris">{h.texto}</p>
                <p className="mt-6 text-sm font-semibold group-hover:text-punto">
                  Empezar →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
