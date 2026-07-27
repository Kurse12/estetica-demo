import type { Negocio } from '@/types'

/**
 * Ficha del centro. Es el único lugar donde viven nombre, contacto y dirección:
 * cambiar acá se refleja en header, footer, SEO, JSON-LD y sitemap.
 */
export const NEGOCIO: Negocio = {
  nombre: 'Lumière Estética',
  slogan: 'Tu belleza, con tiempo y dedicación',
  descripcion:
    'Centro de estética femenina en Palermo. Tratamientos faciales y corporales, depilación, manicura y pestañas, a cargo de un equipo de profesionales matriculadas.',
  telefono: '+54 11 4567-8900',
  whatsapp: '5491145678900',
  email: 'hola@lumiereestetica.com.ar',
  direccion: {
    calle: 'Av. Santa Fe 3253, Piso 2',
    localidad: 'Palermo, CABA',
    provincia: 'Buenos Aires',
    codigoPostal: 'C1425BGP',
    pais: 'AR',
  },
  geo: { lat: -34.5885, lng: -58.4104 },
  horario: {
    1: [{ desde: '09:00', hasta: '19:00' }],
    2: [{ desde: '09:00', hasta: '19:00' }],
    3: [{ desde: '09:00', hasta: '19:00' }],
    4: [{ desde: '09:00', hasta: '20:00' }],
    5: [{ desde: '09:00', hasta: '20:00' }],
    6: [{ desde: '10:00', hasta: '16:00' }],
  },
  redes: {
    instagram: 'https://instagram.com/lumiereestetica',
    facebook: 'https://facebook.com/lumiereestetica',
  },
  url: 'https://lumiereestetica.com.ar',
}

/** Zona horaria del negocio. Toda la agenda se calcula sobre esta referencia. */
export const ZONA_HORARIA = 'America/Argentina/Buenos_Aires'

/** Granularidad de la grilla de turnos, en minutos. */
export const INTERVALO_SLOTS_MIN = 30

/** Con cuánta anticipación mínima se puede reservar (en horas). */
export const ANTICIPACION_MINIMA_HS = 2

/** Cuántos días hacia adelante se puede reservar. */
export const VENTANA_RESERVA_DIAS = 60

export const NOMBRES_DIAS = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const
