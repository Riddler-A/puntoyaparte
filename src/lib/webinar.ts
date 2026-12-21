// Datos de los webinars en un solo lugar. Lo que diga "por anunciar" se cambia aquí
// y el sitio, los correos y la fila se actualizan solos.
// Fuente: Notion, "Webinars de enero: ponentes y material" (información de Víctor y de la ponente).

export type Ponente = {
  nombre: string;
  corto: string;
  iniciales: string;
  credenciales: string;
  semblanza: string;
  logros: string[];
  // Ruta de la foto dentro de /public (por ejemplo "/ponentes/patricia.webp"). Sin foto se muestran las iniciales.
  foto?: string;
};

export type Sesion = {
  id: string;
  etiqueta: string;
  corta: string;
  hora: string | null;
  // Inicio y fin exactos con la zona de Guadalajara (UTC-6), para el botón de Google Calendar.
  inicio: string | null;
  fin: string | null;
  tentativa: boolean;
  // Frase corta que va debajo del título.
  subtitulo: string | null;
  titulo: string | null;
  // Detalle breve para la tarjeta de la sección de ponentes.
  resumen: string;
  ponente: Ponente | null;
  // Mientras sea null, la página de detalle solo muestra la fecha, el resumen y al ponente.
  detalle: Detalle | null;
  // Imagen de 1200 x 630 que aparece al compartir el enlace (WhatsApp, Facebook, LinkedIn). Sin ella se usa la del sitio.
  imagenCompartir: string | null;
};

// Contenido de un webinar para su página de detalle.
export type Detalle = {
  gancho: string;
  enfoque: string;
  formato: string;
  paraQuien: string;
  puntos: { titulo: string; texto: string }[];
};

export const patricia: Ponente = {
  nombre: "Dra. Patricia Alejandra Lamas Huerta",
  corto: "Dra. Patricia Lamas",
  iniciales: "PL",
  // Foto en buena resolución que pasó Alexis (21 dic 2026).
  foto: "/ponentes/patricia-lamas-hd.webp",
  credenciales: "Investigadora nacional, académica del CETI y presidenta de la empresa social CycloFant A.C.",
  semblanza:
    "Doctora en Gestión de la Educación Superior, investigadora del Sistema Nacional de Investigadoras e Investigadores y académica titular en el CETI, donde coordina acciones de emprendimiento. Es cofundadora y presidenta de la empresa social CycloFant A.C. y vinculadora del ecosistema de innovación y emprendimiento de Jalisco.",
  logros: [
    "Dos premios globales de HEC Montréal en 2024, por trayectoria emprendedora y liderazgo educativo",
    "Integrante de la Academia Jalisciense de Ciencias",
    "Investiga emprendimiento consciente, innovación social y política de emprendimiento",
  ],
};

// Fuente: "Semblanza DI" en el Drive de ponentes. El tema de su webinar aún no está definido.
export const daniel: Ponente = {
  nombre: "Daniel Ibarra",
  corto: "Daniel Ibarra",
  iniciales: "DI",
  credenciales: "Socio fundador de Profit Hop, consultoría y operación financiera para pymes.",
  semblanza:
    "Empresario, consultor y conferencista en finanzas empresariales, estrategia y finanzas conscientes. Desde 2010 ha participado en proyectos de consultoría estratégica y operativa para más de 50 empresas en México y Latinoamérica.",
  logros: [
    "Finanzas conscientes: claridad, criterio, creación de valor y continuidad",
    "Licenciado en Negocios Internacionales y maestro en Negocios y Estudios Económicos",
    "Diplomados en el IPADE, la Universidad de Virginia y la Universidad Bocconi",
  ],
};

// Contenido del webinar del 12 de enero (resumen de la ponente).
// Las cifras de los estudios se dejaron fuera a propósito: Notion pide verificarlas contra las fuentes antes de publicarlas.
const detallePatricia: Detalle = {
  gancho: "No es una plática de filantropía ni de responsabilidad social de imagen.",
  // **texto** se muestra en negritas y __texto__ subrayado.
  enfoque:
    "Es una **decisión financiera**: cuidar el **flujo de caja**, reducir **costos ocultos** y __blindar el margen bruto__ cuando las ventas caen.",
  formato: "60 minutos con diagnóstico rápido y preguntas al final.",
  paraQuien: "Fundadores, dueños y directivos de pequeñas y medianas empresas. No necesitas un área de responsabilidad social.",
  puntos: [
    {
      titulo: "Por qué la responsabilidad social de imagen falla en una crisis",
      texto: "Cuando se limita a donativos, es lo primero que se recorta al caer las ventas. Cómo integrarla a tu estado de resultados.",
    },
    {
      titulo: "Qué dice la evidencia sobre los márgenes",
      texto: "Datos de empresas entre 2017 y 2021: cómo le fue al capitalismo consciente frente a los modelos tradicionales, incluso en 2020.",
    },
    {
      titulo: "Resiliencia que la competencia no puede copiar",
      texto: "Casos de valor compartido y prácticas operativas difíciles de imitar que protegieron la rentabilidad en el desplome de 2020.",
    },
    {
      titulo: "Tres palancas para una pyme, sin crear un departamento",
      texto: "Bajar los costos ocultos de la rotación, cuidar a tus proveedores y filtrar proyectos con criterios financieros claros.",
    },
  ],
};

