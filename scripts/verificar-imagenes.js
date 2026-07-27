import { readdir, readFile, stat } from 'node:fs/promises'
import { dirname, extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Informa qué imágenes referencia el código y cuáles todavía faltan en `public/`.
 *
 * Lee las rutas del propio código en vez de mantener una lista aparte: si se
 * agrega un servicio o una profesional, aparece acá sin tocar este script.
 */

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dirFuente = join(raiz, 'src')
const dirPublico = join(raiz, 'public')

/** Peso a partir del cual conviene recomprimir, en KB. */
const PESO_MAXIMO_KB = 250

const RUTA_IMAGEN = /["'](\/(?:img|og-image)[^"']*\.(?:jpg|jpeg|png|webp|avif|svg))["']/g

async function archivosDe(dir) {
  const entradas = await readdir(dir, { withFileTypes: true })
  const salida = []
  for (const entrada of entradas) {
    const ruta = join(dir, entrada.name)
    if (entrada.isDirectory()) salida.push(...(await archivosDe(ruta)))
    else if (['.ts', '.tsx'].includes(extname(entrada.name))) salida.push(ruta)
  }
  return salida
}

const referencias = new Set()
for (const archivo of await archivosDe(dirFuente)) {
  const contenido = await readFile(archivo, 'utf-8')
  for (const m of contenido.matchAll(RUTA_IMAGEN)) referencias.add(m[1])
}

const rutas = [...referencias].sort()
const faltantes = []
const pesadas = []
let presentes = 0

for (const ruta of rutas) {
  try {
    const info = await stat(join(dirPublico, ruta))
    presentes++
    const kb = info.size / 1024
    if (kb > PESO_MAXIMO_KB) pesadas.push({ ruta, kb: Math.round(kb) })
  } catch {
    faltantes.push(ruta)
  }
}

// Agrupamos por carpeta para que la lista sea navegable.
const porGrupo = new Map()
for (const ruta of faltantes) {
  const carpeta = ruta.split('/').slice(0, -1).join('/')
  const grupo = carpeta === '' ? 'public/ (raíz)' : `public${carpeta}/`
  if (!porGrupo.has(grupo)) porGrupo.set(grupo, [])
  porGrupo.get(grupo).push(ruta.split('/').pop())
}

console.log(`\nImágenes referenciadas: ${rutas.length}`)
console.log(`Presentes en public/:   ${presentes}`)
console.log(`Faltantes:              ${faltantes.length}\n`)

for (const [grupo, archivos] of [...porGrupo].sort()) {
  console.log(`  ${grupo}`)
  for (const archivo of archivos) console.log(`     · ${archivo}`)
  console.log('')
}

if (pesadas.length > 0) {
  console.log(`Pesan más de ${PESO_MAXIMO_KB} KB y conviene recomprimir:`)
  for (const { ruta, kb } of pesadas) console.log(`  ! ${ruta} — ${kb} KB`)
  console.log('')
}

if (faltantes.length === 0) {
  console.log('✓ Están todas. Ver IMAGENES.md para las medidas recomendadas.\n')
} else {
  console.log('Mientras falten, <Imagen> muestra un marcador con el texto alt.')
  console.log('Especificaciones y dónde buscarlas: IMAGENES.md\n')
}
