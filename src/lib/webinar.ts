// Datos del webinar en un solo lugar. Lo que diga "tentativa" o "por confirmar" se cambia aquí
// y el sitio, los correos y la fila se actualizan solos.

export type Sesion = { id: string; etiqueta: string; corta: string; hora: string | null; tentativa: boolean };

export const webinar = {
  titulo: "Webinar Punto y Aparte",
  // Borrador de textos de la landing: falta confirmar el tema exacto con quien imparte el webinar.
  encabezado: "Empresas que prosperan y dejan huella",
  descripcion:
    "Una conversación en línea y gratuita para dueños y directivos sobre capitalismo consciente: qué sostiene a una empresa que crece sin descuidar a su gente, su ética ni su comunidad.",
  temas: [
    "Cómo se ven los cuatro pilares en una empresa mediana de Jalisco.",
    "Dónde suele desequilibrarse una empresa cuando crece.",
    "Qué medir para saber si vas bien, más allá de las ventas.",
  ],
  // Fecha y enlace generales; mientras sean null, el sitio dice "por anunciar".
  fecha: null as string | null,
  enlace: null as string | null,
  // Dos sesiones con el mismo contenido, en hora de Guadalajara.
  sesiones: [
    { id: "enero-12", etiqueta: "Martes 12 de enero de 2027", corta: "12 de enero", hora: "9:00 a 10:30 a. m.", tentativa: false },
    { id: "enero-28", etiqueta: "Jueves 28 de enero de 2027", corta: "28 de enero", hora: "7:00 a 9:00 p. m.", tentativa: false },
  ] as Sesion[],
  // Cupo de registros por sesión. Los primeros lugares de la fila pueden entrar a las dos sesiones.
  cupoPorSesion: 100,
  lugaresDobleAcceso: 10,
};

// Personas distintas que caben en la fila: los de doble acceso ocupan un lugar en cada sesión.
export const capacidadFila = webinar.sesiones.length * webinar.cupoPorSesion - webinar.lugaresDobleAcceso;

// Tramos de la fila. Lo que se promete aquí debe cumplirse: no anunciar beneficios que no existan.
export const tramos = [
  {
    desde: 1,
    hasta: webinar.lugaresDobleAcceso,
    beneficios: [
      "Acceso a las dos sesiones",
      "Charla previa de 15 minutos en salas de 5 personas",
      "Grabación del webinar",
      "Descuento en el boleto de Punto y Aparte 2027",
    ],
  },
  { desde: 11, hasta: 50, beneficios: ["Una sesión a elegir", "Grabación del webinar", "Acceso prioritario a la preventa 2027"] },
  { desde: 51, hasta: 120, beneficios: ["Una sesión a elegir", "Grabación del webinar"] },
  { desde: 121, hasta: capacidadFila, beneficios: ["Una sesión a elegir", "Las dos herramientas gratuitas"] },
];

export const tramoDe = (lugar: number) => tramos.find((t) => lugar >= t.desde && lugar <= t.hasta) ?? tramos[tramos.length - 1];

export const textoSesion = (s: Sesion) =>
  `${s.etiqueta}${s.hora ? `, ${s.hora} (hora de Guadalajara)` : ""}${s.tentativa ? " (fecha tentativa)" : ""}`;
