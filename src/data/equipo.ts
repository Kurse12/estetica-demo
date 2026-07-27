import type { Profesional } from '@/types'

/**
 * Equipo del centro. `serviciosIds` define qué puede hacer cada una y `horario`
 * su disponibilidad semanal: de ahí sale la grilla de turnos.
 */
export const EQUIPO: Profesional[] = [
  {
    id: 'pro-valentina',
    slug: 'valentina-rios',
    nombre: 'Valentina Ríos',
    rol: 'Cosmetóloga · Directora',
    bio: 'Fundó el centro en 2016. Especialista en tratamientos faciales y protocolos con ácidos, con más de doce años trabajando pieles sensibles y reactivas.',
    foto: '/img/equipo/valentina.jpg',
    serviciosIds: [
      'srv-limpieza-profunda',
      'srv-hidra-glow',
      'srv-peeling',
      'srv-diseno-cejas',
    ],
    horario: {
      1: [{ desde: '09:00', hasta: '17:00' }],
      2: [{ desde: '09:00', hasta: '17:00' }],
      3: [{ desde: '09:00', hasta: '17:00' }],
      4: [{ desde: '11:00', hasta: '20:00' }],
      5: [{ desde: '11:00', hasta: '20:00' }],
    },
    ausencias: [],
    redes: { instagram: 'https://instagram.com/valen.cosmetologia' },
  },
  {
    id: 'pro-carla',
    slug: 'carla-mendez',
    nombre: 'Carla Méndez',
    rol: 'Masoterapeuta',
    bio: 'Formada en drenaje linfático método Vodder. Acompaña post-operatorios y trabaja tensión crónica de espalda y cervicales.',
    foto: '/img/equipo/carla.jpg',
    serviciosIds: ['srv-drenaje', 'srv-descontracturante', 'srv-reafirmante'],
    horario: {
      1: [{ desde: '10:00', hasta: '19:00' }],
      3: [{ desde: '10:00', hasta: '19:00' }],
      4: [{ desde: '10:00', hasta: '19:00' }],
      5: [{ desde: '12:00', hasta: '20:00' }],
      6: [{ desde: '10:00', hasta: '16:00' }],
    },
    ausencias: [],
  },
  {
    id: 'pro-sofia',
    slug: 'sofia-aguirre',
    nombre: 'Sofía Aguirre',
    rol: 'Técnica en aparatología',
    bio: 'Maneja ultracavitación, radiofrecuencia y criolipólisis. Arma planes por sesiones con seguimiento de medidas.',
    foto: '/img/equipo/sofia.jpg',
    serviciosIds: ['srv-reductor', 'srv-reafirmante', 'srv-drenaje'],
    horario: {
      2: [{ desde: '09:00', hasta: '18:00' }],
      3: [{ desde: '09:00', hasta: '18:00' }],
      4: [{ desde: '09:00', hasta: '18:00' }],
      5: [{ desde: '09:00', hasta: '18:00' }],
    },
    ausencias: [],
  },
  {
    id: 'pro-julieta',
    slug: 'julieta-paz',
    nombre: 'Julieta Paz',
    rol: 'Depilación y manos',
    bio: 'Rápida y prolija. Trabaja con cera descartable en cada sesión y esmaltado semipermanente de larga duración.',
    foto: '/img/equipo/julieta.jpg',
    serviciosIds: [
      'srv-depilacion-piernas',
      'srv-depilacion-cavado',
      'srv-semipermanente',
      'srv-pedicura',
    ],
    horario: {
      1: [{ desde: '09:00', hasta: '19:00' }],
      2: [{ desde: '09:00', hasta: '19:00' }],
      4: [{ desde: '09:00', hasta: '19:00' }],
      5: [{ desde: '09:00', hasta: '19:00' }],
      6: [{ desde: '10:00', hasta: '16:00' }],
    },
    ausencias: [],
  },
  {
    id: 'pro-mica',
    slug: 'micaela-duarte',
    nombre: 'Micaela Duarte',
    rol: 'Lash artist',
    bio: 'Especialista en volumen ruso y lifting. Diseña el mapping según la forma del ojo de cada clienta.',
    foto: '/img/equipo/micaela.jpg',
    serviciosIds: ['srv-lifting-pestanas', 'srv-extensiones', 'srv-diseno-cejas'],
    horario: {
      2: [{ desde: '11:00', hasta: '19:00' }],
      3: [{ desde: '11:00', hasta: '19:00' }],
      5: [{ desde: '11:00', hasta: '20:00' }],
      6: [{ desde: '10:00', hasta: '16:00' }],
    },
    ausencias: [],
    redes: { instagram: 'https://instagram.com/mica.lashes' },
  },
]

export const EQUIPO_POR_ID = new Map(EQUIPO.map((p) => [p.id, p]))

export function getProfesional(id: string): Profesional | undefined {
  return EQUIPO_POR_ID.get(id)
}

export function getProfesionalPorSlug(slug: string): Profesional | undefined {
  return EQUIPO.find((p) => p.slug === slug)
}

/** Profesionales habilitadas para un servicio dado. */
export function profesionalesDeServicio(servicioId: string): Profesional[] {
  return EQUIPO.filter((p) => p.serviciosIds.includes(servicioId))
}
