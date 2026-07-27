import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { EQUIPO } from '@/data/equipo'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { ProfesionalCard } from '@/components/ProfesionalCard'
import { contenedorEscalonado } from '@/lib/animaciones'

export function EquipoDestacado() {
  return (
    <Section
      id="equipo"
      fondo="alt"
      copete="Quiénes somos"
      titulo="El equipo que te va a atender"
      descripcion="Todas matriculadas y con formación continua. Podés elegir con quién te atendés al reservar."
    >
      <motion.div
        data-animar
        variants={contenedorEscalonado}
        initial="oculto"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {EQUIPO.slice(0, 3).map((profesional) => (
          <ProfesionalCard key={profesional.id} profesional={profesional} />
        ))}
      </motion.div>

      <div className="mt-10">
        <ButtonLink to={META_RUTAS.equipo.path} variante="fantasma">
          Conocer a todo el equipo
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  )
}
