import { ArrowRight } from 'lucide-react'
import { TRABAJOS } from '@/data/trabajos'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { GaleriaTrabajos } from '@/components/GaleriaTrabajos'

export function TrabajosDestacados() {
  return (
    <Section
      id="trabajos"
      copete="Resultados"
      titulo="Trabajos realizados"
      descripcion="Fotos reales de clientas, publicadas con su autorización. Las marcadas como «antes y después» muestran el resultado de un tratamiento completo."
      contenedor="ancho"
    >
      <GaleriaTrabajos trabajos={TRABAJOS} limite={6} />

      <div className="mt-10">
        <ButtonLink to={META_RUTAS.trabajos.path} variante="fantasma">
          Ver la galería completa
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  )
}
