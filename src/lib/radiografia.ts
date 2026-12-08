// Radiografía de los cuatro pilares: preguntas, puntaje y textos de resultado.
// Lo usan tanto la pantalla como el servidor (el puntaje se calcula en el servidor).

export type PilarId = "rentabilidad" | "personas" | "etica" | "trascendencia";
export type Nivel = "Frágil" | "En construcción" | "Sólido";

export const pilaresRadiografia: { id: PilarId; nombre: string }[] = [
  { id: "rentabilidad", nombre: "Rentabilidad" },
  { id: "personas", nombre: "Personas" },
  { id: "etica", nombre: "Ética" },
  { id: "trascendencia", nombre: "Trascendencia" },
];

export const escalaRadiografia = ["Nunca", "Rara vez", "A veces", "Casi siempre", "Siempre"] as const;

// Doce afirmaciones, tres por pilar. Se alternan para que no se note el patrón.
export const preguntas: { id: string; pilar: PilarId; texto: string }[] = [
  { id: "R1", pilar: "rentabilidad", texto: "Conozco el margen operativo del último trimestre sin tener que pedírselo a nadie." },
  { id: "P1", pilar: "personas", texto: "Sé cuántas personas dejaron la empresa por decisión propia el último año y por qué." },
  { id: "E1", pilar: "etica", texto: "Las decisiones importantes de los últimos meses podría explicarlas en público sin incomodidad." },
  { id: "T1", pilar: "trascendencia", texto: "Tenemos un compromiso con nuestra comunidad con tiempo o presupuesto asignado." },
  { id: "R2", pilar: "rentabilidad", texto: "Tenemos flujo o reservas para operar tres meses si bajan las ventas." },
  { id: "P2", pilar: "personas", texto: "Los líderes de mi equipo tienen metas de desarrollo de su gente, no solo de resultados." },
  { id: "E2", pilar: "etica", texto: "Tenemos criterios claros para decidir ante conflictos de interés con clientes, proveedores o autoridades." },
  { id: "T2", pilar: "trascendencia", texto: "Preferimos proveedores locales cuando la calidad y el precio son comparables." },
  { id: "R3", pilar: "rentabilidad", texto: "Cada año destinamos tiempo y dinero a mejorar lo que vendemos." },
  { id: "P3", pilar: "personas", texto: "Cualquier persona clave podría tomar una semana de vacaciones sin que se detenga la operación." },
  { id: "E3", pilar: "etica", texto: "Cuando un resultado inmediato chocó con un principio, sostuvimos el principio." },
  { id: "T3", pilar: "trascendencia", texto: "Medimos algún efecto que dejamos fuera de la empresa: voluntariado, inversión local u otro." },
];

export function nivelDe(puntaje: number): Nivel {
  if (puntaje < 40) return "Frágil";
  if (puntaje < 70) return "En construcción";
  return "Sólido";
}

// Cada pilar suma tres respuestas de 1 a 5 (rango 3 a 15) y se convierte a 0 a 100.
export function puntuar(respuestas: number[]) {
  const pilares = pilaresRadiografia.map((p) => {
    const suma = preguntas.reduce((acc, q, i) => (q.pilar === p.id ? acc + respuestas[i] : acc), 0);
    const puntaje = Math.round(((suma - 3) / 12) * 100);
    return { id: p.id, nombre: p.nombre, puntaje, nivel: nivelDe(puntaje), texto: textos[p.id][nivelDe(puntaje)] };
  });
  const minimo = Math.min(...pilares.map((p) => p.puntaje));
  const debiles = pilares.filter((p) => p.puntaje === minimo).map((p) => p.id);
  return { pilares, debiles, preguntasJunta: debiles.flatMap((id) => juntas[id]) };
}

export type Puntuacion = ReturnType<typeof puntuar>;

