// Medición con la etiqueta de Google (Google tag) de la propiedad de GA4.
// El ID empieza con GTM- pero no es un contenedor de Tag Manager: se administra desde GA4.
export const googleTagId = "GTM-NWQK8NKL";

// Eventos que el sitio manda a GA4 (nombres recomendados por GA4):
// - generate_lead: invitación aceptada o solicitud enviada (con `formulario`)
// - begin_checkout: empezó la compra de boletos (con `value` y `currency`)
//
// Los mismos eventos se mandan al píxel de Meta (si está cargado, es decir, solo en producción):
// - generate_lead con formulario "fila_webinar" -> CompleteRegistration (registro al webinar)
// - cualquier otro generate_lead -> Lead
// - begin_checkout -> InitiateCheckout
// - fila_inicio -> FilaInicio (evento personalizado: empezó el registro a la fila)
export function evento(nombre: string, datos: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const ventana = window as Window & { dataLayer?: unknown[] };
  const capa = (ventana.dataLayer ??= []);
  // Igual que gtag(): la etiqueta de Google espera el objeto `arguments`, no un arreglo.
  (function (..._comando: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    capa.push(arguments);
  })("event", nombre, datos);
  eventoMeta(nombre, datos);
}

type Fbq = (accion: "track" | "trackCustom", nombre: string, datos?: Record<string, unknown>) => void;

function eventoMeta(nombre: string, datos: Record<string, unknown>) {
  const fbq = (window as Window & { fbq?: Fbq }).fbq;
  if (!fbq) return;
  // A Meta solo van datos que no identifican a nadie (por ejemplo, no el `invitado` de la carta).
  const { invitado: _invitado, ...datos_ } = datos;
  datos = datos_;
  if (nombre === "generate_lead") {
    fbq("track", datos.formulario === "fila_webinar" ? "CompleteRegistration" : "Lead", datos);
  } else if (nombre === "begin_checkout") {
    fbq("track", "InitiateCheckout", datos);
  } else if (nombre === "fila_inicio") {
    fbq("trackCustom", "FilaInicio", datos);
  }
}
