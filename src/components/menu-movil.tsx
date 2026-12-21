"use client";

import Link from "next/link";
import { useRef } from "react";
import { edicion } from "@/lib/evento";

// Menú de tres rayitas para celular. Se cierra al elegir una opción, porque el encabezado no se recarga al cambiar de página.
export function MenuMovil() {
  const menu = useRef<HTMLDetailsElement>(null);
  const cerrar = () => menu.current?.removeAttribute("open");

  return (
    <details ref={menu} className="group relative sm:hidden">
      <summary
        aria-label="Abrir menú"
        className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full hover:bg-arena/60 [&::-webkit-details-marker]:hidden"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-6 group-open:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="hidden size-6 group-open:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </summary>
      <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-papel p-2 shadow-lg ring-1 ring-tinta/10">
        <Link
          href={`/${edicion.anio}`}
          onClick={cerrar}
          className="block rounded-xl px-4 py-3 hover:bg-crema"
        >
          Edición {edicion.anio}
        </Link>
        <Link
          href="/webinar"
          onClick={cerrar}
          className="block rounded-xl px-4 py-3 hover:bg-crema"
        >
          Webinar
        </Link>
        <Link
          href="/patrocina"
          onClick={cerrar}
          className="block rounded-xl px-4 py-3 hover:bg-crema"
        >
          Patrocina
        </Link>
      </div>
    </details>
  );
}
