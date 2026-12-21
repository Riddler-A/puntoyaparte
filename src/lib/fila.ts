import { baseDeDatos } from "@/lib/datos";
import { capacidadFila, webinar } from "@/lib/webinar";

// Fila virtual del webinar. Todos los números salen de la base de datos: nunca se inventan.

export const DOBLE = "ambas";

function ocupadosEn(sesion: string) {
  return (
    baseDeDatos()
      .prepare("SELECT COUNT(*) AS n FROM fila_webinar WHERE sesion = ? OR sesion = ?")
      .get(sesion, DOBLE) as { n: number }
  ).n;
}

export function estadoFila() {
  const total = (baseDeDatos().prepare("SELECT COUNT(*) AS n FROM fila_webinar").get() as { n: number }).n;
  return {
    total,
    capacidad: capacidadFila,
    sesiones: webinar.sesiones.map((s) => {
      const ocupados = ocupadosEn(s.id);
      return {
        id: s.id,
        corta: s.corta,
        ocupados,
        disponibles: Math.max(0, webinar.cupoPorSesion - ocupados),
        // Lugares en vivo que se anuncian; después del cupo en vivo, lista de espera con grabación.
        enVivo: Math.max(0, webinar.cupoEnVivo - ocupados),
      };
    }),
  };
}

// ¿Quedó en lista de espera? Es cuando, dentro de su sesión, su posición pasa del cupo en vivo.
export function enListaDeEspera(lugar: number, sesion: string): boolean {
  if (sesion === DOBLE) return false;
  const posicion = (
    baseDeDatos()
      .prepare("SELECT COUNT(*) AS n FROM fila_webinar WHERE (sesion = ? OR sesion = ?) AND lugar <= ?")
      .get(sesion, DOBLE, lugar) as { n: number }
  ).n;
  return posicion > webinar.cupoEnVivo;
}

export type EstadoFila = ReturnType<typeof estadoFila>;

type Registro = { nombre: string; email: string; telefono: string; giro: string; sesion: string; whatsapp_ok: boolean };

export type ResultadoRegistro =
  | { ok: true; lugar: number; sesion: string; nuevo: boolean }
  | { ok: false; motivo: "fila-llena" | "sesion-llena" };

// Asigna el siguiente lugar dentro de una transacción para que dos registros simultáneos no reciban el mismo número.
export function registrarEnFila(r: Registro): ResultadoRegistro {
  const bd = baseDeDatos();
  bd.exec("BEGIN IMMEDIATE");
  try {
    const previo = bd.prepare("SELECT lugar, sesion FROM fila_webinar WHERE email = ?").get(r.email) as
      | { lugar: number; sesion: string }
      | undefined;
    if (previo) {
      bd.exec("COMMIT");
      return { ok: true, lugar: previo.lugar, sesion: previo.sesion, nuevo: false };
    }

    const total = (bd.prepare("SELECT COUNT(*) AS n FROM fila_webinar").get() as { n: number }).n;
    if (total >= capacidadFila) {
      bd.exec("COMMIT");
      return { ok: false, motivo: "fila-llena" };
    }

    const lugar = total + 1;
    const doble = lugar <= webinar.lugaresDobleAcceso && webinar.sesiones.every((s) => ocupadosEn(s.id) < webinar.cupoPorSesion);
    if (!doble && ocupadosEn(r.sesion) >= webinar.cupoPorSesion) {
      bd.exec("COMMIT");
      return { ok: false, motivo: "sesion-llena" };
    }

    const sesion = doble ? DOBLE : r.sesion;
    bd.prepare(
      "INSERT INTO fila_webinar (lugar, sesion, nombre, email, telefono, giro, whatsapp_ok) VALUES (?, ?, ?, ?, ?, ?, ?)",
    ).run(lugar, sesion, r.nombre, r.email, r.telefono, r.giro, r.whatsapp_ok ? "sí" : "no");
    bd.exec("COMMIT");
    return { ok: true, lugar, sesion, nuevo: true };
  } catch (e) {
    bd.exec("ROLLBACK");
    throw e;
  }
}
