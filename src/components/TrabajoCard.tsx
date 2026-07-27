import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeftRight } from 'lucide-react'
import type { Trabajo } from '@/types'
import { getProfesional } from '@/data/equipo'
import { Imagen } from '@/components/ui/Imagen'
import { itemEscalonado } from '@/lib/animaciones'
import { cn } from '@/lib/utils'

/**
 * Trabajo de la galería, en uno de tres formatos.
 *
 * - `comparador`: dos fotos y un botón para alternar.
 * - `collage`: una pieza que ya trae ambos momentos; se rotula para que quede
 *   claro que es una comparación y no una foto suelta.
 * - `simple`: solo el resultado.
 */
export function TrabajoCard({ trabajo }: { trabajo: Trabajo }) {
  const [mostrandoAntes, setMostrandoAntes] = useState(false)
  const profesional = getProfesional(trabajo.profesionalId)

  const esComparador = trabajo.formato === 'comparador'
  const esCollage = trabajo.formato === 'collage'

  const src = esComparador && mostrandoAntes ? trabajo.imagenAntes : trabajo.imagen

  const alt = esComparador
    ? `${trabajo.titulo} — ${mostrandoAntes ? 'antes' : 'después'} del tratamiento`
    : esCollage
      ? `${trabajo.titulo} — antes y después del tratamiento`
      : trabajo.titulo

  return (
    <motion.figure
      variants={itemEscalonado}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-card border border-borde bg-papel transition-shadow duration-300 hover:shadow-lg hover:shadow-tinta/5"
    >
      <div className="relative">
        <Imagen src={src} alt={alt} ratio="cuadrado" zoomAlHover={!esComparador} />

        {esComparador && (
          <>
            <span
              className={cn(
                'pointer-events-none absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-medium',
                mostrandoAntes ? 'bg-tinta text-papel' : 'bg-marca-600 text-white',
              )}
            >
              {mostrandoAntes ? 'Antes' : 'Después'}
            </span>

            <button
              type="button"
              onClick={() => setMostrandoAntes((v) => !v)}
              aria-pressed={mostrandoAntes}
              className="focus-anillo absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-papel/90 px-3 py-1.5 text-xs font-medium backdrop-blur transition-colors hover:bg-papel"
            >
              <ArrowLeftRight size={13} aria-hidden="true" />
              Ver {mostrandoAntes ? 'después' : 'antes'}
            </button>
          </>
        )}

        {esCollage && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-marca-600 px-2.5 py-1 text-xs font-medium text-white">
            Antes y después
          </span>
        )}
      </div>

      <figcaption className="p-4">
        <h3 className="text-base font-medium">{trabajo.titulo}</h3>
        {profesional && (
          <p className="mt-1 text-sm text-tinta-suave">Por {profesional.nombre}</p>
        )}
        {trabajo.descripcion && (
          <p className="mt-2 text-sm text-tinta-suave text-pretty">{trabajo.descripcion}</p>
        )}
      </figcaption>
    </motion.figure>
  )
}
