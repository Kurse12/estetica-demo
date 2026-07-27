import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { motion } from 'motion/react'
import type { Servicio } from '@/types'
import { META_RUTAS } from '@/routes-meta'
import { Imagen } from '@/components/ui/Imagen'
import { itemEscalonado } from '@/lib/animaciones'
import { formatearDuracion, formatearPrecio } from '@/lib/utils'

/**
 * Ficha de servicio. El link lleva al wizard con el servicio ya elegido, así se
 * saltea el primer paso quien entra desde el catálogo.
 */
export function ServicioCard({ servicio }: { servicio: Servicio }) {
  return (
    <motion.article
      variants={itemEscalonado}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-card border border-borde bg-papel transition-shadow duration-300 hover:shadow-lg hover:shadow-tinta/5"
    >
      {/* Cuadrada: la fotografía de estética es mayormente vertical, y un marco
          4:3 recortaría de más. El cuadrado es el punto medio que menos pierde. */}
      <Imagen src={servicio.imagen} alt={servicio.nombre} ratio="cuadrado" zoomAlHover />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg">{servicio.nombre}</h3>

        <p className="mt-2 flex-1 text-sm text-tinta-suave text-pretty">
          {servicio.descripcion}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-borde pt-4">
          <span className="flex items-center gap-1.5 text-sm text-tinta-suave">
            <Clock size={14} aria-hidden="true" />
            {formatearDuracion(servicio.duracionMin)}
          </span>
          <span className="font-medium">{formatearPrecio(servicio.precio)}</span>
        </div>

        <Link
          to={`${META_RUTAS.reservar.path}?servicio=${servicio.slug}`}
          className="focus-anillo mt-4 rounded-suave border border-marca-600 px-4 py-2 text-center text-sm font-medium text-marca-700 transition-colors hover:bg-marca-600 hover:text-white"
        >
          Reservar
          <span className="sr-only"> {servicio.nombre}</span>
        </Link>
      </div>
    </motion.article>
  )
}
