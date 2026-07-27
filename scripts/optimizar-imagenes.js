import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

/**
 * Normaliza las imágenes de `public/` a la proporción y el peso que espera cada
 * sección del sitio.
 *
 * Las fotos de banco vienen en 4000 px y varios MB: servirlas así arruina la
 * carga. Este script las recorta a la proporción correcta y las recomprime.
 *
 * Los originales se copian a `_originales/` (fuera de `public/`, ignorado por
 * git) antes de tocar nada, así el recorte siempre se puede rehacer.
 *
 *   node scripts/optimizar-imagenes.js          # procesa lo que haga falta
 *   node scripts/optimizar-imagenes.js --forzar # reprocesa todo
 */

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dirPublico = join(raiz, 'public')
const dirOriginales = join(raiz, '_originales')
const forzar = process.argv.includes('--forzar')

/**
 * Destino de cada carpeta. Tiene que coincidir con el `ratio` que usa `<Imagen>`
 * en los componentes: si cambia uno, cambia el otro.
 */
const OBJETIVOS = [
  { patron: /^img[/\\]hero\./, ancho: 1200, alto: 1600, calidad: 82 },
  { patron: /^img[/\\]servicios[/\\]/, ancho: 900, alto: 900, calidad: 80 },
  { patron: /^img[/\\]equipo[/\\]/, ancho: 800, alto: 1066, calidad: 82 },
  { patron: /^img[/\\]trabajos[/\\]/, ancho: 900, alto: 900, calidad: 80 },
  { patron: /^img[/\\]proceso[/\\]/, ancho: 900, alto: 1200, calidad: 82 },
  { patron: /^og-image\./, ancho: 1200, alto: 630, calidad: 85 },
]

/**
 * Excepciones al recorte automático.
 *
 * `attention` acierta en la mayoría, pero se guía por el detalle de la imagen y
 * a veces elige mal: se va a un fondo texturado, o en un antes/después se queda
 * con la mitad equivocada. Acá se fija la zona a mano.
 *
 * Las claves usan barras normales; se normalizan al comparar.
 */
const AJUSTES = {
  // La mano ocupa el tercio derecho; el fondo tejido tiene más "detalle" y se
  // llevaba el recorte.
  'img/servicios/semipermanente.jpg': { posicion: 'right' },
  // Es un antes/después vertical: arriba la pestaña natural, abajo el
  // resultado del lifting. Queremos mostrar el resultado.
  'img/servicios/lifting-pestanas.jpg': { posicion: 'bottom' },

  // Collages antes/después: recortarlos perdería una de las dos mitades, que es
  // justo lo que hay que mostrar. `contener` los encaja enteros con relleno.
  'img/trabajos/facial-01.jpg': { modo: 'contener' },
  'img/trabajos/facial-02.jpg': { modo: 'contener' },
  'img/trabajos/corporal-01.jpg': { modo: 'contener' },
  'img/trabajos/pestanas-02.jpg': { modo: 'contener' },
  'img/trabajos/cejas-01.jpg': { modo: 'contener' },
}

/** Relleno de los collages: el mismo `--color-papel` del sitio. */
const FONDO_RELLENO = { r: 253, g: 252, b: 250 }

function ajusteDe(rutaRelativa) {
  return AJUSTES[rutaRelativa.replace(/\\/g, '/')] ?? {}
}

function objetivoDe(rutaRelativa) {
  return OBJETIVOS.find((o) => o.patron.test(rutaRelativa))
}

/**
 * Opciones de `resize` para un archivo.
 *
 * Por defecto recorta (`cover`) hacia la zona de mayor detalle. Con
 * `modo: 'contener'` entra la imagen completa y se rellena el sobrante: es lo
 * que necesitan los collages, donde cortar equivale a borrar información.
 */
function opcionesResize(rutaRelativa) {
  const ajuste = ajusteDe(rutaRelativa)

  if (ajuste.modo === 'contener') {
    return { fit: 'contain', background: FONDO_RELLENO }
  }

  return { fit: 'cover', position: ajuste.posicion ?? sharp.strategy.attention }
}

/** `true` si el archivo tiene una excepción declarada, para marcarlo en el log. */
function tieneAjuste(rutaRelativa) {
  return Object.keys(ajusteDe(rutaRelativa)).length > 0
}

async function imagenesDe(dir) {
  const salida = []
  for (const entrada of await readdir(dir, { withFileTypes: true })) {
    const ruta = join(dir, entrada.name)
    if (entrada.isDirectory()) salida.push(...(await imagenesDe(ruta)))
    else if (/\.(jpe?g|png|webp)$/i.test(entrada.name)) salida.push(ruta)
  }
  return salida
}

const kb = (bytes) => Math.round(bytes / 1024)

const archivos = await imagenesDe(dirPublico)
let procesadas = 0
let omitidas = 0
let bytesAntes = 0
let bytesDespues = 0

for (const archivo of archivos) {
  const rel = relative(dirPublico, archivo)
  const objetivo = objetivoDe(rel)
  if (!objetivo) continue

  const actual = await readFile(archivo)
  const metaActual = await sharp(actual).metadata()

  const yaEstaBien =
    metaActual.width === objetivo.ancho &&
    metaActual.height === objetivo.alto &&
    actual.length <= 300 * 1024

  if (yaEstaBien && !forzar) {
    omitidas++
    continue
  }

  // Copia de resguardo antes del primer recorte, nunca después: si el script
  // se corre dos veces, el respaldo tiene que seguir siendo la foto original.
  const respaldo = join(dirOriginales, rel)
  try {
    await stat(respaldo)
  } catch {
    await mkdir(dirname(respaldo), { recursive: true })
    await writeFile(respaldo, actual)
  }

  // Siempre se recorta desde el original, nunca desde el resultado anterior:
  // reprocesar sobre lo ya recortado iría degradando la imagen en cada pasada.
  const fuente = await readFile(respaldo)
  const meta = await sharp(fuente).metadata()

  const procesada = await sharp(fuente)
    .resize(objetivo.ancho, objetivo.alto, opcionesResize(rel))
    // Aplana sobre el fondo: sin esto, un collage PNG con transparencia sale
    // con el relleno en negro al pasar a JPEG.
    .flatten({ background: FONDO_RELLENO })
    .jpeg({ quality: objetivo.calidad, mozjpeg: true, progressive: true })
    .toBuffer()

  await writeFile(archivo, procesada)

  // Comparamos contra el original: es el ahorro real frente a la foto bajada.
  bytesAntes += fuente.length
  bytesDespues += procesada.length
  procesadas++

  const flecha = `${meta.width}×${meta.height} → ${objetivo.ancho}×${objetivo.alto}`
  const ajustada = tieneAjuste(rel) ? ' (ajuste fijado)' : ''
  console.log(
    `  ✓ ${rel.padEnd(34)} ${flecha.padEnd(22)} ${kb(fuente.length)} → ${kb(procesada.length)} KB${ajustada}`,
  )
}

console.log(`\n${procesadas} procesadas, ${omitidas} ya estaban bien.`)
if (procesadas > 0) {
  const ahorro = Math.round((1 - bytesDespues / bytesAntes) * 100)
  console.log(`Peso: ${kb(bytesAntes)} KB → ${kb(bytesDespues)} KB (−${ahorro}%)`)
  console.log(`Originales guardados en _originales/\n`)
}
