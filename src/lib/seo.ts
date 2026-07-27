import type { DiaSemana, HorarioSemanal } from '@/types'
import { NEGOCIO } from '@/data/negocio'
import { SERVICIOS } from '@/data/servicios'
import { EQUIPO } from '@/data/equipo'
import { TESTIMONIOS, puntajePromedio } from '@/data/trabajos'

/** Metadatos de una ruta. Se inyectan en el HTML prerenderizado y al navegar. */
export interface MetaRuta {
  titulo: string
  descripcion: string
  /** Ruta canónica, empezando con "/". */
  path: string
  /** Imagen para Open Graph, relativa a la raíz del sitio. */
  imagen?: string
  /** `true` para excluir la ruta de buscadores y del sitemap. */
  noIndex?: boolean
}

const DIAS_SCHEMA: Record<DiaSemana, string> = {
  0: 'Sunday',
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
}

function horarioASchema(horario: HorarioSemanal) {
  return Object.entries(horario).flatMap(([dia, franjas]) =>
    (franjas ?? []).map((franja) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DIAS_SCHEMA[Number(dia) as DiaSemana],
      opens: franja.desde,
      closes: franja.hasta,
    })),
  )
}

/**
 * JSON-LD principal del sitio: le dice a Google que esto es un negocio local
 * con dirección, horarios, servicios y reseñas. Es lo que habilita el panel de
 * resultados enriquecidos y el listado en Maps.
 */
export function jsonLdNegocio() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${NEGOCIO.url}/#negocio`,
    name: NEGOCIO.nombre,
    description: NEGOCIO.descripcion,
    url: NEGOCIO.url,
    telephone: NEGOCIO.telefono,
    email: NEGOCIO.email,
    image: `${NEGOCIO.url}/og-image.jpg`,
    priceRange: '$$',
    currenciesAccepted: 'ARS',
    address: {
      '@type': 'PostalAddress',
      streetAddress: NEGOCIO.direccion.calle,
      addressLocality: NEGOCIO.direccion.localidad,
      addressRegion: NEGOCIO.direccion.provincia,
      postalCode: NEGOCIO.direccion.codigoPostal,
      addressCountry: NEGOCIO.direccion.pais,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: NEGOCIO.geo.lat,
      longitude: NEGOCIO.geo.lng,
    },
    openingHoursSpecification: horarioASchema(NEGOCIO.horario),
    sameAs: Object.values(NEGOCIO.redes).filter(Boolean),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: puntajePromedio(),
      reviewCount: TESTIMONIOS.length,
      bestRating: 5,
    },
    employee: EQUIPO.map((p) => ({
      '@type': 'Person',
      name: p.nombre,
      jobTitle: p.rol,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: SERVICIOS.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.nombre,
          description: s.descripcion,
        },
        ...(s.precio !== null && { price: s.precio, priceCurrency: 'ARS' }),
      })),
    },
  }
}

/** Marca la landing como sitio con buscador interno de servicios. */
export function jsonLdWebSite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${NEGOCIO.url}/#website`,
    url: NEGOCIO.url,
    name: NEGOCIO.nombre,
    inLanguage: 'es-AR',
    publisher: { '@id': `${NEGOCIO.url}/#negocio` },
  }
}

/** Miga de pan para rutas internas: mejora cómo se ve la URL en resultados. */
export function jsonLdBreadcrumb(items: { nombre: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.nombre,
      item: `${NEGOCIO.url}${item.path}`,
    })),
  }
}

/** Escapa `<` para que un `</script>` en los datos no rompa el bloque JSON-LD. */
export function serializarJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Etiquetas `<head>` de una ruta, ya listas para inyectar en el HTML. */
export function construirHead(meta: MetaRuta, jsonLd: unknown[] = []): string {
  const canonical = urlCanonica(meta.path)
  const imagen = `${NEGOCIO.url}${meta.imagen ?? '/og-image.jpg'}`

  const tags = [
    `<title>${escapar(meta.titulo)}</title>`,
    `<meta name="description" content="${escapar(meta.descripcion)}" />`,
    // Una página noindex no debería declarar canonical: son señales que se
    // contradicen y Google las reporta como conflicto.
    meta.noIndex ? '' : `<link rel="canonical" href="${canonical}" />`,
    meta.noIndex
      ? '<meta name="robots" content="noindex, nofollow" />'
      : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapar(NEGOCIO.nombre)}" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta property="og:title" content="${escapar(meta.titulo)}" />`,
    `<meta property="og:description" content="${escapar(meta.descripcion)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${imagen}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapar(meta.titulo)}" />`,
    `<meta name="twitter:description" content="${escapar(meta.descripcion)}" />`,
    `<meta name="twitter:image" content="${imagen}" />`,
    ...jsonLd.map(
      (data) => `<script type="application/ld+json">${serializarJsonLd(data)}</script>`,
    ),
  ]

  return tags.filter(Boolean).join('\n    ')
}

/**
 * URL canónica de una ruta. La raíz lleva barra final para que coincida con lo
 * que declara el sitemap: si difieren, Google las trata como URLs distintas.
 */
export function urlCanonica(path: string): string {
  return `${NEGOCIO.url}${path === '/' ? '/' : path}`
}

function escapar(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
