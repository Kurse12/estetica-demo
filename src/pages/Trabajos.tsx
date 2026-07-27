import { TRABAJOS } from '@/data/trabajos'
import { META_RUTAS } from '@/routes-meta'
import { Section } from '@/components/ui/Section'
import { GaleriaTrabajos } from '@/components/GaleriaTrabajos'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Trabajos() {
  useDocumentMeta(META_RUTAS.trabajos)

  return (
    <Section
      copete="Galería"
      titulo="Trabajos realizados"
      descripcion="Resultados reales de clientas del centro, publicados con su autorización. Filtrá por categoría para ver lo que te interesa."
      contenedor="ancho"
    >
      <GaleriaTrabajos trabajos={TRABAJOS} />
    </Section>
  )
}
