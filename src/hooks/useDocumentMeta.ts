import { useEffect } from 'react'
import { urlCanonica, type MetaRuta } from '@/lib/seo'

function setMeta(selector: string, attr: 'name' | 'property', clave: string, valor: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, clave)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', valor)
}

/**
 * Sincroniza `<head>` al navegar entre rutas.
 *
 * El HTML prerenderizado ya trae los tags correctos para la carga inicial (que
 * es lo que leen los buscadores); esto mantiene el título y el canonical al día
 * cuando el usuario navega del lado del cliente.
 */
export function useDocumentMeta(meta: MetaRuta): void {
  useEffect(() => {
    document.title = meta.titulo

    setMeta('meta[name="description"]', 'name', 'description', meta.descripcion)
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.titulo)
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      meta.descripcion,
    )

    const canonical = urlCanonica(meta.path)
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical)

    const existente = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

    if (meta.noIndex) {
      // Coherente con el prerender: la 404 no declara canonical.
      existente?.remove()
    } else {
      const link = existente ?? document.createElement('link')
      link.rel = 'canonical'
      link.href = canonical
      if (!existente) document.head.appendChild(link)
    }

    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      meta.noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    )
  }, [meta])
}
