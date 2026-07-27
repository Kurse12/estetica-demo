import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { PROCESO } from '@/data/proceso'
import { Container } from '@/components/ui/Container'
import { Imagen } from '@/components/ui/Imagen'
import { TextoRevelado } from '@/components/TextoRevelado'
import { gsap } from '@/lib/gsap'
import { O_SIN_MOVIMIENTO, Y_CON_MOVIMIENTO } from '@/config'

/**
 * "Cómo es tu visita", con la sección clavada mientras se recorren los pasos.
 *
 * En escritorio el bloque queda fijo y el scroll avanza una timeline que cambia
 * texto e imagen. En mobile no tiene sentido —no hay espacio para dos columnas
 * y secuestrar el scroll en pantallas chicas molesta más de lo que aporta—, así
 * que ahí los pasos se apilan y aparecen con un fundido simple.
 */
export function Proceso() {
  const seccion = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Escritorio con movimiento permitido: pin + scrub.
      mm.add(`(min-width: 1024px)${Y_CON_MOVIMIENTO}`, () => {
          const pasos = gsap.utils.toArray<HTMLElement>('[data-paso]')
          const imagenes = gsap.utils.toArray<HTMLElement>('[data-paso-imagen]')

          // Estado inicial: solo el primer paso visible.
          gsap.set(pasos.slice(1), { opacity: 0, y: 40 })
          gsap.set(imagenes.slice(1), { opacity: 0, scale: 1.06 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: seccion.current,
              start: 'top top',
              // Un tramo de scroll por transición, más un respiro al final.
              end: () => `+=${(PROCESO.length - 1) * 70 + 40}%`,
              pin: true,
              scrub: 0.8,
              // Sin esto, el pin deja un salto al recalcular en un resize.
              invalidateOnRefresh: true,
            },
          })

          pasos.forEach((paso, i) => {
            if (i === 0) return

            tl.to(pasos[i - 1], { opacity: 0, y: -40, duration: 0.4 }, i - 1)
              .to(imagenes[i - 1], { opacity: 0, scale: 0.98, duration: 0.4 }, i - 1)
              .to(paso, { opacity: 1, y: 0, duration: 0.4 }, i - 0.7)
              .to(imagenes[i], { opacity: 1, scale: 1, duration: 0.5 }, i - 0.7)
          })

        return () => tl.kill()
      })

      // Mobile o movimiento reducido: aparición simple, sin pin.
      mm.add(`(max-width: 1023px)${O_SIN_MOVIMIENTO}`, () => {
        const animaciones = gsap.utils
          .toArray<HTMLElement>('[data-paso-bloque]')
          .map((bloque) =>
            gsap.from(bloque, {
              opacity: 0,
              y: 28,
              duration: 0.6,
              ease: 'suave',
              scrollTrigger: { trigger: bloque, start: 'top 85%', once: true },
            }),
          )

        return () => animaciones.forEach((a) => a.kill())
      })

      return () => mm.revert()
    },
    { scope: seccion },
  )

  return (
    <section
      ref={seccion}
      aria-labelledby="proceso-titulo"
      data-animar
      className="overflow-hidden bg-papel-alt py-16 sm:py-24 lg:flex lg:min-h-screen lg:items-center lg:py-0"
    >
      <Container className="w-full">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-marca-600 uppercase">
          Cómo trabajamos
        </p>
        <TextoRevelado className="mb-12 text-3xl sm:text-4xl">
          <span id="proceso-titulo">Cómo es tu visita</span>
        </TextoRevelado>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Escritorio: los pasos se superponen y solo uno está visible. */}
          <ol className="hidden lg:grid lg:grid-cols-1 lg:grid-rows-1">
            {PROCESO.map((paso) => (
              <li
                key={paso.numero}
                data-paso
                className="col-start-1 row-start-1 self-center"
              >
                <span className="font-display text-5xl text-marca-300">{paso.numero}</span>
                <h3 className="mt-4 text-2xl">{paso.titulo}</h3>
                <p className="mt-3 max-w-md text-lg text-tinta-suave text-pretty">
                  {paso.descripcion}
                </p>
              </li>
            ))}
          </ol>

          <div className="relative hidden lg:grid lg:grid-cols-1 lg:grid-rows-1">
            {PROCESO.map((paso) => (
              <div
                key={paso.numero}
                data-paso-imagen
                className="col-start-1 row-start-1 overflow-hidden rounded-card"
              >
                <Imagen src={paso.imagen} alt={paso.titulo} ratio="retrato" />
              </div>
            ))}
          </div>

          {/* Mobile: cada paso, con su imagen, uno debajo del otro. */}
          <ol className="space-y-12 lg:hidden">
            {PROCESO.map((paso) => (
              <li key={paso.numero} data-paso-bloque>
                <div className="overflow-hidden rounded-card">
                  <Imagen src={paso.imagen} alt={paso.titulo} ratio="retrato" />
                </div>
                <span className="mt-5 block font-display text-4xl text-marca-300">
                  {paso.numero}
                </span>
                <h3 className="mt-2 text-xl">{paso.titulo}</h3>
                <p className="mt-2 text-tinta-suave text-pretty">{paso.descripcion}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