export const webinar = {
  titulo: "Webinar Punto y Aparte",
  ciclo: "Ciclo de webinars gratuitos",
  // Encabezado general de /webinar: vale para los dos webinars.
  encabezado: "Tu empresa puede crecer y dejar huella",
  descripcion:
    "En enero, dos especialistas te muestran en dos webinars gratuitos cómo cuidar a tu gente y tu rentabilidad al mismo tiempo.",
  // Enlace para entrar a la videollamada; mientras sea null, el correo dice que se enviará antes.
  enlace: null as string | null,
  fecha: null as string | null,
  // Cada fecha es un webinar distinto, en hora de Guadalajara.
  sesiones: [
    {
      id: "enero-12",
      etiqueta: "Martes 12 de enero de 2027",
      corta: "12 de enero",
      hora: "9:00 a 10:00 a. m.",
      inicio: "2027-01-12T09:00:00-06:00",
      fin: "2027-01-12T10:00:00-06:00",
      tentativa: false,
      subtitulo: "Mostrado con evidencia dura",
      titulo: "Cómo el capitalismo consciente protege tu margen bruto en tiempos de crisis",
      resumen:
        "Por qué cuidar a tu gente y a tus proveedores es una decisión financiera: qué muestran los datos de 2017 a 2021 y tres palancas que una pyme puede usar sin crear un departamento.",
      ponente: patricia,
      detalle: detallePatricia,
      imagenCompartir: "/ponentes/compartir-enero-12.jpg",
    },
    {
      id: "enero-28",
      etiqueta: "Jueves 28 de enero de 2027",
      corta: "28 de enero",
      hora: "7:00 a 9:00 p. m.",
      inicio: "2027-01-28T19:00:00-06:00",
      fin: "2027-01-28T21:00:00-06:00",
      tentativa: false,
      subtitulo: null,
      titulo: null,
      resumen:
        "Finanzas conscientes para pymes: claridad, criterio, creación de valor y continuidad. El tema exacto se anuncia pronto.",
      ponente: daniel,
      detalle: null,
      imagenCompartir: null,
    },
  ] as Sesion[],
  // Cupo de registros por webinar. Los primeros lugares de la fila entran a los dos.
  // Registro: se aceptan hasta 120 por webinar (no todos se conectan); hacia afuera se anuncia un cupo de 100.
  cupoPorSesion: 120,
  cupoEnVivo: 100,
  // Los lugares 1 a 50 de la fila entran a los dos webinars.
  lugaresDobleAcceso: 50,
};

// Personas distintas que caben en la fila: los de doble acceso ocupan un lugar en cada webinar.
export const capacidadFila = webinar.sesiones.length * webinar.cupoPorSesion - webinar.lugaresDobleAcceso;

// Tramos de la fila. Lo que se promete aquí debe cumplirse: no anunciar beneficios que no existan.
export const tramos = [
  {
    desde: 1,
    hasta: 10,
    beneficios: [
      "Charla previa de 15 minutos en salas de 5 personas",
      "Acceso a los dos webinars",
      "Grabación de los webinars",
      "Descuento en el boleto de Punto y Aparte 2027",
    ],
  },
  {
    desde: 11,
    hasta: webinar.lugaresDobleAcceso,
    beneficios: ["Acceso a los dos webinars", "Grabación", "Acceso prioritario a la preventa 2027"],
  },
  { desde: webinar.lugaresDobleAcceso + 1, hasta: 120, beneficios: ["Un webinar a elegir", "Grabación"] },
  { desde: 121, hasta: capacidadFila, beneficios: ["Un webinar a elegir"] },
];

export const tramoDe = (lugar: number) => tramos.find((t) => lugar >= t.desde && lugar <= t.hasta) ?? tramos[tramos.length - 1];

export const textoSesion = (s: Sesion) =>
  [
    `${s.etiqueta}${s.hora ? `, ${s.hora} (hora de Guadalajara)` : ""}${s.tentativa ? " (fecha tentativa)" : ""}`,
    s.titulo ? `: "${s.titulo}"` : ": tema por anunciar",
    s.ponente ? `, con ${s.ponente.corto}` : "",
  ].join("");


// Enlace para agregar un webinar a Google Calendar. Null si aún no tiene hora exacta.
export function enlaceCalendarioSesion(s: Sesion, sitio: string) {
  if (!s.inicio || !s.fin) return null;
  const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const detalles = [
    s.titulo ? `«${s.titulo}»` : "Webinar gratuito de Punto y Aparte.",
    s.ponente ? `Con ${s.ponente.nombre}.` : "",
    "",
    webinar.enlace ? `Enlace para entrar: ${webinar.enlace}` : "El enlace para entrar te llegará por correo antes de la sesión.",
    `Más información: ${sitio}/webinar/${s.id}`,
  ].join("\n");
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: `Webinar Punto y Aparte${s.ponente ? ` · ${s.ponente.corto}` : ""}`,
    dates: `${utc(s.inicio)}/${utc(s.fin)}`,
    ctz: "America/Mexico_City",
    details: detalles,
    location: "En línea",
  })}`;
}
