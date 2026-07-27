import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { TESTIMONIOS } from '@/data/trabajos'
import { getServicio } from '@/data/servicios'
import { Section } from '@/components/ui/Section'
import { formatearFechaLarga } from '@/lib/utils'

export function Testimonios() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    // Sin arrastre táctil en escritorio se pierde poco; en mobile es esencial.
    dragFree: false,
  })
  const [puedeAnterior, setPuedeAnterior] = useState(false)
  const [puedeSiguiente, setPuedeSiguiente] = useState(false)

  const anterior = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const siguiente = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const actualizar = () => {
      setPuedeAnterior(emblaApi.canScrollPrev())
      setPuedeSiguiente(emblaApi.canScrollNext())
    }

    actualizar()
    emblaApi.on('select', actualizar).on('reInit', actualizar)

    return () => {
      emblaApi.off('select', actualizar).off('reInit', actualizar)
    }
  }, [emblaApi])

  return (
    <Section
      id="testimonios"
      copete="Reseñas"
      titulo="Lo que dicen nuestras clientas"
      contenedor="ancho"
    >
      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden">
          <ul className="flex gap-6">
            {TESTIMONIOS.map((testimonio) => {
              const servicio = testimonio.servicioId
                ? getServicio(testimonio.servicioId)
                : undefined

              return (
                <li
                  key={testimonio.id}
                  className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <figure className="flex h-full flex-col rounded-card border border-borde bg-papel p-6">
                    <div
                      className="flex gap-0.5"
                      aria-label={`${testimonio.puntaje} de 5 estrellas`}
                    >
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          size={15}
                          aria-hidden="true"
                          className={
                            i < testimonio.puntaje
                              ? 'fill-marca-500 text-marca-500'
                              : 'text-borde'
                          }
                        />
                      ))}
                    </div>

                    <blockquote className="mt-4 flex-1 text-pretty">
                      «{testimonio.texto}»
                    </blockquote>

                    <figcaption className="mt-5 border-t border-borde pt-4 text-sm">
                      <span className="font-medium">{testimonio.nombre}</span>
                      <span className="block text-tinta-suave">
                        {servicio ? `${servicio.nombre} · ` : ''}
                        {formatearFechaLarga(testimonio.fecha)}
                      </span>
                    </figcaption>
                  </figure>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-6 flex gap-2">
          <BotonCarrusel
            onClick={anterior}
            disabled={!puedeAnterior}
            etiqueta="Reseña anterior"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </BotonCarrusel>
          <BotonCarrusel
            onClick={siguiente}
            disabled={!puedeSiguiente}
            etiqueta="Reseña siguiente"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </BotonCarrusel>
        </div>
      </div>
    </Section>
  )
}

function BotonCarrusel({
  children,
  onClick,
  disabled,
  etiqueta,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled: boolean
  etiqueta: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={etiqueta}
      className="focus-anillo rounded-full border border-borde p-2.5 transition-colors hover:bg-papel-alt disabled:opacity-40 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  )
}
