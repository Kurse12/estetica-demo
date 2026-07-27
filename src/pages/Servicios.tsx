import { motion } from 'motion/react'
import type { CategoriaServicio } from '@/types'
import { CATEGORIAS, serviciosPorCategoria } from '@/data/servicios'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ServicioCard } from '@/components/ServicioCard'
import { contenedorEscalonado } from '@/lib/animaciones'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Servicios() {
  useDocumentMeta(META_RUTAS.servicios)

  const categorias = Object.keys(CATEGORIAS) as CategoriaServicio[]

  return (
    <>
      <Section
        copete="Catálogo"
        titulo="Servicios y precios"
        descripcion="Los precios son por sesión e incluyen todos los productos. Los tratamientos por sesiones tienen precio especial al contratar el plan completo."
      >
        <p className="sr-only">
          Listado completo de tratamientos organizados por categoría.
        </p>
      </Section>

      {categorias.map((categoria, i) => {
        const servicios = serviciosPorCategoria(categoria)
        if (servicios.length === 0) return null

        return (
          <Section
            key={categoria}
            id={categoria}
            fondo={i % 2 === 1 ? 'alt' : 'papel'}
            titulo={CATEGORIAS[categoria].nombre}
            descripcion={CATEGORIAS[categoria].descripcion}
            className="py-12 sm:py-16"
          >
            <motion.div
              data-animar
              variants={contenedorEscalonado}
              initial="oculto"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {servicios.map((servicio) => (
                <ServicioCard key={servicio.id} servicio={servicio} />
              ))}
            </motion.div>
          </Section>
        )
      })}
    </>
  )
}
