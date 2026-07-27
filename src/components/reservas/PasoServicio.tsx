import { useMemo, useState } from 'react'
import { Clock } from 'lucide-react'
import type { CategoriaServicio } from '@/types'
import { CATEGORIAS, SERVICIOS } from '@/data/servicios'
import { cn, formatearDuracion, formatearPrecio } from '@/lib/utils'

/** Paso 1: elegir qué se va a hacer. */
export function PasoServicio({
  servicioId,
  onElegir,
}: {
  servicioId: string | null
  onElegir: (id: string) => void
}) {
  const [categoria, setCategoria] = useState<CategoriaServicio | 'todas'>('todas')

  const visibles = useMemo(
    () =>
      categoria === 'todas'
        ? SERVICIOS
        : SERVICIOS.filter((s) => s.categoria === categoria),
    [categoria],
  )

  return (
    <div>
      <h2 className="text-2xl">¿Qué te querés hacer?</h2>
      <p className="mt-2 text-tinta-suave">
        Elegí un servicio para ver los horarios disponibles.
      </p>

      <div
        role="group"
        aria-label="Filtrar servicios por categoría"
        className="mt-6 flex flex-wrap gap-2"
      >
        <FiltroCategoria activo={categoria === 'todas'} onClick={() => setCategoria('todas')}>
          Todas
        </FiltroCategoria>
        {(Object.keys(CATEGORIAS) as CategoriaServicio[]).map((clave) => (
          <FiltroCategoria
            key={clave}
            activo={categoria === clave}
            onClick={() => setCategoria(clave)}
          >
            {CATEGORIAS[clave].nombre}
          </FiltroCategoria>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {visibles.map((servicio) => {
          const elegido = servicio.id === servicioId

          return (
            <li key={servicio.id}>
              <button
                type="button"
                onClick={() => onElegir(servicio.id)}
                aria-pressed={elegido}
                className={cn(
                  'focus-anillo h-full w-full rounded-card border p-4 text-left transition-colors',
                  elegido
                    ? 'border-marca-600 bg-marca-50'
                    : 'border-borde hover:border-marca-300',
                )}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{servicio.nombre}</span>
                  <span className="shrink-0 text-sm">{formatearPrecio(servicio.precio)}</span>
                </span>

                <span className="mt-1.5 flex items-center gap-1.5 text-sm text-tinta-suave">
                  <Clock size={13} aria-hidden="true" />
                  {formatearDuracion(servicio.duracionMin)}
                </span>

                <span className="mt-2 block text-sm text-tinta-suave text-pretty">
                  {servicio.descripcion}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function FiltroCategoria({
  children,
  activo,
  onClick,
}: {
  children: React.ReactNode
  activo: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={cn(
        'focus-anillo rounded-full border px-3.5 py-1.5 text-sm transition-colors',
        activo
          ? 'border-marca-600 bg-marca-600 text-white'
          : 'border-borde text-tinta-suave hover:border-marca-300',
      )}
    >
      {children}
    </button>
  )
}
