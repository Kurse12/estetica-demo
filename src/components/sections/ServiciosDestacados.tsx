import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { serviciosDestacados } from '@/data/servicios'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { ServicioCard } from '@/components/ServicioCard'
import { contenedorEscalonado } from '@/lib/animaciones'

export function ServiciosDestacados() {
  const servicios = serviciosDestacados()

  return (
    <Section
      id="servicios"
      copete="Qué hacemos"
      titulo="Nuestros tratamientos más pedidos"
      descripcion="Cada servicio se hace con turno reservado y tiempo asignado: no compartimos horario entre clientas."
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

      <div className="mt-10">
        <ButtonLink to={META_RUTAS.servicios.path} variante="fantasma">
          Ver todos los servicios y precios
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  )
}
