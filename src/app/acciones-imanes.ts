"use server";

import { z } from "zod";
import { edicion } from "@/lib/evento";
import { avisoInterno, correoResultado, enviar } from "@/lib/correo";
import { guardar } from "@/lib/datos";
import {
  opcionesTamanoRadiografia,
  puntuar,
  titularesRadiografia,
  type Puntuacion,
} from "@/lib/radiografia";
import {
  calcularRotacion,
  opcionesRetoEquipo,
  pesos,
  titularesRotacion,
  type Calculo,
} from "@/lib/rotacion";

export type Herramienta = "radiografia" | "costo_rotacion";

export type ResultadoIman =
  | { herramienta: "radiografia"; puntuacion: Puntuacion }
  | { herramienta: "costo_rotacion"; calculo: Calculo };

export type EstadoIman = {
  ok: boolean;
  mensaje: string;
  errores?: Record<string, string[] | undefined>;
  valores?: Record<string, string>;
  resultado?: ResultadoIman;
};

const telefonoValido = (v: string) => {
  const digitos = v.replace(/\D/g, "");
  return digitos.length === 10 || (digitos.length === 12 && digitos.startsWith("52"));
};

function esquemaContacto(opciones: string[]) {
  return z.object({
    nombre: z.string().trim().min(2, "Escribe tu nombre.").max(120),
    email: z.email("Escribe un correo válido."),
    telefono: z.string().refine(telefonoValido, { error: "Escribe un teléfono de 10 dígitos." }),
    pregunta_extra: z.string().refine((v) => opciones.includes(v), { error: "Elige una opción." }),
    whatsapp_ok: z.boolean(),
    acepta_privacidad: z.literal("on", { error: "Necesitamos tu autorización para continuar." }),
  });
}

const esquemaRadiografia = z.object({
  respuestas: z.array(z.number().int().min(1).max(5)).length(12),
});

const esquemaRotacion = z.object({
  salidas: z.number().int().min(0).max(100000),
  sueldo: z.number().positive().max(10_000_000),
  semanasCubrir: z.number().min(0).max(104),
  semanasRendir: z.number().min(0).max(104),
  costoReclutar: z.number().min(0).nullable(),
  total: z.number().int().min(1).nullable(),
  supuestos: z.object({
    prestaciones: z.number().min(1).max(2),
    parteCubierta: z.number().min(0).max(1),
    rendimientoCurva: z.number().min(0).max(1),
    horasCapacitacion: z.number().min(0).max(200),
    horasSemana: z.number().min(1).max(100),
  }),
});

function valoresDe(formData: FormData) {
  const valores: Record<string, string> = {};
  formData.forEach((v, k) => {
    if (typeof v === "string" && !k.startsWith("$ACTION")) valores[k] = v.trim();
  });
  return valores;
}

const lineasRadiografia = (p: Puntuacion) => {
  const debiles = p.pilares.filter((x) => p.debiles.includes(x.id));
  return [
    "Tu radiografía de los cuatro pilares:",
    ...p.pilares.map((x) => `${x.nombre}: ${x.puntaje} de 100 (${x.nivel})`),
    "",
    `Pilar a revisar primero: ${debiles.map((x) => x.nombre).join(" y ")}.`,
    ...debiles.map((x) => x.texto),
    "",
    "Preguntas para tu próxima junta directiva:",
    ...p.preguntasJunta.map((q) => `• ${q}`),
    "",
    "Saber dónde está el desequilibrio es el primer paso. En el webinar conversamos cómo corregirlo sin descuidar los otros tres pilares.",
  ];
};

const lineasRotacion = (c: Calculo) => [
  `Costo anual estimado: ${pesos(c.anual)}.`,
  `Costo por cada salida: ${pesos(c.porSalida)}.`,
  ...c.partidas.map((x) => `• ${x.nombre}: ${pesos(x.monto)}`),
  ...(c.rotacion === null ? [] : [`Rotación voluntaria: ${c.rotacion}% (con el total de colaboradores que diste).`]),
  "",
  "Es una estimación con los datos que diste y supuestos que puedes ajustar. No es asesoría financiera ni una promesa de ahorro.",
];

