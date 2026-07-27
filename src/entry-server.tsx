// Este archivo es un entrypoint de build, no un módulo de la app: nunca pasa
// por fast refresh, así que exportar funciones junto a componentes no molesta.
/* eslint-disable react/only-export-components */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import type { MetaRuta } from './lib/seo'
import { construirHead, jsonLdBreadcrumb, jsonLdNegocio, jsonLdWebSite } from './lib/seo'
import { META_RUTAS, RUTAS_ESTATICAS } from './routes-meta'
import App from './App'

/**
 * Entrada de renderizado en build.
 *
 * `prerender.js` importa este módulo, pide cada ruta y escribe el HTML
 * resultante en disco. No corre en runtime: no hay servidor en producción.
 */

// Reexportados para que `scripts/prerender.js` arme sitemap y robots sin tener
// que resolver TypeScript por su cuenta.
export { RUTAS_ESTATICAS }
export { NEGOCIO } from './data/negocio'

const META_POR_PATH = new Map<string, MetaRuta>(
  Object.values(META_RUTAS).map((meta) => [meta.path, meta]),
)

/** El JSON-LD del negocio va solo en la home para no duplicar la entidad. */
function jsonLdDeRuta(meta: MetaRuta): unknown[] {
  if (meta.path === '/') {
    return [jsonLdNegocio(), jsonLdWebSite()]
  }

  return [
    jsonLdBreadcrumb([
      { nombre: 'Inicio', path: '/' },
      { nombre: meta.titulo.split('—')[0].trim(), path: meta.path },
    ]),
  ]
}

export interface ResultadoRender {
  html: string
  head: string
}

export function render(url: string): ResultadoRender {
  const meta = META_POR_PATH.get(url) ?? META_RUTAS.noEncontrado

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )

  return { html, head: construirHead(meta, jsonLdDeRuta(meta)) }
}
