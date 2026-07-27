import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/**
 * Genera un HTML estático por ruta.
 *
 * Corre después de los dos builds de Vite (cliente y SSR) y reemplaza los
 * marcadores `<!--app-->` y `<!--head-->` de la plantilla por el markup y los
 * metadatos de cada ruta. El resultado es un sitio 100% estático que cualquier
 * buscador lee sin ejecutar JavaScript.
 */

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dirCliente = join(raiz, 'dist')
const dirServidor = join(raiz, 'dist-ssr')

const plantilla = await readFile(join(dirCliente, 'index.html'), 'utf-8')

// Import por URL: en Windows una ruta absoluta tipo "D:\..." no es un
// especificador de módulo válido.
const { render, RUTAS_ESTATICAS, NEGOCIO } = await import(
  pathToFileURL(join(dirServidor, 'entry-server.js')).href
)

/** "/" → dist/index.html; "/servicios" → dist/servicios/index.html */
function archivoDeRuta(path) {
  return path === '/' ? join(dirCliente, 'index.html') : join(dirCliente, path, 'index.html')
}

const generadas = []

for (const meta of RUTAS_ESTATICAS) {
  const { html, head } = render(meta.path)

  const salida = plantilla
    .replace('<!--head-->', head)
    .replace('<div id="root"><!--app--></div>', `<div id="root">${html}</div>`)

  const destino = archivoDeRuta(meta.path)
  await mkdir(dirname(destino), { recursive: true })
  await writeFile(destino, salida, 'utf-8')

  generadas.push(meta)
  console.log(`  ✓ ${meta.path.padEnd(12)} → ${destino.replace(raiz, '.')}`)
}

// Netlify, Vercel y similares sirven este archivo ante una ruta inexistente.
await writeFile(
  join(dirCliente, '404.html'),
  await readFile(join(dirCliente, '404', 'index.html'), 'utf-8'),
  'utf-8',
)

await generarSitemap(generadas)
await generarRobots()

console.log(`\n✓ ${generadas.length} rutas prerenderizadas.`)

async function generarSitemap(rutas) {
  const hoy = new Date().toISOString().slice(0, 10)

  const urls = rutas
    .filter((meta) => !meta.noIndex)
    .map((meta) => {
      const loc = `${NEGOCIO.url}${meta.path === '/' ? '/' : meta.path}`
      // La home y la página de reservas son las que más cambian y más importan.
      const prioridad =
        meta.path === '/' ? '1.0' : meta.path === '/reservar' ? '0.9' : '0.8'

      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${hoy}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${prioridad}</priority>
  </url>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  await writeFile(join(dirCliente, 'sitemap.xml'), xml, 'utf-8')
  console.log('  ✓ sitemap.xml')
}

async function generarRobots() {
  const robots = `User-agent: *
Allow: /

Sitemap: ${NEGOCIO.url}/sitemap.xml
`

  await writeFile(join(dirCliente, 'robots.txt'), robots, 'utf-8')
  console.log('  ✓ robots.txt')
}
