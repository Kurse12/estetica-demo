import { cn } from '@/lib/utils'

interface MarqueeProps {
  items: string[]
  /** Segundos que tarda en dar una vuelta completa. Más alto, más lento. */
  duracion?: number
  className?: string
}

/**
 * Cinta de texto en desplazamiento continuo.
 *
 * Va con animación CSS y no con JS: es un bucle lineal sin estado, y dejarlo en
 * el compositor evita ocupar el hilo principal mientras corren las animaciones
 * de scroll. La lista se renderiza dos veces para que el corte sea invisible.
 */
export function Marquee({ items, duracion = 40, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        'relative flex overflow-hidden border-y border-borde bg-papel-alt py-5',
        // Difuminado en los extremos: el texto entra y sale en vez de cortarse.
        '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <div
        className="marquee-pista flex shrink-0 items-center gap-10 pr-10"
        style={{ '--marquee-duracion': `${duracion}s` } as React.CSSProperties}
      >
        {/* Dos pasadas del mismo contenido: la copia solo existe para tapar el
            salto, así que no la anunciamos dos veces. */}
        {[0, 1].map((pasada) => (
          <ul
            key={pasada}
            aria-hidden={pasada === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-10"
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex shrink-0 items-center gap-10 font-display text-xl whitespace-nowrap text-tinta-suave sm:text-2xl"
              >
                {item}
                <span aria-hidden="true" className="text-marca-400">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
