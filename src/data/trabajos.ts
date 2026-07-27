import type { Testimonio, Trabajo } from '@/types'

/**
 * Galería de trabajos realizados.
 *
 * Los antes/después van como `collage`: una sola imagen que ya trae los dos
 * momentos. Cuando el centro tenga fotos propias de clientas, conviene pasar
 * esos a `comparador` —queda más creíble ver el mismo encuadre alternando que
 * un montaje— agregando `imagenAntes`.
 */
export const TRABAJOS: Trabajo[] = [
  {
    id: 'job-01',
    titulo: 'Limpieza profunda + hidratación',
    categoria: 'facial',
    formato: 'collage',
    imagen: '/img/trabajos/facial-01.jpg',
    profesionalId: 'pro-valentina',
    servicioId: 'srv-limpieza-profunda',
    descripcion: 'Tres sesiones espaciadas cada quince días en piel mixta con congestión.',
  },
  {
    id: 'job-02',
    titulo: 'Peeling para marcas de acné',
    categoria: 'facial',
    formato: 'collage',
    imagen: '/img/trabajos/facial-02.jpg',
    profesionalId: 'pro-valentina',
    servicioId: 'srv-peeling',
    descripcion: 'Protocolo de cinco sesiones con mantenimiento domiciliario.',
  },
  {
    id: 'job-03',
    titulo: 'Volumen ruso 4D',
    categoria: 'pestanas-cejas',
    formato: 'simple',
    imagen: '/img/trabajos/pestanas-01.jpg',
    profesionalId: 'pro-mica',
    servicioId: 'srv-extensiones',
  },
  {
    id: 'job-04',
    titulo: 'Lifting con tinte',
    categoria: 'pestanas-cejas',
    formato: 'collage',
    imagen: '/img/trabajos/pestanas-02.jpg',
    profesionalId: 'pro-mica',
    servicioId: 'srv-lifting-pestanas',
  },
  {
    id: 'job-05',
    titulo: 'Diseño de cejas con henna',
    categoria: 'pestanas-cejas',
    formato: 'collage',
    imagen: '/img/trabajos/cejas-01.jpg',
    profesionalId: 'pro-mica',
    servicioId: 'srv-diseno-cejas',
  },
  {
    id: 'job-06',
    titulo: 'Reductor abdominal · 8 sesiones',
    categoria: 'corporal',
    formato: 'collage',
    imagen: '/img/trabajos/corporal-01.jpg',
    profesionalId: 'pro-sofia',
    servicioId: 'srv-reductor',
    descripcion: 'Ultracavitación y radiofrecuencia dos veces por semana.',
  },
  {
    id: 'job-07',
    titulo: 'Reafirmante de piernas',
    categoria: 'corporal',
    formato: 'simple',
    imagen: '/img/trabajos/corporal-02.jpg',
    profesionalId: 'pro-sofia',
    servicioId: 'srv-reafirmante',
  },
  {
    id: 'job-08',
    titulo: 'Nail art minimalista',
    categoria: 'manos-pies',
    formato: 'simple',
    imagen: '/img/trabajos/manos-01.jpg',
    profesionalId: 'pro-julieta',
    servicioId: 'srv-semipermanente',
  },
  {
    id: 'job-09',
    titulo: 'Francesa invertida',
    categoria: 'manos-pies',
    formato: 'simple',
    imagen: '/img/trabajos/manos-02.jpg',
    profesionalId: 'pro-julieta',
    servicioId: 'srv-semipermanente',
  },
  {
    id: 'job-10',
    titulo: 'Pedicura spa completa',
    categoria: 'manos-pies',
    formato: 'simple',
    imagen: '/img/trabajos/pies-01.jpg',
    profesionalId: 'pro-julieta',
    servicioId: 'srv-pedicura',
  },
  {
    id: 'job-11',
    titulo: 'Drenaje post-operatorio',
    categoria: 'masajes',
    formato: 'simple',
    imagen: '/img/trabajos/masajes-01.jpg',
    profesionalId: 'pro-carla',
    servicioId: 'srv-drenaje',
  },
  {
    id: 'job-12',
    titulo: 'Hidratación Glow',
    categoria: 'facial',
    formato: 'simple',
    imagen: '/img/trabajos/facial-03.jpg',
    profesionalId: 'pro-valentina',
    servicioId: 'srv-hidra-glow',
  },
]

export const TESTIMONIOS: Testimonio[] = [
  {
    id: 'tst-01',
    nombre: 'Agustina L.',
    texto:
      'Fui por una limpieza puntual y terminé haciéndome el tratamiento completo. Valentina te explica todo lo que te va a hacer y por qué, no te vende nada de más.',
    puntaje: 5,
    servicioId: 'srv-limpieza-profunda',
    fecha: '2026-05-14',
  },
  {
    id: 'tst-02',
    nombre: 'Romina P.',
    texto:
      'Después de la cirugía necesitaba drenajes y Carla me acompañó las doce sesiones. Muy profesional y con muchísima paciencia.',
    puntaje: 5,
    servicioId: 'srv-drenaje',
    fecha: '2026-04-28',
  },
  {
    id: 'tst-03',
    nombre: 'Belén M.',
    texto:
      'Las pestañas me duraron cinco semanas impecables. Mica tiene una mano increíble y el lugar es súper cómodo.',
    puntaje: 5,
    servicioId: 'srv-extensiones',
    fecha: '2026-06-02',
  },
  {
    id: 'tst-04',
    nombre: 'Carolina S.',
    texto:
      'Reservo siempre online, en dos minutos. Nunca esperé más de cinco minutos para que me atiendan.',
    puntaje: 5,
    servicioId: 'srv-semipermanente',
    fecha: '2026-06-19',
  },
  {
    id: 'tst-05',
    nombre: 'Malena T.',
    texto:
      'Hice ocho sesiones del reductor y se notó de verdad. Sofía te mide y te muestra la evolución, sin prometer imposibles.',
    puntaje: 4,
    servicioId: 'srv-reductor',
    fecha: '2026-03-11',
  },
  {
    id: 'tst-06',
    nombre: 'Daniela R.',
    texto:
      'El lugar es impecable y siempre usan material descartable. Se nota el cuidado en los detalles.',
    puntaje: 5,
    fecha: '2026-05-30',
  },
]

export function trabajosDeProfesional(profesionalId: string): Trabajo[] {
  return TRABAJOS.filter((t) => t.profesionalId === profesionalId)
}

/** Promedio de puntaje, para el bloque de reseñas y el JSON-LD `aggregateRating`. */
export function puntajePromedio(): number {
  if (TESTIMONIOS.length === 0) return 0
  const suma = TESTIMONIOS.reduce((acc, t) => acc + t.puntaje, 0)
  return Number((suma / TESTIMONIOS.length).toFixed(1))
}
