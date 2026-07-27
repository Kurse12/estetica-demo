import { motion } from 'motion/react'
import { EQUIPO } from '@/data/equipo'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ProfesionalCard } from '@/components/ProfesionalCard'
import { contenedorEscalonado } from '@/lib/animaciones'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Equipo() {
  useDocumentMeta(META_RUTAS.equipo)

  return (
    <Section
      copete="El equipo"
      titulo="Las profesionales del centro"
      descripcion="Cada una con su especialidad y formación. Al reservar podés elegir con quién atenderte o dejar que te asignemos a la primera disponible."
    >
      <motion.div
        data-animar
        variants={contenedorEscalonado}
        initial="oculto"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {EQUIPO.map((profesional) => (
          <ProfesionalCard key={profesional.id} profesional={profesional} detallado />
        ))}
      </motion.div>
    </Section>
  )
}
