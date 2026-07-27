import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ReservaWizard } from '@/components/reservas/ReservaWizard'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Reservar() {
  useDocumentMeta(META_RUTAS.reservar)

  return (
    <Section
      copete="Turnos"
      titulo="Reservá tu turno"
      descripcion="Cuatro pasos, menos de un minuto. La confirmación es inmediata."
      contenedor="ancho"
    >
      <ReservaWizard />
    </Section>
  )
}