export async function enviarIman(_previo: EstadoIman, formData: FormData): Promise<EstadoIman> {
  const valores = valoresDe(formData);
  const herramienta = valores.herramienta as Herramienta;
  if (herramienta !== "radiografia" && herramienta !== "costo_rotacion") {
    return { ok: false, mensaje: "Esta herramienta no está disponible. Recarga la página." };
  }

  const opciones = herramienta === "radiografia" ? opcionesTamanoRadiografia : opcionesRetoEquipo;
  const contacto = esquemaContacto(opciones).safeParse({
    ...valores,
    whatsapp_ok: valores.whatsapp_ok === "on",
    acepta_privacidad: valores.acepta_privacidad,
  });
  if (!contacto.success) {
    return {
      ok: false,
      mensaje: "Revisa los campos marcados.",
      errores: z.flattenError(contacto.error).fieldErrors,
      valores,
    };
  }

  let crudo: unknown = null;
  try {
    crudo = JSON.parse(valores.datos ?? "null");
  } catch {
    crudo = null;
  }

  const { nombre, email, telefono: telefonoCrudo, pregunta_extra, whatsapp_ok } = contacto.data;
  const telefono = telefonoCrudo.replace(/\D/g, "").slice(-10);
  const titulares = herramienta === "radiografia" ? titularesRadiografia : titularesRotacion;
  const titular = titulares[Number(valores.titular)] ?? titulares[0];

  let resultado: ResultadoIman;
  let datosGuardar: string;
  if (herramienta === "radiografia") {
    const datos = esquemaRadiografia.safeParse(crudo);
    if (!datos.success) return { ok: false, mensaje: "Faltan respuestas. Vuelve a empezar la radiografía.", valores };
    resultado = { herramienta, puntuacion: puntuar(datos.data.respuestas) };
    datosGuardar = JSON.stringify(datos.data.respuestas);
  } else {
    const datos = esquemaRotacion.safeParse(crudo);
    if (!datos.success) return { ok: false, mensaje: "Revisa los datos de la calculadora. Vuelve a empezar.", valores };
    resultado = { herramienta, calculo: calcularRotacion(datos.data) };
    datosGuardar = JSON.stringify(datos.data);
  }

  const { error } = guardar("imanes", {
    herramienta,
    nombre,
    email: email.toLowerCase(),
    telefono,
    pregunta_extra,
    whatsapp_ok: whatsapp_ok ? "sí" : "no",
    titular,
    datos: datosGuardar,
    resultado: JSON.stringify(resultado),
    edicion: edicion.anio,
  });

  if (error?.code === "duplicado") {
    return {
      ok: true,
      mensaje: "Ya tenemos un registro con este correo para esta herramienta. Este es tu resultado.",
      resultado,
    };
  }
  if (error) {
    console.error("enviarIman", error);
    return { ok: false, mensaje: "No pudimos registrar tu respuesta. Intenta de nuevo en unos minutos.", valores };
  }

  const asunto =
    herramienta === "radiografia" ? "Tu radiografía de los cuatro pilares" : "Tu cálculo del costo de rotación";
  const lineas = resultado.herramienta === "radiografia" ? lineasRadiografia(resultado.puntuacion) : lineasRotacion(resultado.calculo);
  await enviar(correoResultado(email.toLowerCase(), nombre, asunto, lineas));

  const aviso = avisoInterno("Herramienta", {
    herramienta,
    nombre,
    email: email.toLowerCase(),
    telefono,
    "pregunta extra": pregunta_extra,
    whatsapp: whatsapp_ok ? "sí" : "no",
  });
  if (aviso) await enviar(aviso);

  return {
    ok: true,
    mensaje: `Gracias, ${nombre}. Te enviamos el resultado a ${email.toLowerCase()}.`,
    resultado,
  };
}
