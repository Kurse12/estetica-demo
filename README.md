# Lumière Estética — landing + reservas

Landing page para un centro de estética femenina, con catálogo de servicios,
galería de trabajos, presentación del equipo y sistema de reserva de turnos.

**Estado:** base funcional terminada. La pasada de diseño está pendiente.

## Stack

| Pieza | Qué resuelve |
| --- | --- |
| React 19 + TypeScript + Vite | Base de la app |
| Tailwind v4 | Estilos, con tokens en `src/index.css` |
| React Router 7 | Enrutado del lado del cliente |
| Motion | Animaciones declarativas (entradas, transiciones entre pasos) |
| GSAP + ScrollTrigger | Timelines encadenadas y efectos anclados al scroll |
| Lenis | Scroll suave, sincronizado con GSAP |
| React Hook Form + Zod | Formulario de reserva con validación tipada |
| date-fns | Cálculo de fechas y slots horarios |
| Embla | Carrusel de testimonios |

## Comandos

```bash
npm run dev         # servidor de desarrollo
npm run build       # typecheck + build cliente + build SSR + prerender
npm run verificar   # comprueba el motor de disponibilidad de turnos
npm run imagenes    # lista qué imágenes faltan en public/
npm run lint        # oxlint
```

## SEO

El sitio se prerenderiza: `npm run build` corre dos builds de Vite (cliente y
SSR) y después `scripts/prerender.js` genera un HTML estático por ruta con el
contenido ya renderizado, los metadatos, Open Graph y JSON-LD. No depende de que
el buscador ejecute JavaScript.

También se generan `sitemap.xml` y `robots.txt` a partir de `src/routes-meta.ts`,
así que agregar una ruta ahí la incorpora al prerender y al sitemap sin más pasos.

El JSON-LD de la home declara el negocio como `BeautySalon` con dirección,
horarios, catálogo de servicios, equipo y puntaje agregado: es lo que habilita
los resultados enriquecidos y la ficha en Maps.

### Al desplegar

El hosting tiene que servir los `index.html` de cada carpeta (`/servicios` →
`dist/servicios/index.html`). Netlify, Vercel, Cloudflare Pages y GitHub Pages lo
hacen por defecto. Usar `dist/404.html` como página de error.

> `npm run preview` aplica fallback SPA y sirve siempre la home, así que **no
> sirve para verificar el prerender**. Para eso, levantá `dist/` con cualquier
> servidor estático común.

## Animaciones

El reparto es deliberado: **Motion** para lo declarativo y ligado a estado
(entradas en viewport, hover, transiciones entre rutas y entre pasos del wizard);
**GSAP** para lo que necesita timeline o scroll (revelados de texto, parallax,
pin). **Lenis** da el scroll suave y le avisa a ScrollTrigger en cada frame.

| Dónde | Qué hace | Con qué |
| --- | --- | --- |
| Hero | Título por líneas, foto que se descubre con `clip-path`, parallax al scrollear | GSAP + SplitText |
| Títulos de sección | Revelado línea por línea con máscara | `TextoRevelado` |
| Cifras | Contadores que suben al entrar en pantalla | `Contador` |
| Cómo es tu visita | Sección clavada, los pasos avanzan con el scroll | ScrollTrigger `pin` |
| Marquee | Cinta de categorías en bucle | CSS puro |
| Header | Línea de progreso de lectura | `useScroll` |
| Cards | Elevación y acercamiento de la foto al hover | Motion + CSS |
| Botones principales | Atracción hacia el cursor | `useSpring` |
| Cambio de ruta | Fundido corto entre páginas | `AnimatePresence` |

GSAP se importa siempre desde `src/lib/gsap.ts`, que registra los plugins una
sola vez y define la curva `suave`. Desde GSAP 3.13 los plugins antes pagos
—SplitText incluido— vienen en el paquete público.

### Dos garantías que sostiene el sistema

**Movimiento reducido — desactivado en esta demo.** Toda la lógica que respeta
`prefers-reduced-motion` está escrita y probada, pero pasa por un único
interruptor en [`src/config.ts`](src/config.ts):

```ts
export const RESPETAR_MOVIMIENTO_REDUCIDO = false
```

En `false` (lo actual) el movimiento corre siempre, sin importar la preferencia
del sistema de quien mire la demo. Las animaciones de GSAP usan la media query
que exporta ese archivo, las de Motion consultan `useMovimientoReducido()`, y
para el CSS el equivalente es la clase `forzar-movimiento` en el `<html>` de
`index.html`.

