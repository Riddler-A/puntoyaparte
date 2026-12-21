"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { edicion } from "@/lib/evento";

const sinSuscripcion = () => () => {};

// Botón rojo del encabezado. En las páginas del webinar (y en webinar.punto-y-aparte.com) lleva a la fila,
// para que la página tenga un solo llamado a la acción; en el resto del sitio lleva a los boletos.
export function BotonEncabezado() {
  const ruta = usePathname();
  const subdominio = useSyncExternalStore(
    sinSuscripcion,
    () => window.location.hostname.startsWith("webinar."),
    () => false,
  );

  if (ruta.startsWith("/webinar") || subdominio) {
    return (
      <Link href="/webinar#fila" className="boton-primario px-4 py-2">
        Entra a la fila
      </Link>
    );
  }
  return (
    <Link href={`/${edicion.anio}/boletos`} className="boton-primario px-4 py-2">
      Aparta tu lugar
    </Link>
  );
}