export const textos: Record<PilarId, Record<Nivel, string>> = {
  rentabilidad: {
    Frágil:
      "Cuando el margen aprieta, cuesta trabajo saber de dónde viene el problema. Las decisiones suelen tomarse con el dato del último momento, y eso deja poco espacio para invertir o aguantar una mala temporada.",
    "En construcción":
      "Tienes números y algunas reservas, pero no siempre los revisas con la misma regularidad ni con las mismas preguntas. Hay un buen punto de partida; falta convertirlo en costumbre para decidir con anticipación.",
    Sólido:
      "Conoces tu margen, tienes colchón y destinas tiempo a mejorar lo que vendes. Lo que sigue es cuidar que esa solidez no dependa de una sola persona ni de un solo cliente.",
  },
  personas: {
    Frágil:
      "La gente se va sin que nadie entienda del todo por qué, y el conocimiento se queda en pocas cabezas. Cuando falta alguien clave, la operación se detiene más de lo que debería.",
    "En construcción":
      "Hay esfuerzos por retener y desarrollar, pero no todos los líderes los practican igual. Conviene saber con precisión por qué se va la gente y actuar sobre esas razones.",
    Sólido:
      "Tu equipo tiene líderes que desarrollan talento, y la operación no depende de una sola persona. El reto ahora es medir la rotación voluntaria y tratarla como un tema de dirección.",
  },
  etica: {
    Frágil:
      "Algunas decisiones se toman según el resultado del momento, y cuesta explicarlas en voz alta. Eso desgasta la confianza de clientes y equipo, aunque no siempre se note de inmediato.",
    "En construcción":
      "Tienes principios, pero no siempre están escritos ni se aplican igual cuando hay presión. Conviene definir criterios claros para los conflictos de interés y cumplir los compromisos que haces en público.",
    Sólido:
      "Tus decisiones tienen criterio y podrías explicarlas sin incomodidad. El siguiente paso es hacer visibles esos compromisos y revisar periódicamente que se cumplan.",
  },
  trascendencia: {
    Frágil:
      "La comunidad aparece poco en la forma en que operas. Suele faltar un compromiso concreto, con tiempo o presupuesto asignado, que permita ver el impacto que dejas.",
    "En construcción":
      "Ya haces algo por tu comunidad, pero puede ser ocasional y difícil de medir. Asignar un presupuesto fijo y un indicador haría ese esfuerzo más sólido.",
    Sólido:
      "Tu empresa deja huella: tiene compromisos con su comunidad y los mide. El reto ahora es compartir ese impacto y sumar a otras personas a la causa.",
  },
};

// Dos preguntas por pilar para llevar a la próxima junta directiva.
export const juntas: Record<PilarId, [string, string]> = {
  rentabilidad: [
    "¿Qué decisión de este año tomaríamos distinto si conociéramos el margen cada mes?",
    "¿Cuántos meses podemos operar si las ventas bajan 20%?",
  ],
  personas: [
    "¿Qué estamos aprendiendo de cada persona que decide irse?",
    "¿Qué líder de nuestra empresa tiene metas de desarrollo para su gente?",
  ],
  etica: [
    "¿Qué decisión reciente no podríamos explicar hoy a nuestros hijos?",
    "¿Qué compromiso que asumimos en público seguimos cumpliendo y cuál hemos dejado de lado?",
  ],
  trascendencia: [
    "¿Cuánto tiempo y presupuesto destinamos a nuestra comunidad, y cómo lo sabemos?",
    "¿Qué parte de nuestras compras se queda en la comunidad local?",
  ],
};

export const opcionesTamanoRadiografia = ["1 a 50", "51 a 250", "251 a 500", "Más de 500"];

export const titularesRadiografia = [
  "¿Cuál de los cuatro pilares sostiene menos a tu empresa?",
  "Radiografía de tu empresa en 12 preguntas: rentabilidad, personas, ética y trascendencia",
  "Cómo saber en seis minutos dónde se desequilibra tu empresa",
];
