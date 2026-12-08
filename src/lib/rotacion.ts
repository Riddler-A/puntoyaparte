// Calculadora del costo de rotación. Es una estimación con los datos de quien la usa y supuestos editables;
// no es asesoría financiera ni una promesa de ahorro.

export type Supuestos = {
  prestaciones: number; // factor sobre el sueldo (prestaciones y cuotas)
  parteCubierta: number; // qué parte del trabajo de la vacante absorbe el equipo
  rendimientoCurva: number; // qué parte del rendimiento se pierde mientras aprende la persona nueva
  horasCapacitacion: number;
  horasSemana: number;
};

export const supuestosPorDefecto: Supuestos = {
  prestaciones: 1.35,
  parteCubierta: 0.5,
  rendimientoCurva: 0.5,
  horasCapacitacion: 40,
  horasSemana: 48,
};

export const semanasCubrirPorDefecto = 6;
export const semanasRendirPorDefecto = 12;

export type EntradaRotacion = {
  salidas: number;
  sueldo: number;
  semanasCubrir: number;
  semanasRendir: number;
  costoReclutar: number | null; // si es null, se usa medio sueldo mensual
  total: number | null;
  supuestos: Supuestos;
};

export function calcularRotacion(e: EntradaRotacion) {
  const s = e.supuestos;
  const semanal = ((e.sueldo * 12) / 52) * s.prestaciones;
  const reclutar = e.costoReclutar ?? e.sueldo * 0.5;
  const vacante = semanal * e.semanasCubrir * s.parteCubierta;
  const curva = semanal * e.semanasRendir * s.rendimientoCurva;
  const capacitacion = s.horasCapacitacion * (semanal / s.horasSemana);
  const porSalida = reclutar + vacante + curva + capacitacion;
  const anual = porSalida * e.salidas;
  const rotacion = e.total ? (e.salidas / e.total) * 100 : null;
  return {
    salidas: e.salidas,
    partidas: [
      { nombre: "Reclutamiento", monto: Math.round(reclutar) },
      { nombre: "Vacante sin cubrir", monto: Math.round(vacante) },
      { nombre: "Curva de aprendizaje", monto: Math.round(curva) },
      { nombre: "Capacitación", monto: Math.round(capacitacion) },
    ],
    porSalida: Math.round(porSalida),
    anual: Math.round(anual),
    rotacion: rotacion === null ? null : Math.round(rotacion * 10) / 10,
  };
}

export type Calculo = ReturnType<typeof calcularRotacion>;

export const pesos = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

export const opcionesRetoEquipo = ["Contratar", "Retener", "Formar líderes", "Clima laboral"];

export const titularesRotacion = [
  "¿Cuánto le cuesta a tu empresa cada persona que renuncia?",
  "Calcula con tus números el costo de la rotación en tu empresa",
  "Cómo medir lo que se pierde cuando se va un buen colaborador",
];

export const preguntasPorQueSeVa = [
  "¿Se va gente con sueldo similar al de quien llega, o se va la que más se necesita?",
  "¿Qué dicen las personas que renuncian en su última conversación?",
  "¿Qué líder tiene la mayor rotación de su equipo, y qué práctica suya podría cambiarse?",
];
