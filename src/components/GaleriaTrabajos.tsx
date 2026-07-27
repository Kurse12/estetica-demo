import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import type { CategoriaServicio, Trabajo } from '@/types'
import { CATEGORIAS } from '@/data/servicios'
import { TrabajoCard } from '@/components/TrabajoCard'
import { contenedorEscalonado } from '@/lib/animaciones'
import { cn } from '@/lib/utils'

type Filtro = CategoriaServicio | 'todos'

/** Galería filtrable por categoría. */
export function GaleriaTrabajos({
  trabajos,
  limite,
}: {
  trabajos: Trabajo[]
  /** Corta la cantidad mostrada; se usa en la landing para no saturar. */
  limite?: number
}) {
  const [filtro, setFiltro] = useState<Filtro>('todos')

  // Solo ofrecemos filtros que tengan al menos un trabajo detrás.
  const categoriasPresentes = useMemo(() => {
    const presentes = new Set(trabajos.map((t) => t.categoria))
    return (Object.keys(CATEGORIAS) as CategoriaServicio[]).filter((c) => presentes.has(c))
  }, [trabajos])

  const visibles = useMemo(() => {
    const filtrados =
      filtro === 'todos' ? trabajos : trabajos.filter((t) => t.categoria === filtro)
    return limite ? filtrados.slice(0, limite) : filtrados
  }, [trabajos, filtro, limite])

  return (
    <div>
      <div role="group" aria-label="Filtrar por categoría" className="mb-8 flex flex-wrap gap-2">
        <BotonFiltro activo={filtro === 'todos'} onClick={() => setFiltro('todos')}>
          Todos
        </BotonFiltro>
        {categoriasPresentes.map((categoria) => (
          <BotonFiltro
            key={categoria}
            activo={filtro === categoria}
            onClick={() => setFiltro(categoria)}
          >
            {CATEGORIAS[categoria].nombre}
          </BotonFiltro>
        ))}
      </div>

      <motion.div
        data-animar
        variants={contenedorEscalonado}
        initial="oculto"
        animate="visible"
        // La key fuerza el remontaje al cambiar de filtro: así la animación de
        // entrada se vuelve a ejecutar sobre el nuevo conjunto.
        key={filtro}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibles.map((trabajo) => (
          <TrabajoCard key={trabajo.id} trabajo={trabajo} />
        ))}
      </motion.div>

      {visibles.length === 0 && (
        <p className="py-12 text-center text-tinta-suave">
          Todavía no cargamos trabajos de esta categoría.
        </p>
      )}
    </div>
  )
}

function BotonFiltro({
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
        'focus-anillo rounded-full border px-4 py-1.5 text-sm transition-colors',
        activo
          ? 'border-marca-600 bg-marca-600 text-white'
          : 'border-borde text-tinta-suave hover:border-marca-300 hover:text-tinta',
      )}
    >
      {children}
    </button>
  )
}
