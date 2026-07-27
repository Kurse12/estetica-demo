export interface PasoProceso {
  numero: string
  titulo: string
  descripcion: string
  imagen: string
}

/** Los cuatro momentos de una visita, para la sección con pin del scroll. */
export const PROCESO: PasoProceso[] = [
  {
    numero: '01',
    titulo: 'Reservás online',
    descripcion:
      'Elegís servicio, profesional y horario en menos de un minuto. Te llega la confirmación al instante, sin esperar que alguien te conteste.',
    imagen: '/img/proceso/reserva.jpg',
  },
  {
    numero: '02',
    titulo: 'Charlamos antes de empezar',
    descripcion:
      'La primera vez dedicamos unos minutos a mirar tu piel y entender qué buscás. De ahí sale el plan: a veces no es lo que viniste a pedir.',
    imagen: '/img/proceso/consulta.jpg',
  },
  {
    numero: '03',
    titulo: 'El tratamiento, sin apuro',
    descripcion:
      'Cada turno tiene su tiempo asignado y su cabina. No compartimos horario entre clientas ni apuramos una sesión para encajar otra.',
    imagen: '/img/proceso/tratamiento.jpg',
  },
  {
    numero: '04',
    titulo: 'Te llevás el seguimiento',
    descripcion:
      'Te explicamos cómo cuidar el resultado en casa y cuándo conviene volver. Si surge una duda, nos escribís y te respondemos.',
    imagen: '/img/proceso/seguimiento.jpg',
  },
]
