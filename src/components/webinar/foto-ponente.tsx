import Image from "next/image";
import type { Ponente } from "@/lib/webinar";

// Foto del ponente; mientras no haya foto, muestra sus iniciales.
export function FotoPonente({ ponente, sizes }: { ponente: Ponente | null; sizes: string }) {
  if (ponente?.foto) {
    return <Image src={ponente.foto} alt={ponente.nombre} fill sizes={sizes} className="object-cover object-[50%_15%]" />;
  }
  return (
    <div className="flex h-full items-center justify-center">
      <span aria-hidden className="font-display text-7xl font-bold text-papel/90 sm:text-8xl">
        {ponente?.iniciales ?? "?"}
        <span className="text-punto">.</span>
      </span>
    </div>
  );
}
