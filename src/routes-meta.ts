import type { MetaRuta } from '@/lib/seo'
import { NEGOCIO } from '@/data/negocio'

/**
 * Mapa de rutas a metadatos SEO. Vive separado de `routes.tsx` (sin JSX) para
 * que también lo puedan leer los scripts de build: prerender y sitemap.
 */
export const META_RUTAS = {
  home: {
    path: '/',
    titulo: `${NEGOCIO.nombre} — Centro de estética en ${NEGOCIO.direccion.localidad}`,
    descripcion: NEGOCIO.descripcion,
  },
  servicios: {
    path: '/servicios',
    titulo: `Servicios y precios — ${NEGOCIO.nombre}`,
    descripcion:
      'Tratamientos faciales y corporales, depilación, manicura, pestañas y masajes. Mirá duración y precios de cada servicio y reservá online.',
  },
  equipo: {
    path: '/equipo',
    titulo: `Nuestro equipo — ${NEGOCIO.nombre}`,
    descripcion:
      'Conocé a las profesionales del centro: cosmetólogas, masoterapeutas y técnicas en aparatología, con su especialidad y disponibilidad.',
  },
  trabajos: {
    path: '/trabajos',
    titulo: `Trabajos realizados — ${NEGOCIO.nombre}`,
    descripcion:
      'Galería de resultados reales: antes y después de tratamientos faciales, corporales, pestañas y nail art.',
  },
  reservar: {
    path: '/reservar',
    titulo: `Reservar turno online — ${NEGOCIO.nombre}`,
    descripcion:
      'Elegí servicio, profesional, día y horario. Reservá tu turno en menos de un minuto, sin llamar ni esperar respuesta.',
  },
  noEncontrado: {
    path: '/404',
    titulo: `Página no encontrada — ${NEGOCIO.nombre}`,
    descripcion: 'La página que buscás no existe o cambió de dirección.',
    noIndex: true,
  },
} as const satisfies Record<string, MetaRuta>

export type ClaveRuta = keyof typeof META_RUTAS

/** Rutas que se prerenderizan y entran al sitemap. */
export const RUTAS_ESTATICAS: MetaRuta[] = Object.values(META_RUTAS)

/** Enlaces de la navegación principal. */
export const NAVEGACION = [
  { label: 'Servicios', path: META_RUTAS.servicios.path },
  { label: 'Trabajos', path: META_RUTAS.trabajos.path },
  { label: 'Equipo', path: META_RUTAS.equipo.path },
  { label: 'Contacto', path: '/#contacto' },
] as const