> ⚠️ **Antes de producción**: poner el flag en `true` y quitar la clase
> `forzar-movimiento`. Ignorar esa preferencia es un problema real de
> accesibilidad — hay gente a la que el movimiento le provoca mareo o náuseas.
> Son los dos únicos cambios necesarios; el resto de la lógica ya está.

Verificado en navegador con `prefers-reduced-motion: reduce` forzado: SplitText
parte 9 líneas, ScrollTrigger crea el `pin-spacer`, Lenis se inicializa y el
marquee sigue animando.

**Sin JavaScript.** Motion serializa su estado inicial (`opacity: 0`) en el HTML
prerenderizado. Si el JS no corriera, ese contenido quedaría invisible para
siempre. Por eso un script inline en `<head>` marca `html.js` antes del primer
pintado, y `index.css` devuelve a la vista todo lo marcado con `data-animar`
cuando esa clase falta. **Cualquier elemento animado nuevo tiene que llevar
`data-animar`.** Verificado con el JS desactivado: 24 elementos animados, 0
invisibles.

## Estructura

```
src/
  data/          Datos mock: negocio, servicios, equipo, trabajos, testimonios
  types/         Tipos de dominio — la fuente de verdad de las formas de datos
  lib/           Disponibilidad, reservas, SEO, validación, utilidades
  components/
    layout/      Header, Footer, Layout
    sections/    Secciones de la landing
    reservas/    Wizard de turnos (4 pasos + confirmación)
    ui/          Primitivos: Button, Container, Section, Imagen
  pages/         Una por ruta
  routes-meta.ts Rutas + metadatos SEO (lo lee la app y el script de build)
scripts/
  prerender.js   Genera el HTML estático, el sitemap y el robots
```

## Datos

Todo el contenido vive en `src/data/`, tipado contra `src/types/`. Para adaptar
el sitio a un centro real alcanza con editar esos archivos:

- `negocio.ts` — nombre, contacto, dirección, horarios, redes, URL del sitio.
  Alimenta header, footer, mapa, SEO y JSON-LD.
- `servicios.ts` — catálogo, con duración y precio de cada servicio.
- `equipo.ts` — profesionales, qué servicios hace cada una y su horario semanal.
- `trabajos.ts` — galería y testimonios.

La disponibilidad de turnos se calcula cruzando el horario de cada profesional,
la duración del servicio y los turnos ya tomados.

## Reservas

Flujo de cuatro pasos: servicio → profesional → día y hora → datos. Se puede
entrar con pasos ya resueltos vía query params
(`/reservar?servicio=lifting-de-pestanas`), que es lo que usan los botones del
catálogo y de las fichas del equipo.

Reglas configurables en `src/data/negocio.ts`:

- `INTERVALO_SLOTS_MIN` — granularidad de la grilla (30 min).
- `ANTICIPACION_MINIMA_HS` — anticipación mínima para reservar (2 h).
- `VENTANA_RESERVA_DIAS` — hasta cuándo se puede reservar (60 días).

Elegir "cualquier profesional disponible" muestra cada horario una sola vez y
asigna la primera que tenga lugar.

### Persistencia

`src/lib/reservas.ts` guarda los turnos en `localStorage` y simula latencia de
red. Las firmas son las de un cliente HTTP: para enchufar un backend real solo
cambia el cuerpo de esas funciones, sin tocar componentes. Antes de confirmar
revalida la disponibilidad, por si el horario se ocupó mientras se completaba el
formulario.

## Pendientes

- **Diseño.** Los tokens de `src/index.css` (`@theme`) son deliberadamente
  sobrios; cambiarlos repinta todo el sitio sin tocar componentes.
- **Imágenes.** Faltan las 42: `<Imagen>` muestra un marcador con el texto
  alternativo hasta que estén. Especificaciones, qué va en cada una y dónde
  buscarlas en [IMAGENES.md](IMAGENES.md); `npm run imagenes` dice qué falta.
- **Íconos de marca.** lucide-react v1 dejó de incluirlos; Instagram usa `Camera`
  como placeholder.
- **Peso del bundle.** 751 kB (~245 kB gzip) en un solo chunk. Como cada ruta se
  prerenderiza, partirlo con `React.lazy` requiere manejar Suspense en el
  renderizado del build; queda para la pasada de performance.
- **Backend.** Los turnos viven en el navegador. Falta API, notificaciones por
  mail/WhatsApp y un panel para el centro.
- **Zona horaria.** La agenda se calcula en hora local del navegador. Si alguna
  vez se reserva desde otra zona, hay que pasar los cálculos a la timezone del
  negocio (`ZONA_HORARIA`) con `@date-fns/tz`.
