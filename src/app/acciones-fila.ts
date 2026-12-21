"use server";

import { z } from "zod";
import { avisoInterno, correoFila, enviar } from "@/lib/correo";
import { DOBLE, registrarEnFila } from "@/lib/fila";
import { sitioUrl } from "@/lib/evento";
import { enlaceCalendarioSesion, textoSesion, tramoDe, webinar } from "@/lib/webinar";

export type EstadoFila = {
  ok: boolean;
  mensaje: string;
  errores?: Record<string, string[] | undefined>;
  valores?: Record<string, string>;
  lugar?: number;
  sesiones?: string[];
  // Un botón de Google Calendar por cada webinar que le toca.
  calendario?: { etiqueta: string; url: string }[];
  beneficios?: string[];
  yaRegistrado?: boolean;
};

const telefonoValido = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length === 10 || (d.length === 12 && d.startsWith("52"));
};

const esquema = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre.").max(120),
  email: z.email("Escribe un correo válido."),
  telefono: z.string().refine(telefonoValido, { error: "Escribe un teléfono de 10 dígitos." }),
  giro: z.string().trim().min(2, "Cuéntanos a qué se dedica tu empresa.").max(200),
  sesion: z.string().refine((v) => webinar.sesiones.some((s) => s.id === v), { error: "Elige una sesión." }),
  whatsapp_ok: z.boolean(),
  acepta_privacidad: z.literal("on", { error: "Necesitamos tu autorización para continuar." }),
});

function valoresDe(formData: FormData) {
  const valores: Record<string, string> = {};
  formData.forEach((v, k) => {
    if (typeof v === "string" && !k.startsWith("$ACTION")) valores[k] = v.trim();
  });
  return valores;
}

export async function entrarALaFila(_previo: EstadoFila, formData: FormData): Promise<EstadoFila> {
  const valores = valoresDe(formData);
  const r = esquema.safeParse({
    ...valores,
    whatsapp_ok: valores.whatsapp_ok === "on",
    acepta_privacidad: valores.acepta_privacidad,
  });
  if (!r.success) {
    return { ok: false, mensaje: "Revisa los datos marcados.", errores: z.flattenError(r.error).fieldErrors, valores };
  }

  const email = r.data.email.toLowerCase();
  const telefono = r.data.telefono.replace(/\D/g, "").slice(-10);

  let resultado;
  try {
    resultado = registrarEnFila({ ...r.data, email, telefono });
  } catch (e) {
    console.error("entrarALaFila", e instanceof Error ? e.message : e);
    return { ok: false, mensaje: "No pudimos registrarte. Intenta de nuevo en unos minutos.", valores };
  }

  if (!resultado.ok) {
    if (resultado.motivo === "sesion-llena") {
      return {
        ok: false,
        mensaje: "Esa sesión ya se llenó. Elige la otra fecha para conservar tu lugar.",
        errores: { sesion: ["Esta sesión ya no tiene lugares."] },
        valores,
      };
    }
    return { ok: false, mensaje: "La fila ya está completa. Escríbenos y te avisamos si se abre otra sesión.", valores };
  }

  const suyas = webinar.sesiones.filter((s) => resultado.sesion === DOBLE || s.id === resultado.sesion);
  const sesiones = suyas.map(textoSesion);
  const calendario = suyas.flatMap((s) => {
    const url = enlaceCalendarioSesion(s, sitioUrl);
    return url ? [{ etiqueta: s.corta, url }] : [];
  });
  const beneficios = tramoDe(resultado.lugar).beneficios;

  if (resultado.nuevo) {
    await enviar(correoFila(email, r.data.nombre, resultado.lugar, sesiones, beneficios, calendario));
    const aviso = avisoInterno("Fila del webinar", {
      nombre: r.data.nombre,
      email,
      telefono,
      giro: r.data.giro,
      lugar: String(resultado.lugar),
      sesion: resultado.sesion,
      whatsapp: r.data.whatsapp_ok ? "sí" : "no",
    });
    if (aviso) await enviar(aviso);
  }

  return {
    ok: true,
    mensaje: resultado.nuevo
      ? `Te enviamos la confirmación a ${email}.`
      : `Ya estabas en la fila con ${email}. Conservas tu lugar.`,
    lugar: resultado.lugar,
    sesiones,
    calendario,
    beneficios,
    yaRegistrado: !resultado.nuevo,
  };
}
