// Datos del webinar en un solo lugar. Lo que diga "tentativa" o "por confirmar" se cambia aquí
// y el sitio, los correos y la fila se actualizan solos.

export type Sesion = { id: string; ponente?: string; etiqueta: string; corta: string; hora: string | null; tentativa: boolean };

// Webinar con ponente, el que hoy se promueve en la página: martes 12 de enero (sesión "enero-12").
// Las cifras del estudio (márgenes, 41 %) NO se publican hasta verificarlas con las fuentes.
export const ponentePrincipal = {
  sesionId: "enero-12",
  nombre: "Dra. Patricia Lamas",
  credencial: "Investigadora SNII · Premiada por HEC Montréal",
  bio: "Doctora en Gestión de la Educación Superior e investigadora del SNII. Coordina acciones de emprendimiento en el CETI y es cofundadora y presidenta de CycloFant A.C., empresa social. Enlace clave del Ecosistema Regional de Innovación y Emprendimiento de Jalisco. En 2024, HEC Montréal le otorgó dos premios internacionales: Most Transformative Entrepreneurial Journey y Most Impactful Educator.",
  cita: "El conocimiento solo cobra sentido cuando transforma realidades.",
  tituloCorto: "Evidencia dura",
  subtitulo: "Cómo el Capitalismo Consciente protege tu margen bruto en tiempos de crisis",
  tituloCompleto: "Evidencia Dura: Cómo el Capitalismo Consciente protege tu margen bruto en tiempos de crisis",
  descripcion:
    "Una charla para dueños, fundadores y directivos de PyMEs: la responsabilidad social no es filantropía, es una decisión financiera que cuida tu flujo, baja costos ocultos y protege tu margen cuando las ventas caen.",
  temas: [
    {
      titulo: "Por qué la RSE de adorno es lo primero que se recorta",
      texto: "Y cómo llevar tus decisiones conscientes al estado de resultados para que sobrevivan a una crisis.",
    },
    {
      titulo: "Lo que dicen los datos sobre márgenes y resiliencia",
      texto: "Qué muestra la investigación reciente sobre las empresas con propósito frente a las tradicionales cuando llega la crisis.",
    },
    {
      titulo: "Cultura y propósito como capital",
      texto: "Por qué lo que tu empresa cree influye en su reputación, y qué aprendemos de PyMEs mexicanas.",
    },
    {
      titulo: "Tres palancas que puedes mover desde mañana",
      texto: "Reducir el costo oculto de la rotación, cuidar tu cadena de proveedores y filtrar proyectos con criterios financieros.",
    },
  ],
};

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
    { id: "enero-12", ponente: "Dra. Patricia Lamas", etiqueta: "Martes 12 de enero de 2027", corta: "12 de enero", hora: "9:00 a 10:30 a. m.", tentativa: false },
    { id: "enero-28", etiqueta: "Jueves 28 de enero de 2027", corta: "28 de enero", hora: "7:00 a 9:00 p. m.", tentativa: false },
  ] as Sesion[],
  // Registro: se aceptan hasta 120 por sesión (sobreventa, porque no todos se conectan).
  // Hacia afuera se anuncian 100 lugares en vivo; del 101 al 120 quedan en lista de espera con la grabación.
  cupoPorSesion: 120,
  cupoEnVivo: 100,
  // Los primeros 50 de la fila pueden entrar a las dos sesiones.
  lugaresDobleAcceso: 50,
};

// Personas distintas que caben en la fila: los de doble acceso ocupan un lugar en cada sesión.
export const capacidadFila = webinar.sesiones.length * webinar.cupoPorSesion - webinar.lugaresDobleAcceso;

// Tramos de la fila. Lo que se promete aquí debe cumplirse: no anunciar beneficios que no existan.
export const tramos = [
  {
    desde: 1,
    hasta: 10,
    beneficios: [
      "Charla previa de 15 minutos en salas de 5 personas",
      "Acceso a las dos sesiones",
      "Grabación del webinar",
      "Descuento en el boleto de Punto y Aparte 2027",
    ],
  },
  { desde: 11, hasta: 50, beneficios: ["Acceso a las dos sesiones", "Grabación del webinar", "Acceso prioritario a la preventa 2027"] },
  { desde: 51, hasta: 120, beneficios: ["Una sesión a elegir", "Grabación del webinar"] },
  { desde: 121, hasta: capacidadFila, beneficios: ["Una sesión a elegir"] },
];

export const tramoDe = (lugar: number) => tramos.find((t) => lugar >= t.desde && lugar <= t.hasta) ?? tramos[tramos.length - 1];

export const textoSesion = (s: Sesion) =>
  `${s.etiqueta}${s.hora ? `, ${s.hora} (hora de Guadalajara)` : ""}${s.tentativa ? " (fecha tentativa)" : ""}`;
